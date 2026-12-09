"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useUI } from "@/lib/store";

export default function Preloader() {
  const setLoaded = useUI((state) => state.setLoaded);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduced ? 250 : 1800;
    const wipe = reduced ? 200 : 800;

    const t1 = window.setTimeout(() => {
      setLoaded(true);
      setLeaving(true);
      t2 = window.setTimeout(() => setGone(true), wipe);
    }, hold);
    let t2 = 0;

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [setLoaded]);

  useEffect(() => {
    if (!gone) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [gone]);

  if (gone) return null;

  return (
    <div className={`preloader ${leaving ? "preloader--out" : ""}`} aria-hidden="true">
      <div className="preloader__inner">
        <div className="preloader__line" />
        <div className="preloader__word">
          {"PORTFOLIO".split("").map((char, index) => (
            <span key={index} style={{ "--i": index } as CSSProperties}>
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
