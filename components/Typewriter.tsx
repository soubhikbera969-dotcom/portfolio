"use client";

import { useEffect, useRef, useState } from "react";

export default function Typewriter({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        timer.current = window.setInterval(() => {
          setCount((value) => {
            if (value >= text.length) {
              if (timer.current) window.clearInterval(timer.current);
              return value;
            }
            return value + 1;
          });
        }, 34);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [text]);

  return (
    <span ref={ref}>
      {text.slice(0, count)}
      <span
        className="caret"
        style={{ opacity: count >= text.length ? 0 : 1 }}
        aria-hidden="true"
      />
    </span>
  );
}
