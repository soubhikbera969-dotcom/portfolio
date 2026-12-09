"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useUI } from "@/lib/store";
import { getLenis } from "@/lib/lenis";

export default function Lightbox() {
  const lightbox = useUI((state) => state.lightbox);
  const closeLightbox = useUI((state) => state.closeLightbox);
  const stepLightbox = useUI((state) => state.stepLightbox);
  const closeRef = useRef<HTMLButtonElement>(null);

  const isOpen = Boolean(lightbox);

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    getLenis()?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      getLenis()?.start();
    };
  }, [isOpen, closeLightbox, stepLightbox]);

  const item = lightbox?.items[lightbox.index];

  return (
    <AnimatePresence>
      {lightbox && item ? (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <motion.div
            className="lightbox__panel"
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.98, y: 8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="lightbox__bar">
              <span>
                {lightbox.title} — {item.label}
              </span>
              <div style={{ display: "flex", gap: 10 }}>
                <button
                  type="button"
                  className="lightbox__btn"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous item"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M9 2 L3 7 L9 12" stroke="currentColor" />
                  </svg>
                </button>
                <button
                  type="button"
                  className="lightbox__btn"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next item"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M5 2 L11 7 L5 12" stroke="currentColor" />
                  </svg>
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  className="lightbox__btn"
                  onClick={closeLightbox}
                  aria-label="Close viewer"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M2 2 L10 10 M10 2 L2 10" stroke="currentColor" />
                  </svg>
                </button>
              </div>
            </div>
            <div
              className="lightbox__stage"
              style={
                {
                  background: item.src
                    ? "#071d26"
                    : `radial-gradient(110% 110% at 30% 20%, rgba(255,255,255,0.16), transparent 55%), ${item.bg ?? "#0e6a82"}`,
                  color: item.ink ?? "#f3efd9",
                } as CSSProperties
              }
            >
              <div
                style={{
                  position: "absolute",
                  inset: "8%",
                  border: "1px solid currentColor",
                  opacity: 0.35,
                  pointerEvents: "none",
                }}
              />
              {item.src ? (
                <>
                  <img
                    src={item.src}
                    alt={item.label}
                    style={{
                      position: "absolute",
                      inset: "5%",
                      width: "90%",
                      height: "90%",
                      objectFit: "contain",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      left: 24,
                      bottom: 16,
                      fontFamily: "var(--face-condensed)",
                      fontSize: "0.7rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      opacity: 0.75,
                    }}
                  >
                    {item.label}
                  </span>
                </>
              ) : (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "grid",
                    placeItems: "center",
                    padding: 24,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--face-display)",
                      fontWeight: 800,
                      textTransform: "uppercase",
                      fontSize: "clamp(2rem, 6vw, 4.4rem)",
                      lineHeight: 0.9,
                      textAlign: "center",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
