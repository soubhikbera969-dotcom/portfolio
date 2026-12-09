"use client";

import { useEffect, useRef } from "react";

export default function SignatureLine() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      path.style.strokeDashoffset = `${1 - progress}`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <svg
      className="signature-line"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        ref={pathRef}
        d="M50 -2 C28 16, 72 32, 50 50 C28 68, 72 84, 50 102"
        pathLength={1}
        fill="none"
        stroke="#f3efd9"
        strokeWidth={1}
        strokeDasharray={1}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
