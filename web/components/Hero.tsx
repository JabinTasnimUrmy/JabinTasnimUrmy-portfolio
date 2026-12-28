"use client";

import { useEffect, useRef, useState } from "react";
import { metrics, site } from "@/lib/content";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { openPalette } from "./CommandPalette";

/** Types each role, pauses, deletes it, then moves to the next one. */
function useTypewriter(words: string[], typeMs = 55, holdMs = 1600) {
  const [text, setText] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(words[0] ?? "");
      return;
    }
    let word = 0;
    let char = 0;
    let deleting = false;
    let timer: number;
    const tick = () => {
      const current = words[word] ?? "";
      char += deleting ? -1 : 1;
      setText(current.slice(0, char));
      let delay = deleting ? typeMs / 2 : typeMs;
      if (!deleting && char === current.length) {
        deleting = true;
        delay = holdMs;
      } else if (deleting && char === 0) {
        deleting = false;
        word = (word + 1) % words.length;
        delay = 300;
      }
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timer);
  }, [words, typeMs, holdMs]);
  return text;
}

const WIDGETS = [
  {
    id: "w1",
    title: "RTL Group",
    sub: "AGS Trainee",
    tint: "linear-gradient(145deg, #ff6b6b, #ff3b30)",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
      </svg>
    ),
  },
  {
    id: "w2",
    title: "MSc HPC",
    sub: "Uni Luxembourg",
    tint: "linear-gradient(145deg, #4da3ff, #007aff)",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m2 9 10-5 10 5-10 5L2 9Z" />
        <path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6" />
      </svg>
    ),
  },
  {
    id: "w3",
    title: "Tech Focus",
    sub: "Software · Data · AI · Cloud",
    tint: "linear-gradient(145deg, #c084fc, #af52de)",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    ),
  },
];

export default function Hero() {
  const role = useTypewriter(site.roles);
  const stageRef = useRef<HTMLDivElement>(null);

  // Gentle parallax: widgets drift with the pointer at different depths.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - (rect.left + rect.width / 2)) / window.innerWidth;
      const py = (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
      stage.style.setProperty("--px", px.toFixed(3));
      stage.style.setProperty("--py", py.toFixed(3));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-grid">
          <div className="reveal">
            <span className="status">
              <span className="pulse" aria-hidden="true" />
              Open to full-time roles · {site.location}
            </span>
            <h1>Jabin Urmy</h1>
            <p className="hero-role" aria-label={site.roles.join(", ")}>
              <span aria-hidden="true">{role}</span>
              <span className="caret" aria-hidden="true" />
            </p>
            <p className="hero-lede">{site.lede}</p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                Explore projects
              </a>
              <a href={site.cv} className="btn btn-ghost" download>
                Download CV
              </a>
              <a href={site.github} className="btn btn-ghost btn-icon" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                <GitHubIcon />
              </a>
              <a href={site.linkedin} className="btn btn-ghost btn-icon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
                <LinkedInIcon />
              </a>
            </div>
            <p className="hint">
              Press{" "}
              <button type="button" onClick={openPalette} className="kbd-inline">
                <kbd>⌘</kbd> <kbd>K</kbd>
              </button>{" "}
              to jump anywhere.
            </p>
          </div>

          <div className="hero-visual reveal" style={{ ["--delay" as string]: "120ms" }}>
            <div className="ios-stage" ref={stageRef}>
              <div className="ios-squircle">
                <img src="/images/portrait.webp" alt="Portrait of Jabin Urmy" width={645} height={645} />
              </div>
              {WIDGETS.map((w, i) => (
                <div key={w.id} className={`ios-widget-wrap ${w.id}`} style={{ ["--i" as string]: i }}>
                  <div className="ios-widget">
                    <span className="ios-icon" style={{ background: w.tint }}>
                      {w.icon}
                    </span>
                    <span className="ios-text">
                      <b>{w.title}</b>
                      <small>{w.sub}</small>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="metrics">
          {metrics.map((m, i) => (
            <div key={m.label} className="panel metric reveal" style={{ ["--delay" as string]: `${i * 70}ms` }}>
              <div className="metric-value grad-text">{m.value}</div>
              <div className="metric-label">{m.label}</div>
              <div className="metric-detail">{m.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
