"use client";

import Chapter, { ChapterHead } from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import { brandPages, chapters } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[10];

export default function BrandProfileBook() {
  const openLightbox = useUI((state) => state.openLightbox);
  const items = brandPages.map((page) => ({
    label: page.label,
    src: page.src,
    bg: page.tone,
    ink: "#4a3a22",
    kind: "page" as const,
  }));

  return (
    <Chapter chapter={chapter} index={10}>
      <div className="container-wide">
        <ChapterHead
          chapter={chapter}
          tagline={chapter.tagline}
          side={
            <p className="tagline" style={{ textAlign: "right" }}>
              A brand book fans out one page at a time: cover, plates, type, close.
            </p>
          }
        />

        <Reveal delay={1}>
          <div className="pages">
            {brandPages.map((page, index) => (
              <button
                key={page.label}
                type="button"
                className="page-sheet page-sheet--photo"
                style={{ background: page.tone }}
                data-cursor="view"
                onClick={() => openLightbox("Brand profile book", items, index)}
                aria-label={`Open ${page.label} page`}
              >
                <img className="page-sheet__img" src={page.src} alt="" loading="lazy" />
                <span className="page-sheet__caption">{page.label}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </Chapter>
  );
}
