"use client";

import { useEffect, useState } from "react";

const ITEMS = [
  { id: "top", label: "Home", covers: ["top", "about"], path: "M3 11 12 4l9 7v9h-6v-6H9v6H3v-9Z" },
  { id: "experience", label: "Work", covers: ["experience"], path: "M3 8h18v12H3V8Zm5 0V5h8v3M3 13h18" },
  { id: "projects", label: "Projects", covers: ["projects"], path: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" },
  { id: "skills", label: "Skills", covers: ["skills", "education", "certifications"], path: "m8 7-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" },
  { id: "contact", label: "Contact", covers: ["contact"], path: "M3 6h18v12H3V6Zm0 1 9 6 9-6" },
];

export default function TabBar() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const item = ITEMS.find((one) => one.covers.includes(entry.target.id));
          if (item) setActive(item.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of ITEMS) {
      for (const id of item.covers) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="tabbar" aria-label="Sections">
      {ITEMS.map((item) => (
        <a key={item.id} href={`#${item.id}`} className={active === item.id ? "is-active" : undefined} aria-current={active === item.id ? "true" : undefined}>
          <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={item.path} />
          </svg>
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
