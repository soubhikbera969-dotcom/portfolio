"use client";

import Chapter, { ChapterHead } from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import { chapters, illustrationTiles } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[3];

export default function Illustration() {
  const openLightbox = useUI((state) => state.openLightbox);

  const items = illustrationTiles.map((tile) => ({
    label: tile.label,
    src: tile.src,
    bg: tile.bg,
    ink: tile.ink,
  }));

  return (
    <Chapter chapter={chapter} index={3}>
      <div className="container-wide">
        <ChapterHead
          chapter={chapter}
          tagline={chapter.tagline}
          side={
            <p style={{ fontFamily: "var(--face-condensed)", letterSpacing: "0.14em", fontSize: "0.78rem", textTransform: "uppercase" }}>
              08 pieces · 2024—2026
            </p>
          }
        />

        <div className="tile-grid">
          {illustrationTiles.map((tile, index) => (
            <Reveal key={tile.label} delay={index} variant="scale" className="art-tile-wrap">
              <button
                type="button"
                className="art-tile"
                style={{ background: tile.bg }}
                data-cursor="view"
                onClick={() => openLightbox("Illustration", items, index)}
                aria-label={`View ${tile.label}`}
              >
                <img className="art-tile__img" src={tile.src} alt="" loading="lazy" />
                <span className="art-tile__name">{tile.label}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </Chapter>
  );
}
