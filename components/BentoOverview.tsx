"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { chapters } from "@/content/site";
import { scrollToId } from "@/lib/lenis";
import { useUI } from "@/lib/store";

export default function BentoOverview() {
  const setMode = useUI((state) => state.setMode);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const choose = (slug: string) => {
    setMode("story");
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(slug)));
  };

  return (
    <motion.main
      className="bento paper-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="container-wide">
        <div className="bento__head">
          <div>
            <span className="kicker" style={{ color: "#0e6a82" }}>
              Overview · 15 slides
            </span>
            <h1
              className="display"
              style={{ color: "#07384a", fontSize: "clamp(2rem, 4vw, 3.2rem)" }}
            >
              The board
            </h1>
          </div>
          <button type="button" className="btn" onClick={() => setMode("story")}>
            Story mode
          </button>
        </div>

        <div className="bento__grid">
          {chapters.map((chapter, index) => (
            <button
              key={chapter.slug}
              type="button"
              className={`bento-card ${index === 0 ? "bento-card--hero" : ""}`}
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,.06), transparent 40%), radial-gradient(120% 90% at ${chapter.glow[0]}% ${chapter.glow[1]}%, var(--teal-700) 0%, var(--teal-800) 35%, var(--teal-900) 70%, var(--teal-950) 100%)`,
              }}
              onClick={() => choose(chapter.slug)}
              data-cursor="view"
            >
              <span className="bento-card__num">{chapter.num}</span>
              <span className="bento-card__title">{chapter.title}</span>
              <span className="bento-card__meta">{chapter.label}</span>
              <span className="bento-card__art" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </motion.main>
  );
}
