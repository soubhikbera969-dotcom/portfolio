"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import Chapter, { ChapterHead } from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import { chapters } from "@/content/site";

const chapter = chapters[8];

export default function ProductBookDesign() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const coneRef = useRef<HTMLDivElement>(null);

  const onMove = (event: ReactPointerEvent) => {
    const scene = sceneRef.current;
    const cone = coneRef.current;
    if (!scene || !cone) return;
    const rect = scene.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width - 0.5;
    cone.style.transform = `translateX(-50%) rotate(${ratio * 10}deg)`;
  };

  const onLeave = () => {
    if (coneRef.current) coneRef.current.style.transform = "translateX(-50%) rotate(0deg)";
  };

  return (
    <Chapter chapter={chapter} index={8}>
      <div className="container-wide">
        <ChapterHead
          chapter={chapter}
          tagline={chapter.tagline}
          side={
            <p
              style={{
                fontFamily: "var(--face-condensed)",
                fontSize: "0.8rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--teal-500)",
              }}
            >
              Packaging · Print · Editorial · Display
            </p>
          }
        />

        <Reveal>
          <div
            className="lamp-scene"
            ref={sceneRef}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
          >
            <div className="lamp" aria-hidden="true">
              <svg width="150" height="120" viewBox="0 0 150 120" fill="none">
                <path d="M75 0 V34" stroke="#9fc9d3" strokeWidth="1.4" />
                <path d="M34 70 L58 34 H92 L116 70 Z" fill="#d7e8e1" />
                <path d="M34 70 H116" stroke="#b8cfc7" strokeWidth="2" />
                <circle cx="75" cy="76" r="7" fill="#f7f2dd" />
              </svg>
            </div>
            <div className="lamp__cone" ref={coneRef} style={{ transition: "transform 0.4s ease" }} />

            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={index}
                className="dust"
                style={{
                  left: `${34 + (index * 37) % 34}%`,
                  top: `${30 + (index * 13) % 30}%`,
                  animationDelay: `${(index * 0.7).toFixed(1)}s`,
                }}
                aria-hidden="true"
              />
            ))}

            <div className="pedestal pedestal--a">
              <img
                className="pedestal-photo pedestal-photo--a"
                src="/art/product-botanica.jpg"
                alt="Botanica sage packaging box on a stone plinth"
                loading="lazy"
              />
            </div>

            <div className="pedestal pedestal--b">
              <img
                className="pedestal-photo pedestal-photo--b"
                src="/art/product-jar.jpg"
                alt="Cream ceramic cosmetic jar with a wooden lid"
                loading="lazy"
              />
            </div>

            <div className="pedestal pedestal--c">
              <img
                className="pedestal-photo pedestal-photo--c"
                src="/art/product-carton.jpg"
                alt="Kraft carton with abstract leaf print beside a ceramic vase"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </Chapter>
  );
}
