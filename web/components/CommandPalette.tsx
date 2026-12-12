"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { nav, projects, site } from "@/lib/content";
import { fuzzyScore } from "@/lib/utils";
import { SearchIcon } from "./Icons";

const OPEN_EVENT = "palette:open";

/** Opens the palette from anywhere (e.g. the nav button). */
export function openPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

interface Command {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  label: string;
  icon: string;
  meta?: string;
  /** Extra text that can match but is not shown (e.g. a project's tech stack). */
  keywords?: string;
  run: () => void;
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      { id: "top", group: "Navigate", label: "Home", icon: "~", run: () => scrollTo("top") },
      ...nav.map<Command>((item) => ({ id: `nav-${item.id}`, group: "Navigate", label: item.label, icon: "#", run: () => scrollTo(item.id) })),
      ...projects.map<Command>((p) => ({
        id: `project-${p.id}`,
        group: "Projects",
        label: p.title,
        icon: p.href ? "◆" : "◇",
        meta: p.href ? p.stack.slice(0, 2).join(" · ") : "private repo",
        keywords: p.stack.join(" "),
        run: () => (p.href ? window.open(p.href, "_blank", "noopener") : scrollTo("projects")),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        icon: "@",
        meta: site.email,
        run: () => {
          void navigator.clipboard?.writeText(site.email).then(
            () => notify("Email copied to clipboard"),
            () => notify(site.email),
          );
        },
      },
      { id: "github", group: "Actions", label: "Open GitHub", icon: "↗", meta: "github.com", run: () => window.open(site.github, "_blank", "noopener") },
      { id: "linkedin", group: "Actions", label: "Open LinkedIn", icon: "↗", meta: "linkedin.com", run: () => window.open(site.linkedin, "_blank", "noopener") },
      { id: "source", group: "Actions", label: "View the source of this site", icon: "</>", run: () => window.open(site.repo, "_blank", "noopener") },
    ],
    [notify],
  );

  const results = useMemo(() => {
    if (!query.trim()) return commands;
    return commands
      .map((cmd) => ({
        cmd,
        score: Math.max(fuzzyScore(cmd.label, query), cmd.keywords ? fuzzyScore(cmd.keywords, query) - 10 : -1),
      }))
      .filter((r) => r.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.cmd);
  }, [commands, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setIndex(0);
  }, []);

  const run = useCallback(
    (cmd: Command | undefined) => {
      if (!cmd) return;
      close();
      // Let the palette unmount before scrolling so focus returns to the page.
      window.setTimeout(cmd.run, 10);
    },
    [close],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "/" && !open && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index]);

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[index]);
    } else if (e.key === "Escape") {
      close();
    }
  };

  let lastGroup = "";

  return (
    <>
      {open && (
        <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette">
            <div className="palette-input">
              <SearchIcon />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Jump to a section, open a project, copy my email…"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[index] ? `cmd-${results[index].id}` : undefined}
              />
              <kbd>esc</kbd>
            </div>
            <ul id="palette-list" ref={listRef} className="palette-list" role="listbox">
              {results.length === 0 && <li className="palette-group">No results</li>}
              {results.map((cmd, i) => {
                const header = cmd.group !== lastGroup ? cmd.group : null;
                lastGroup = cmd.group;
                return (
                  <li key={cmd.id} role="presentation">
                    {header && <div className="palette-group">{header}</div>}
                    <div
                      id={`cmd-${cmd.id}`}
                      role="option"
                      aria-selected={i === index}
                      className="palette-item"
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(cmd)}
                    >
                      <span className="icon">{cmd.icon}</span>
                      <span>{cmd.label}</span>
                      {cmd.meta && <span className="meta">{cmd.meta}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="palette-foot mono">
              <span>
                <kbd>↑</kbd> <kbd>↓</kbd> navigate
              </span>
              <span>
                <kbd>↵</kbd> select
              </span>
              <span>
                <kbd>/</kbd> open
              </span>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </>
  );
}
