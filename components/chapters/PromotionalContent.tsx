"use client";

import Chapter, { ChapterHead } from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import { chapters, promoPosters } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[14];

const words = ["Drop 01", "Night run", "Motion", "Signal"];

export default function PromotionalContent() {
  const openLightbox = useUI((state) => state.openLightbox);
  const items = promoPosters.map((poster, index) => ({
    label: words[index],
    src: poster.src,
    bg: poster.bg,
    ink: poster.ink,
    kind: "poster" as const,
  }));

  return (
    <Chapter chapter={chapter} index={14}>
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
              Campaign posters · social promos
            </p>
          }
        />

        <Reveal delay={1}>
          <div className="promo-row">
            {promoPosters.map((poster, index) => (
              <button
                key={poster.label}
                type="button"
                className="promo"
                style={{ background: poster.bg, color: poster.ink }}
                onClick={() => openLightbox("Promotional content", items, index)}
                data-cursor="view"
                aria-label={`View ${words[index]} poster`}
              >
                <img className="promo__img" src={poster.src} alt="" loading="lazy" />
                <span className="promo__tag">Campaign · 2026 · {words[index]}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </Chapter>
  );
}
