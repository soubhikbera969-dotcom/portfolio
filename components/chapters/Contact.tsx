"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import Chapter from "@/components/Chapter";
import JitterTitle from "@/components/JitterTitle";
import Reveal from "@/components/Reveal";
import { chapters, site } from "@/content/site";

const chapter = chapters[15];

const confettiColors = ["#f2b632", "#f3efd9", "#1f93a8"];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
      // Static hosting has no API route — fall back to a prefilled mail draft.
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      form.reset();
    }
  };

  return (
    <Chapter chapter={chapter} index={15}>
      <div className="container-wide">
        <div className="contact-grid">
          <div>
            <Reveal>
              <span className="kicker">
                {chapter.num} · {chapter.label}
              </span>
              <JitterTitle
                id="contact-title"
                text={chapter.title}
                className="chapter-title contact-title"
              />
              <p className="body-copy" style={{ marginTop: 22 }}>
                {chapter.tagline} Freelance illustration, brand books and feed systems, from a
                single poster to a full identity.
              </p>
              <p style={{ marginTop: 26 }}>
                <a
                  href={`mailto:${site.email}`}
                  style={{
                    fontFamily: "var(--face-condensed)",
                    fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)",
                    letterSpacing: "0.04em",
                    color: "var(--cream)",
                    borderBottom: "1px solid var(--accent-yellow)",
                    paddingBottom: 3,
                  }}
                >
                  {site.email}
                </a>
              </p>
              <img
                src={site.mascot.src}
                alt=""
                className="contact-mascot"
                aria-hidden="true"
                draggable={false}
              />
            </Reveal>
          </div>

          <Reveal delay={1}>
            <div style={{ position: "relative" }}>
              <form onSubmit={onSubmit}>
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input id="contact-name" name="name" required autoComplete="name" />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                  />
                </div>
                <div className="field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" name="message" required rows={4} />
                </div>
                <button
                  type="submit"
                  className={`btn ${status === "sent" ? "btn--done" : ""}`}
                  disabled={status === "sending"}
                >
                  {status === "sent" ? (
                    <>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M2 7.5 L5.5 11 L12 3" stroke="currentColor" strokeWidth="1.8" />
                      </svg>
                      Message sent
                    </>
                  ) : status === "sending" ? (
                    "Sending…"
                  ) : (
                    "Send message"
                  )}
                </button>
              </form>

              {status === "sent" ? (
                <div
                  aria-hidden="true"
                  style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" }}
                >
                  {Array.from({ length: 20 }).map((_, index) => (
                    <span
                      key={index}
                      className="confetti"
                      style={{
                        left: `${30 + ((index * 37) % 40)}%`,
                        top: `${30 + ((index * 23) % 40)}%`,
                        background: confettiColors[index % confettiColors.length],
                        animationDelay: `${(index % 6) * 0.04}s`,
                        "--tx": `${(index % 2 === 0 ? 1 : -1) * (30 + ((index * 17) % 130))}px`,
                        "--ty": `${-(40 + ((index * 29) % 160))}px`,
                      } as CSSProperties}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
