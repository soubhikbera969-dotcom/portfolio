"use client";

import { useEffect, useRef } from "react";
import Chapter from "@/components/Chapter";
import JitterTitle from "@/components/JitterTitle";
import Reveal from "@/components/Reveal";
import { chapters } from "@/content/site";

const chapter = chapters[7];

export default function OtherProjects() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = Array.from(el.querySelectorAll<HTMLElement>(".jitter-char"));
    const onMove = (event: PointerEvent) => {
      for (const char of chars) {
        const rect = char.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = cx - event.clientX;
        const dy = cy - event.clientY;
        const distance = Math.hypot(dx, dy);
        if (distance < 140) {
          const force = (140 - distance) / 140;
          char.style.translate = `${(dx / (distance || 1)) * 8 * force}px ${(dy / (distance || 1)) * 8 * force}px`;
        } else {
          char.style.translate = "0px 0px";
        }
      }
    };
    const onLeave = () => {
      for (const char of chars) char.style.translate = "0px 0px";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <Chapter chapter={chapter} index={7} className="divider">
      <div className="container-wide" style={{ textAlign: "center" }}>
        <span className="kicker">{chapter.num} · Intermission</span>
        <div style={{ position: "relative", display: "inline-block" }}>
          <span className="divider__line" aria-hidden="true" />
          <JitterTitle
            id="other-projects-title"
            text={chapter.title}
            className="chapter-title divider__title"
          />
        </div>
        <Reveal delay={1}>
          <p className="tagline" style={{ marginInline: "auto", marginTop: 20 }}>
            {chapter.tagline}
          </p>
        </Reveal>
      </div>
    </Chapter>
  );
}
