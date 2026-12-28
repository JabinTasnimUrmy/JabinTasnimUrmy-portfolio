# Jabin Urmy · Personal Portfolio

**Live site:** [jabintasnimurmy.com](https://jabintasnimurmy.com) · **LinkedIn:** [linkedin.com/in/jabin-tasnim-khan-urmy](https://www.linkedin.com/in/jabin-tasnim-khan-urmy) · **GitHub:** [@JabinTasnimUrmy](https://github.com/JabinTasnimUrmy)

This is the source code of my personal website. I designed it and set up the whole system behind it:
a typed **Next.js + TypeScript** front end, a **Go** microservice with **MongoDB** for the contact form,
automated tests in **GitHub Actions** on every push, and continuous deployment to **Netlify**.

I treated it as a small production project rather than a static page, so it shows how I work across
the stack: front-end engineering, backend API design, testing, containers and CI/CD.

![Home page](docs/screenshots/hero.jpg)

---

## Contents

1. [At a glance](#at-a-glance)
2. [Architecture](#architecture)
3. [Front end](#front-end-web)
4. [Contact API](#contact-api-api)
5. [Testing and CI/CD](#testing-and-cicd)
6. [Security, privacy and accessibility](#security-privacy-and-accessibility)
7. [Design decisions](#design-decisions)
8. [About me](#about-me)

---

## At a glance

| Area | What is in this repository |
|---|---|
| Front end | Next.js 16 (App Router, static export), React 19, TypeScript in strict mode, hand-written CSS |
| Backend | Go 1.24 HTTP service using only the standard library router, structured logging with `log/slog` |
| Database | MongoDB through the official Go driver (v2), behind a storage interface with an in-memory alternative |
| Testing | Vitest unit tests for the front-end logic; table-driven Go tests run with the race detector; a MongoDB integration test in CI |
| DevOps | Multi-stage Docker build into a distroless, non-root image; Docker Compose for local development; GitHub Actions for CI and deployment |
| Hosting | Netlify with a custom domain, deployed automatically on every push; the API can run on any container platform (an AWS App Runner guide is included) |

---

## Architecture

```
┌──────────────────────────────┐   POST /api/contact   ┌───────────────────────┐   insert   ┌────────────┐
│  web/   Next.js · TypeScript │ ────────────────────▶ │  api/   Go net/http   │ ─────────▶ │  MongoDB   │
│  static export → Netlify     │ ◀──── JSON 201/4xx ── │  validate · rate limit│            │  messages  │
└──────────────────────────────┘                       └───────────────────────┘            └────────────┘
              │
              │  if no API is configured
              ▼
      Web3Forms (email delivery)  →  mail app fallback if the request is blocked
```

The website is fully static, so it loads fast, costs nothing to host and has no server to maintain.
The contact form is the only dynamic part, and it is designed to keep working whatever is available:

1. If an API URL is configured at build time, messages go to the **Go service**, which validates them and stores them in **MongoDB**.
2. Otherwise they are emailed through **Web3Forms**.
3. If the browser blocks the request (for example a privacy extension), the visitor's **mail app opens** with the message already filled in.

A detailed walkthrough of every part is in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

## Front end (`web/`)

**Content as typed data.** Every piece of text on the site (roles, projects, skills, education,
certifications) lives in one file, [`web/lib/content.ts`](web/lib/content.ts), typed by
[`web/lib/types.ts`](web/lib/types.ts). Adding a project means adding one object, and the TypeScript
compiler rejects missing or misspelled fields. `strict` and `noUncheckedIndexedAccess` are enabled.

**Static by default, interactive where it matters.** `output: "export"` pre-renders the page to plain
HTML. Sections that only display content are server components and ship no JavaScript; only the
interactive parts (navigation, hero, project filters, contact form, command palette) hydrate in the browser.

**Features**

- **Command palette** (`Ctrl/⌘ K` or `/`): keyboard-driven fuzzy search across sections, projects and
  actions, with proper ARIA roles (`combobox`, `aria-activedescendant`) for screen readers.
- **Project explorer**: filter by category (Full-stack, HPC, AI/ML, DevOps, Data) and search across
  titles, descriptions and tech stacks, with live counts per category.
- **Experience timeline** with durations calculated from dates (e.g. "Present · 4 mos"); a monthly
  scheduled rebuild keeps them current.
- **Contact form** with client-side validation that mirrors the server rules, a honeypot field against
  bots, and the three-step delivery chain described above.
- **Visual design** in a clean iOS style: soft animated pastel background, translucent "liquid glass"
  cards, home-screen-style widgets around the portrait with pointer parallax, spring animations and
  scroll reveals. Everything is hand-written CSS, with no UI framework.
- **Responsive** from phones to wide screens.

**Pure logic is separated and unit-tested.** [`web/lib/utils.ts`](web/lib/utils.ts) contains the
functions with no React or browser dependencies: date formatting, project filtering and counting,
fuzzy ranking for the command palette, and contact-form validation. They are covered by
[`utils.test.ts`](web/lib/utils.test.ts).

<p align="center">
  <img src="docs/screenshots/projects.jpg" alt="Projects section" width="70%">
  &nbsp;
  <img src="docs/screenshots/mobile.jpg" alt="Mobile view" width="22%">
</p>

---

## Contact API (`api/`)

A small Go service that receives contact messages, built with the standard library only
(method-based routing from Go 1.22).

- **Validation and normalisation** of every field, with the same limits as the front end.
- **Abuse protection:** per-IP token-bucket rate limiting, a 16 KiB request body limit, a honeypot
  check and a CORS allow-list.
- **Privacy:** client IP addresses are never stored in clear text, only as salted hashes.
- **Storage behind an interface:** `Store` has a MongoDB implementation (indexes are created on
  start-up) and an in-memory implementation for development and tests.
- **Operational basics:** structured JSON logs (`log/slog`), panic recovery middleware, `/healthz` and
  `/readyz` endpoints, graceful shutdown on `SIGTERM`, and configuration through environment variables.
- **Container image:** multi-stage Docker build producing a small distroless image that runs as a
  non-root user.

```
api/
  cmd/server/          entry point: configuration, wiring, graceful shutdown
  internal/contact/    message model and validation
  internal/store/      Store interface, Memory and Mongo implementations
  internal/httpapi/    routes, middleware (CORS, logging, recovery), rate limiter
```

---

## Testing and CI/CD

| Check | Command | Runs in CI |
|---|---|---|
| TypeScript type check | `npm run typecheck` | ✔ |
| Front-end unit tests (17, Vitest) | `npm test` | ✔ |
| Production build | `npm run build` | ✔ |
| Go formatting and static analysis | `gofmt`, `go vet` | ✔ |
| Go unit tests with the race detector | `go test -race ./...` | ✔ |
| MongoDB integration test | `go test ./internal/store/` with a MongoDB service container | ✔ |
| Docker image build | `docker build api` | ✔ |

Continuous integration and delivery:

- [`ci.yml`](.github/workflows/ci.yml) (GitHub Actions) runs all of the checks above on every push and pull request.
- [`netlify.toml`](netlify.toml) defines the production build: Netlify runs the unit tests and the build on
  every push to `main` and publishes the result, with caching and security headers.
- [`monthly-rebuild.yml`](.github/workflows/monthly-rebuild.yml) triggers a rebuild once a month so the
  experience durations stay up to date.

---

## Security, privacy and accessibility

- No secrets in the repository. Build-time settings come from Netlify environment variables, and local
  values live in `.env.local`, which is git-ignored. (The Web3Forms access key is public by design.)
- The API stores only salted IP hashes, limits request size and rate, and accepts requests only from
  allowed origins.
- Accessibility: a skip link, full keyboard navigation, visible focus states, ARIA labels and roles, and
  a `prefers-reduced-motion` mode that turns animations off.
- A small inline script removes attributes that some browser extensions inject before React hydrates,
  which prevents hydration errors for visitors who use them.

---

## Design decisions

| Decision | Why |
|---|---|
| Static export instead of a Node server | Fastest possible load, free hosting, nothing to patch or keep running |
| Go for the API | A single small binary with a fast start-up, a strong standard library and simple testing |
| MongoDB | Contact messages are independent documents: no joins and no schema migrations needed |
| `Store` interface | Lets the API run and be tested without a database, and keeps MongoDB code in one place |
| All content in one typed file | Updating the CV content is a one-file change, checked by the compiler |
| Hand-written CSS | Full control over the design and no unused framework code in the bundle |
| Fallback chain for the contact form | The form keeps working even if the API is not deployed or a request is blocked |

---

## About me

I'm Jabin Urmy, a software engineer based in Luxembourg. I'm completing a Master's in High Performance
Computing at the University of Luxembourg and currently work as an Applications Global Support
Trainee at RTL Group. My work spans software development, data engineering, HPC and AI/ML.
I'm open to full-time roles in Luxembourg; the best way to reach me is through the contact form
on [jabintasnimurmy.com](https://jabintasnimurmy.com) or on [LinkedIn](https://www.linkedin.com/in/jabin-tasnim-khan-urmy).

## License

The source code is available under the [MIT License](LICENSE).
The personal content (text about me, my CV details, photos, avatar and project images) is
© Jabin Urmy, all rights reserved, and is not covered by the MIT License.
