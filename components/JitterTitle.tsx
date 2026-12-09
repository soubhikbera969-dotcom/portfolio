"use client";

import { jitterFor } from "@/lib/split";

type Props = {
  id?: string;
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
};

export default function JitterTitle({ id, text, className = "", as = "h2" }: Props) {
  const Tag = as;
  return (
    <Tag id={id} className={className} aria-label={text}>
      {Array.from(text).map((char, index) => {
        const { scaleY, dy } = jitterFor(index);
        return (
          <span
            key={index}
            aria-hidden="true"
            className="jitter-char"
            style={{ transform: `scaleY(${scaleY}) translateY(${dy}px)` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        );
      })}
    </Tag>
  );
}
