"use client";

import { useState } from "react";
import Chapter, { ChapterHead } from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import { chapters, jarLabels } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[9];

export default function JarLabelDesign() {
  const [active, setActive] = useState(jarLabels[0]);
  const openLightbox = useUI((state) => state.openLightbox);
  const items = jarLabels.map((label) => ({
    label: label.label,
    bg: label.bg,
    ink: label.ink,
    kind: "art" as const,
  }));

  return (
    <Chapter chapter={chapter} index={9}>
      <div className="container-wide">
        <ChapterHead chapter={chapter} tagline={chapter.tagline} />

        <div className="jar-grid">
          <Reveal variant="scale">
            <div className="jar-stage jar-stage--photo">
              <img
                className="jar-photo"
                src="/art/jar.jpg"
                alt="Honey jar packshot with a wooden honey dipper"
                loading="lazy"
              />
              <span
                className="jar__label jar__label--photo"
                style={{ background: active.bg, color: active.ink }}
              >
                <img className="jar__logo" src={active.logo} alt="" />
                <span>{active.label}</span>
              </span>
            </div>
          </Reveal>

          <div>
            <Reveal delay={1}>
              <div className="jar-labels">
                {jarLabels.map((label, index) => (
                  <button
                    key={label.label}
                    type="button"
                    className="jar-label"
                    style={{ background: label.bg, color: label.ink }}
                    onMouseEnter={() => setActive(label)}
                    onFocus={() => setActive(label)}
                    onClick={() => openLightbox("Jar labels", items, index)}
                    data-cursor="view"
                    aria-label={`Preview ${label.label}`}
                  >
                    {label.label}
                  </button>
                ))}
              </div>
              <p className="tagline" style={{ marginTop: 22 }}>
                Label systems for small-batch food brands.
              </p>
              <p
                style={{
                  marginTop: 10,
                  fontFamily: "var(--face-condensed)",
                  fontSize: "0.78rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--teal-500)",
                }}
              >
                Hover a label to preview it on the jar
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
