"use client";

import { useState } from "react";
import { site } from "@/lib/content";
import { type ContactErrors, type ContactInput, validateContact } from "@/lib/utils";
import { GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "./Icons";

/**
 * Where messages go (all set at build time, in order of preference):
 *  1. NEXT_PUBLIC_CONTACT_API_URL: the Go contact service (stores messages in MongoDB), if deployed
 *  2. NEXT_PUBLIC_WEB3FORMS_KEY: Web3Forms emails each message to my inbox (the key is public by design)
 *  3. otherwise FormSubmit (or NEXT_PUBLIC_FORM_ENDPOINT)
 * If the request cannot be sent at all (network or browser blocking), the visitor's mail app opens
 * with the message already filled in, so nothing is lost.
 */
const API_URL = process.env.NEXT_PUBLIC_CONTACT_API_URL ?? "";
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || `https://formsubmit.co/ajax/${site.email}`;

class NetworkError extends Error {}

async function postJSON(url: string, body: unknown): Promise<{ res: Response; data: Record<string, unknown> }> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new NetworkError("The message service could not be reached");
  }
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { res, data };
}

async function deliver(values: ContactInput, website: string): Promise<void> {
  const subject = `Portfolio message from ${values.name}`;
  if (API_URL) {
    const { res, data } = await postJSON(`${API_URL.replace(/\/$/, "")}/api/contact`, { ...values, website });
    if (!res.ok) throw new Error(String(data.error ?? `Request failed (${res.status})`));
    return;
  }
  if (WEB3FORMS_KEY) {
    const { res, data } = await postJSON("https://api.web3forms.com/submit", {
      access_key: WEB3FORMS_KEY,
      subject,
      from_name: "jabintasnimurmy.com",
      name: values.name,
      email: values.email,
      message: values.message,
      botcheck: website,
    });
    if (!res.ok || data.success !== true) throw new Error(String(data.message ?? `Request failed (${res.status})`));
    return;
  }
  const { res, data } = await postJSON(FORM_ENDPOINT, {
    name: values.name,
    email: values.email,
    message: values.message,
    _subject: subject,
    _template: "table",
    _honey: website,
  });
  if (!res.ok || String(data.success) !== "true") throw new Error(String(data.message ?? `Request failed (${res.status})`));
}

function openMailApp(values: ContactInput) {
  const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio message from ${values.name}`)}&body=${body}`;
}

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

export default function Contact() {
  const [values, setValues] = useState<ContactInput>({ name: "", email: "", message: "" });
  const [website, setWebsite] = useState(""); // honeypot: real people leave it empty
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const update = (field: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (website) return; // honeypot filled: silently ignore bots

    setStatus({ kind: "sending" });
    try {
      await deliver(values, website);
      setValues({ name: "", email: "", message: "" });
      setStatus({ kind: "ok", message: "Thanks! Your message has been sent. I'll get back to you soon." });
    } catch (err) {
      if (err instanceof NetworkError) {
        setStatus({ kind: "error", message: "The form service is blocked on this network or browser, so your email app has opened with the message ready to send." });
        openMailApp(values);
        return;
      }
      setStatus({ kind: "error", message: `${err instanceof Error ? err.message : "Something went wrong"}. You can also email me directly at` });
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">07 · Contact</p>
          <h2 className="section-title">
            Let&apos;s build something <span className="grad-text">reliable.</span>
          </h2>
          <p className="section-sub">Open to full-time roles in software, data, HPC and full-stack development.</p>
        </div>

        <div className="contact-grid">
          <div className="panel contact-info reveal">
            <h3>Reach me directly</h3>
            <p>I usually reply within a day.</p>
            <a className="contact-row" href={`mailto:${site.email}`}>
              <MailIcon /> <span>{site.email}</span>
            </a>
            <a className="contact-row" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon /> <span>linkedin.com/in/jabin-tasnim-khan-urmy</span>
            </a>
            <a className="contact-row" href={site.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon /> <span>github.com/JabinTasnimUrmy</span>
            </a>
            <div className="contact-row">
              <PinIcon /> <span>{site.location}</span>
            </div>
          </div>

          <form className="panel form reveal" style={{ ["--delay" as string]: "120ms" }} onSubmit={onSubmit} noValidate>
            <div className="field" data-invalid={Boolean(errors.name)}>
              <label htmlFor="c-name">Name</label>
              <input id="c-name" name="name" autoComplete="name" value={values.name} onChange={update("name")} aria-invalid={Boolean(errors.name)} aria-describedby="e-name" />
              {errors.name && (
                <span id="e-name" className="field-error">
                  {errors.name}
                </span>
              )}
            </div>
            <div className="field" data-invalid={Boolean(errors.email)}>
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" value={values.email} onChange={update("email")} aria-invalid={Boolean(errors.email)} aria-describedby="e-email" />
              {errors.email && (
                <span id="e-email" className="field-error">
                  {errors.email}
                </span>
              )}
            </div>
            <div className="field" data-invalid={Boolean(errors.message)}>
              <label htmlFor="c-message">Message</label>
              <textarea id="c-message" name="message" rows={6} value={values.message} onChange={update("message")} aria-invalid={Boolean(errors.message)} aria-describedby="e-message" />
              {errors.message && (
                <span id="e-message" className="field-error">
                  {errors.message}
                </span>
              )}
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="c-website">Website</label>
              <input id="c-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <button type="submit" className="btn btn-primary" disabled={status.kind === "sending"}>
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
              {status.message && (
                <span className={`form-status ${status.kind === "ok" ? "ok" : "err"}`} role="status">
                  {status.message}{" "}
                  {status.kind === "error" && (
                    <a href={`mailto:${site.email}`} style={{ textDecoration: "underline" }}>
                      {site.email}
                    </a>
                  )}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
