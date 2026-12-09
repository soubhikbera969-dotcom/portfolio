"use client";

import Chapter, { ChapterHead } from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import BeforeAfter from "@/components/BeforeAfter";
import { chapters, digitalImages } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[6];

export default function DigitalImaging() {
  const openLightbox = useUI((state) => state.openLightbox);
  const items = digitalImages.map((image) => ({
    label: image.label,
    src: image.src,
    bg: image.palette[0],
    ink: "#f3efd9",
    kind: "art" as const,
  }));

  return (
    <Chapter chapter={chapter} index={6}>
      <div className="container-wide">
        <ChapterHead chapter={chapter} tagline={chapter.tagline} />

        <div className="digital-grid">
          <Reveal variant="left">
            <button
              type="button"
              className="portrait-cut"
              style={{ width: "100%", border: 0, padding: 0 }}
              data-cursor="view"
              onClick={() => openLightbox("Digital imaging", items, 0)}
              aria-label="Open portrait study"
            >
              <img className="portrait-cut__img" src={digitalImages[0].src} alt="" loading="lazy" />
              <span
                style={{
                  position: "absolute",
                  left: 14,
                  bottom: 12,
                  fontFamily: "var(--face-condensed)",
                  fontSize: "0.66rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--mist)",
                  textShadow: "0 1px 6px rgba(2,20,27,0.7)",
                }}
              >
                {digitalImages[0].label}
              </span>
            </button>
          </Reveal>

          <Reveal delay={1}>
            <div className="digital-stack">
              <div>
                <BeforeAfter
                  label="Reveal the colour grade"
                  from="radial-gradient(120% 90% at 30% 20%, #3c4a50, #0d1a20 70%)"
                  to="radial-gradient(120% 90% at 30% 20%, #7e6a4e, #2a3a42 55%, #0d1a20 100%)"
                  image={digitalImages[1].src}
                />
              </div>
              {digitalImages.slice(1).map((image, index) => (
                <button
                  key={image.label}
                  type="button"
                  data-cursor="view"
                  onClick={() => openLightbox("Digital imaging", items, index + 1)}
                  aria-label={`Open ${image.label}`}
                  style={{
                    display: "block",
                    width: "100%",
                    aspectRatio: "16 / 10",
                    border: 0,
                    padding: 0,
                    borderRadius: 2,
                    cursor: "pointer",
                    background: image.palette[0],
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <img className="digital-stack__img" src={image.src} alt="" loading="lazy" />
                  <span
                    style={{
                      position: "absolute",
                      left: 12,
                      bottom: 10,
                      color: "#f3efd9",
                      fontFamily: "var(--face-condensed)",
                      fontSize: "0.66rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      textShadow: "0 1px 6px rgba(2,20,27,0.7)",
                    }}
                  >
                    {image.label}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
