# Architecture

This document explains how the site and the contact service work and why they are built this way.

## 1. Overview

| Part | Technology | Hosting | Why |
|---|---|---|---|
| Website | Next.js 16 (App Router), React 19, TypeScript | Netlify | Static HTML is fast, free to host and has no server to maintain |
| Contact API | Go 1.24, `net/http`, `log/slog` | Any container host (e.g. AWS App Runner) | Small, fast binary with no framework; easy to test |
| Database | MongoDB (official Go driver v2) | MongoDB Atlas or Docker | Messages are independent documents; no joins or schema migrations needed |
| CI/CD | GitHub Actions | GitHub | Every push is type-checked, tested and built; `main` deploys automatically |

The website does not need the API to work. Without `NEXT_PUBLIC_CONTACT_API_URL`, the form posts the
message as JSON to Web3Forms (or FormSubmit when no key is set), which emails it to the site owner, so the
static site works with no backend of its own. With the variable set, the form posts to the Go service.
If the request cannot leave the browser at all (an extension or network blocks it), the visitor's mail
app opens with the message filled in.

## 2. Website (`web/`)

### Rendering model
`next.config.ts` sets `output: "export"`, so `next build` pre-renders the page to `out/index.html` plus
JavaScript chunks. Components without `"use client"` (for example `Sections.tsx`) render only at build time
and ship no JavaScript. Interactive components (`Hero`, `Nav`, `Projects`, `Contact`, `CommandPalette`,
`Effects`) are marked `"use client"` and hydrate in the browser.

### Content and types
All text lives in `lib/content.ts` and is typed by `lib/types.ts` (`Project`, `Role`, `SkillGroup`…).
Adding a project means adding one object; the compiler rejects missing or misspelled fields.
`tsconfig.json` uses `strict` and `noUncheckedIndexedAccess`, so array access returns `T | undefined`
and must be handled.

### Pure logic is separated and tested
`lib/utils.ts` holds functions with no React or DOM dependencies, which makes them easy to unit-test
with Vitest (`lib/utils.test.ts`):
- `formatPeriod` / `monthSpan`: "Sep 2026 – Present · 4 mos" from `YYYY-MM` strings
- `filterProjects` / `countByCategory`: category filter plus multi-term, accent-insensitive search
- `fuzzyScore`: ranking for the command palette (substring matches first, then tight subsequences)
- `validateContact`: the same limits the Go service enforces

### Interactive pieces
- **Command palette** (`CommandPalette.tsx`): global `keydown` listener for `Ctrl/⌘ K` and `/`;
  results are computed with `useMemo`, the highlighted row is tracked by index, and the input uses
  `role="combobox"` with `aria-activedescendant` for screen readers. Other components open it by
  dispatching a `palette:open` window event, which avoids global state.
- **Projects** (`Projects.tsx`): `useState` for the category and query, `useMemo` for the filtered list.
- **Hero** (`Hero.tsx`): the avatar sits in an iOS-style squircle with three frosted "home-screen
  widgets". Widgets pop in with a spring curve, float gently, and drift with the pointer at different
  depths (parallax through the `--px`/`--py` CSS variables set on pointer move). The avatar's black
  background was removed once with a flood fill from the image borders, so it sits cleanly on white.
- **Background and glass** (`BackgroundBlobs.tsx`, `globals.css`): four blurred pastel blobs drift with
  CSS keyframes. A small client component writes the scroll position, scroll progress and an eased
  pointer position into CSS variables (one `requestAnimationFrame` per frame), so each blob layer moves
  at its own parallax speed, leans towards the pointer, and the whole palette hue-shifts gently from the
  top of the page to the bottom. Cards use a "liquid glass" recipe: a translucent white gradient, `backdrop-filter`
  blur with extra saturation, inset highlights on the top-left and bottom-right edges (specular light),
  a soft inner glow and a radial highlight in the corner.
- **Extension clean-up** (`layout.tsx`): some browser extensions add attributes such as
  `bis_skin_checked` to every element before React hydrates, which React reports as a mismatch. An inline
  script removes them early, with a hard cap so it can never loop against the extension.
- **Effects** (`Effects.tsx`): one `IntersectionObserver` adds `.is-visible` to `.reveal` elements (a
  spring-curve fade and rise), and a `MutationObserver` picks up cards that appear after filtering.

## 3. Contact API (`api/`)

### Request flow for `POST /api/contact`
1. **Middleware** (outermost first): panic recovery → request logging → CORS.
2. **Rate limit**: a token bucket per client IP (`ratelimit.go`). Each IP starts with `RATE_BURST`
   tokens that refill at `RATE_PER_MINUTE`; an empty bucket returns `429` with `Retry-After`.
   A background goroutine evicts idle buckets so memory stays bounded.
3. **Decode**: `http.MaxBytesReader` caps the body at 16 KiB (`413` if larger) and
   `DisallowUnknownFields` rejects unexpected JSON (`400`).
4. **Normalise and validate** (`internal/contact`): trim, lower-case the email, check lengths in runes
   (so "Zoë" is three characters) and parse the email with `net/mail`. Errors return `422` with a
   per-field map.
5. **Honeypot**: the hidden `website` field is filled only by bots. The API answers `202` so bots learn
   nothing, but stores nothing.
6. **Store**: a 5-second `context.WithTimeout` bounds the database call; the IP is stored as a salted
   SHA-256 prefix, never in clear text. Success returns `201` with the new ID.

### Design choices
- **Interfaces for testability**: handlers depend on `store.Store`, not on MongoDB. Tests use
  `store.Memory` and a `failingStore` that simulates an outage, so HTTP behaviour is tested without a
  database. `mongo_test.go` covers the real driver and runs in CI against a MongoDB service container.
- **Standard library first**: Go 1.22+ routing patterns (`"POST /api/contact"`) give method matching and
  automatic `405` responses without a router dependency.
- **Configuration through environment variables** (12-factor style); defaults make `go run ./cmd/server`
  work with no setup, using the in-memory store.
- **Graceful shutdown**: `signal.NotifyContext` catches `SIGTERM`, `http.Server.Shutdown` lets in-flight
  requests finish, then the Mongo client disconnects.
- **Container**: a multi-stage Dockerfile compiles a static binary (`CGO_ENABLED=0`) and copies it into
  `distroless/static:nonroot`: no shell or package manager, runs as a non-root user.

### MongoDB
`NewMongo` connects with a 5-second server-selection timeout, pings the primary and creates two indexes:
`created_at` (newest first) and `email + created_at` (look up messages from one sender).
Documents use `bson` tags on `contact.Message`; the generated `ObjectID` is returned to the client as hex.

## 4. CI/CD

- `ci.yml` runs on every push and pull request:
  - **web**: `npm ci` → `tsc --noEmit` → Vitest → `next build`
  - **api**: `gofmt` check → `go vet` → `go test -race` with a `mongo:7` service container → Docker build
- `netlify.toml`: Netlify builds `web/` on every push to `main` (unit tests, then `next build`) and
  publishes `web/out`, adding cache headers for fingerprinted assets and basic security headers.
- `monthly-rebuild.yml` calls a Netlify build hook once a month, so durations such as "Present · 4 mos"
  stay current without a code change.

## 5. Possible next steps
- Email notification for new messages (e.g. Amazon SES) from the API.
- A small authenticated admin view of stored messages.
- Playwright end-to-end test of the contact form in CI.
- OpenTelemetry tracing and metrics for the API.
