import { about, aboutLead, certifications, degrees, focusAreas, roles, site, skills } from "@/lib/content";
import { formatPeriod } from "@/lib/utils";
import CertLogo from "./CertLogo";

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="section-head reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </div>
  );
}

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">01 · Who I am</p>
          <h2 className="section-title" id="about-title">
            Engineer across the stack, <span className="grad-text">from cores to clients.</span>
          </h2>
        </div>
        <div className="about-grid">
          <div className="photo-card pop reveal">
            <div className="photo-card-inner">
              <div className="photo-frame">
                <img src="/images/profile3.jpeg" alt="Jabin Urmy" loading="lazy" />
              </div>
            </div>
          </div>
          <div className="panel about-text pop reveal" style={{ ["--delay" as string]: "120ms" }}>
            <p className="about-lead grad-text">{aboutLead}</p>
            {about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <div className="chips focus-chips" style={{ marginTop: 22 }}>
              {focusAreas.map((area) => (
                <span key={area} className="chip">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHead eyebrow="02 · Career" title="Experience" sub="Professional experience across software development, data analytics, research & engineering, and enterprise IT support." />
        <ol className="timeline">
          {roles.map((role, i) => (
            <li key={role.id} className={`tl-item reveal ${role.end ? "" : "is-current"}`} style={{ ["--delay" as string]: `${i * 60}ms` }}>
              <span className="tl-dot" aria-hidden="true" />
              <article className="panel tl-card">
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
                <p className="tl-summary">{role.summary}</p>
                <ul className="tl-points">
                  {role.highlights.map((h) => (
                    <li key={h.slice(0, 32)}>{h}</li>
                  ))}
                </ul>
                <div className="chips">
                  {role.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead eyebrow="04 · Toolkit" title="Skills" sub="Grouped by where I use them. Every item maps to a role, a project or coursework above." />
        <div className="skills-grid">
          {skills.map((group, i) => (
            <div key={group.id} className="panel skill reveal" style={{ ["--delay" as string]: `${(i % 4) * 70}ms` }}>
              <h3>
                {group.label} <small>{String(group.items.length).padStart(2, "0")}</small>
              </h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHead eyebrow="05 · Learning" title="Education" />
        <div className="edu-grid">
          {degrees.map((d, i) => (
            <article key={d.degree} className="panel edu pop reveal" style={{ ["--delay" as string]: `${i * 100}ms` }}>
              <img src={d.logo} alt="" className="tl-logo" loading="lazy" />
              <div>
                <span className="tl-period">{d.period}</span>
                <h3>{d.degree}</h3>
                <a href={d.href} target="_blank" rel="noopener noreferrer" className="tl-org">
                  {d.school} ↗
                </a>
                <ul>
                  {d.notes.map((n) => (
                    <li key={n.slice(0, 24)}>{n}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section className="section" id="certifications">
      <div className="container">
        <SectionHead eyebrow="06 · Credentials" title="Certifications" />
        <div className="cert-grid">
          {certifications.map((c, i) => (
            <div key={c.name} className="panel cert pop reveal" style={{ ["--delay" as string]: `${(i % 3) * 60}ms` }}>
              <CertLogo issuer={c.issuer} logo={c.logo} />
              <div>
                <b>{c.name}</b>
                <span>
                  {c.issuer} · {c.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="mono">
          © {new Date().getFullYear()} {site.name}
        </span>
        <span className="stack-line mono">
          Built with <span className="grad-text">Next.js · TypeScript · Go · MongoDB</span>
        </span>
        <span className="stack-line mono">
          <a href={site.repo} target="_blank" rel="noopener noreferrer">
            Source
          </a>
          <a href="#top">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}
