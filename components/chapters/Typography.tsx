"use client";

import Chapter from "@/components/Chapter";
import JitterTitle from "@/components/JitterTitle";
import Reveal from "@/components/Reveal";
import { chapters, typographyPosters } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[4];

export default function Typography() {
  const openLightbox = useUI((state) => state.openLightbox);
  const items = typographyPosters.map((poster) => ({
    label: poster.label,
    src: poster.src,
    bg: poster.bg,
    ink: poster.ink,
    kind: "poster" as const,
  }));

  return (
    <Chapter chapter={chapter} index={4}>
      <div className="container-wide">
        <div className="split-2">
          <Reveal>
            <span className="kicker">
              {chapter.num} · {chapter.label}
            </span>
            <JitterTitle
              id="typography-title"
              text={chapter.title}
              className="chapter-title"
            />
            <p className="tagline" style={{ marginTop: 18 }}>
              {chapter.tagline}
            </p>
            <hr className="rule" style={{ marginTop: 26, width: "60%" }} />
            <p
              style={{
                marginTop: 18,
                fontFamily: "var(--face-condensed)",
                fontSize: "0.8rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--teal-500)",
              }}
            >
              Lettering · Posters · Covers
            </p>
          </Reveal>

          <Reveal delay={1}>
            <div className="collage">
              {typographyPosters.map((poster, index) => (
                <button
                  key={poster.label}
                  type="button"
                  className={`poster poster--${poster.style}`}
                  style={{ background: poster.bg, color: poster.ink }}
                  data-cursor="view"
                  onClick={() => openLightbox("Typography", items, index)}
                  aria-label={`View ${poster.label} poster`}
                >
                  <img className="poster__img" src={poster.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
