import type { Project, ProjectCategory } from "./types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-03" -> "Mar 2026" */
export function formatMonth(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  if (!y || !m || m < 1 || m > 12) throw new Error(`Invalid month: ${ym}`);
  return `${MONTHS[m - 1]} ${y}`;
}

/** Inclusive number of months between two YYYY-MM values (end defaults to `now`). */
export function monthSpan(start: string, end: string | undefined, now: Date = new Date()): number {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  if (!sy || !sm || !ey || !em) throw new Error("Invalid period");
  return Math.max(1, (ey - sy) * 12 + (em - sm) + 1);
}

/** "Mar 2026 – Aug 2026 · 6 mos" or "Sep 2026 – Present · 4 mos" */
export function formatPeriod(start: string, end?: string, now: Date = new Date()): string {
  const months = monthSpan(start, end, now);
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (rest) parts.push(`${rest} mo${rest > 1 ? "s" : ""}`);
  return `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"} · ${parts.join(" ")}`;
}

export type CategoryFilter = ProjectCategory | "all";

function normalise(text: string): string {
  return text.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
}

/** Filters projects by category and free-text query (matches title, summary and stack). */
export function filterProjects(list: Project[], category: CategoryFilter, query: string): Project[] {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  return list.filter((project) => {
    if (category !== "all" && !project.categories.includes(category)) return false;
    if (terms.length === 0) return true;
    const haystack = normalise([project.title, project.summary, ...project.stack].join(" "));
    return terms.every((term) => haystack.includes(term));
  });
}

/** Counts projects per category, including an "all" total. */
export function countByCategory(list: Project[]): Record<CategoryFilter, number> {
  const counts: Record<CategoryFilter, number> = { all: list.length, hpc: 0, ai: 0, fullstack: 0, devops: 0, data: 0 };
  for (const project of list) for (const c of project.categories) counts[c] += 1;
  return counts;
}

/**
 * Fuzzy score used by the command palette. Returns -1 for no match; higher is better.
 *  - a plain substring match scores highest (earlier and at a word start is better)
 *  - otherwise the query must be a fairly tight subsequence of the label,
 *    so "cuda" does not match "GitLab CI/CD Infrastructure Automation"
 */
export function fuzzyScore(label: string, query: string): number {
  const l = normalise(label);
  const q = normalise(query).trim();
  if (!q) return 0;

  const at = l.indexOf(q);
  if (at !== -1) {
    const wordStart = at === 0 || /[\s\-/(·]/.test(l[at - 1] ?? "");
    return 100 + (wordStart ? 20 : 0) - at * 0.5;
  }

  const compact = q.replace(/\s+/g, "");
  let score = 0;
  let li = 0;
  let first = -1;
  let streak = 0;
  for (const ch of compact) {
    const found = l.indexOf(ch, li);
    if (found === -1) return -1;
    if (first === -1) first = found;
    streak = found === li ? streak + 1 : 0;
    score += 1 + streak * 2 + (found === 0 || l[found - 1] === " " ? 3 : 0);
    li = found + 1;
  }
  const span = li - first;
  if (compact.length >= 3 && span > compact.length * 3) return -1;
  return score - span * 0.1;
}

export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Client-side validation. The Go service applies the same limits server-side. */
export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  if (name.length < 2 || name.length > 100) errors.name = "Please enter your name (2–100 characters).";
  if (!EMAIL_RE.test(email) || email.length > 254) errors.email = "Please enter a valid email address.";
  if (message.length < 10 || message.length > 5000) errors.message = "Message must be 10–5000 characters.";
  return errors;
}
