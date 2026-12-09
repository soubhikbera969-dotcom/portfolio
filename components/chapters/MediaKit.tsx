"use client";

import Chapter, { ChapterHead } from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import { chapters, mediaKit } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[13];

export default function MediaKit() {
  const openLightbox = useUI((state) => state.openLightbox);
  const items = mediaKit.map((entry) => ({
    label: entry.label,
    src: entry.src,
    bg: entry.tone,
    ink: "#f3efd9",
    kind: "kit" as const,
  }));

  return (
    <Chapter chapter={chapter} index={13}>
      <div className="container-wide">
        <ChapterHead
          chapter={chapter}
          tagline={chapter.tagline}
          side={
            <p
              style={{
                fontFamily: "var(--face-condensed)",
                fontSize: "0.78rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--teal-500)",
              }}
            >
              Product · Object · Identity
            </p>
          }
        />

        <div className="kit-row">
          {mediaKit.map((entry, index) => (
            <Reveal key={entry.label} delay={index}>
              <button
                type="button"
                className="kit-card"
                style={{ background: entry.tone, width: "100%" }}
                onClick={() => openLightbox("Media kit", items, index)}
                data-cursor="view"
                aria-label={`Open ${entry.label} study`}
              >
                <img className="kit-card__img" src={entry.src} alt={entry.alt} loading="lazy" />
                <span className="kit-card__glint" aria-hidden="true" />
                <span className="kit-card__label">{entry.label} · product study</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </Chapter>
  );
}
