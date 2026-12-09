"use client";

import { useEffect, useRef, useState } from "react";
import Chapter from "@/components/Chapter";
import JitterTitle from "@/components/JitterTitle";
import Reveal from "@/components/Reveal";
import { chapters, toc } from "@/content/site";
import { scrollToId } from "@/lib/lenis";

const chapter = chapters[2];

function CountUp({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / 800);
          setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{String(value).padStart(2, "0")}</span>;
}

export default function Content() {
  return (
    <Chapter chapter={chapter} index={2}>
      <div className="container-wide" style={{ textAlign: "center" }}>
        <Reveal>
          <span className="kicker">{chapter.num} · Contents</span>
          <JitterTitle id="content-title" text={chapter.title} className="chapter-title" />
        </Reveal>

        <Reveal delay={1}>
          <div className="toc">
            {toc.map((item) => (
              <button
                key={item.slug}
                type="button"
                className="toc__item"
                onClick={() => scrollToId(item.slug)}
              >
                <span className="toc__num">
                  <CountUp target={Number(item.num)} />
                </span>
                <span className="toc__label">{item.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={2}>
          <p
            className="tagline"
            style={{ marginInline: "auto", marginTop: 40, textAlign: "center" }}
          >
            Fifteen slides, one story: illustrations, type, covers, feeds and the work in between.
          </p>
        </Reveal>
      </div>
    </Chapter>
  );
}
