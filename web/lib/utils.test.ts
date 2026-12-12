import { describe, expect, it } from "vitest";
import { projects, roles } from "./content";
import { countByCategory, filterProjects, formatMonth, formatPeriod, fuzzyScore, monthSpan, validateContact } from "./utils";

describe("dates", () => {
  it("formats a month", () => {
    expect(formatMonth("2026-03")).toBe("Mar 2026");
  });

  it("rejects an invalid month", () => {
    expect(() => formatMonth("2026-13")).toThrow();
  });

  it("counts months inclusively", () => {
    expect(monthSpan("2026-03", "2026-08")).toBe(6);
    expect(monthSpan("2023-09", "2024-08")).toBe(12);
  });

  it("formats closed and open periods", () => {
    expect(formatPeriod("2023-09", "2024-08")).toBe("Sep 2023 – Aug 2024 · 1 yr");
    expect(formatPeriod("2026-09", undefined, new Date(2026, 11, 12))).toBe("Sep 2026 – Present · 4 mos");
  });
});

describe("project filtering", () => {
  it("returns everything for 'all' and an empty query", () => {
    expect(filterProjects(projects, "all", "")).toHaveLength(projects.length);
  });

  it("filters by category", () => {
    const hpc = filterProjects(projects, "hpc", "");
    expect(hpc.length).toBeGreaterThan(0);
    expect(hpc.every((p) => p.categories.includes("hpc"))).toBe(true);
  });

  it("matches every search term across title, summary and stack", () => {
    const hits = filterProjects(projects, "all", "go mongodb");
    expect(hits.map((p) => p.id)).toEqual(["portfolio"]);
  });

  it("is case and accent insensitive", () => {
    expect(filterProjects(projects, "all", "PYTÖRCH").length).toBeGreaterThan(0);
  });

  it("counts categories consistently", () => {
    const counts = countByCategory(projects);
    expect(counts.all).toBe(projects.length);
    expect(counts.hpc).toBe(filterProjects(projects, "hpc", "").length);
  });
});

describe("fuzzyScore", () => {
  it("rejects non-subsequences", () => {
    expect(fuzzyScore("Projects", "xyz")).toBe(-1);
  });

  it("does not match loosely scattered letters", () => {
    expect(fuzzyScore("GitLab CI/CD Infrastructure Automation", "cuda")).toBe(-1);
  });

  it("ranks substring matches above subsequence matches", () => {
    expect(fuzzyScore("Tiled Matrix Multiplication with CUDA", "cuda")).toBeGreaterThan(fuzzyScore("Contact", "cnt"));
  });

  it("prefers word-start and consecutive matches", () => {
    expect(fuzzyScore("Projects", "pro")).toBeGreaterThan(fuzzyScore("Experience", "pro"));
  });
});

describe("validateContact", () => {
  it("accepts a valid message", () => {
    expect(validateContact({ name: "Ada", email: "ada@example.com", message: "Hello there, let's talk." })).toEqual({});
  });

  it("flags every invalid field", () => {
    const errors = validateContact({ name: "A", email: "not-an-email", message: "short" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });
});

describe("content integrity", () => {
  it("has unique project ids", () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("lists roles newest first", () => {
    const starts = roles.map((r) => r.start);
    expect([...starts].sort().reverse()).toEqual(starts);
  });
});
