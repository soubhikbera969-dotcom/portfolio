"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Reveal from "@/components/Reveal";
import JitterTitle from "@/components/JitterTitle";
import { useUI } from "@/lib/store";
import type { Chapter as ChapterMeta } from "@/content/site";

type Props = {
  chapter: ChapterMeta;
  index: number;
  children: ReactNode;
  className?: string;
};

export default function Chapter({ chapter, index, children, className = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const setActive = useUI((state) => state.setActive);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(index);
          const root = document.documentElement;
          root.style.setProperty("--glow-x", `${chapter.glow[0]}%`);
          root.style.setProperty("--glow-y", `${chapter.glow[1]}%`);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [chapter, index, setActive]);

  return (
    <section
      ref={ref}
      id={chapter.slug}
      aria-labelledby={`${chapter.slug}-title`}
      className={`chapter slide ${className}`}
    >
      {children}
    </section>
  );
}

export function ChapterHead({
  chapter,
  side,
  tagline,
}: {
  chapter: ChapterMeta;
  side?: ReactNode;
  tagline?: string;
}) {
  return (
    <Reveal className="chapter__head">
      <div>
        <span className="kicker">
          {chapter.num} · {chapter.label}
        </span>
        <JitterTitle
          id={`${chapter.slug}-title`}
          text={chapter.title}
          className="chapter-title"
        />
        {tagline ? <p className="tagline" style={{ marginTop: 16 }}>{tagline}</p> : null}
      </div>
      {side ? <div className="chapter__head-side">{side}</div> : null}
    </Reveal>
  );
}
