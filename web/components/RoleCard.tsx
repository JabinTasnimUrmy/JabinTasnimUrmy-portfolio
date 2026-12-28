"use client";

import { useState } from "react";
import type { Role } from "@/lib/types";
import { formatPeriod } from "@/lib/utils";

export default function RoleCard({ role, startOpen }: { role: Role; startOpen: boolean }) {
  const [open, setOpen] = useState(startOpen);

  return (
    <article className={`panel tl-card ${open ? "is-open" : ""}`}>
      <div className="tl-side">
        <div className="tl-head">
          <img src={role.logo} alt="" className="tl-logo" loading="lazy" />
          <div className="tl-meta">
            <span className="tl-period">{formatPeriod(role.start, role.end)}</span>
            <h3 className="tl-title">{role.title}</h3>
            <p className="tl-org">
              {role.org} · {role.place}
            </p>
          </div>
        </div>
        <div className="chips">
          {role.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="tl-main">
        <p className="tl-summary">{role.summary}</p>
        <ul className="tl-points" id={`role-${role.id}`}>
          {role.highlights.map((h) => (
            <li key={h.slice(0, 32)}>{h}</li>
          ))}
        </ul>
        <button type="button" className="more-btn" aria-expanded={open} aria-controls={`role-${role.id}`} onClick={() => setOpen((v) => !v)}>
          {open ? "Show less" : "Show details"}
        </button>
      </div>
    </article>
  );
}
