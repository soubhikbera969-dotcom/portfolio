"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site, chapters } from "@/content/site";
import { useUI } from "@/lib/store";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const loaded = useUI((state) => state.loaded);
  const setActive = useUI((state) => state.setActive);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActive(0);
          const root = el.ownerDocument.documentElement;
          root.style.setProperty("--glow-x", `${chapters[0].glow[0]}%`);
          root.style.setProperty("--glow-y", `${chapters[0].glow[1]}%`);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [setActive]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = ref.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chars = Array.from(root.querySelectorAll<HTMLElement>(".hero__char"));
    const innerChars = Array.from(root.querySelectorAll<HTMLElement>(".hero__char-inner"));
    const portChars = Array.from(root.querySelectorAll<HTMLElement>(".hero__word--port .hero__char"));
    const folioChars = Array.from(root.querySelectorAll<HTMLElement>(".hero__word--folio .hero__char"));
    const wordPort = root.querySelector<HTMLElement>(".hero__word--port");
    const wordFolio = root.querySelector<HTMLElement>(".hero__word--folio");
    const mascotWrap = root.querySelector<HTMLElement>(".hero__mascot-wrap");
    const mascot = root.querySelector<HTMLElement>(".hero__mascot");
    const labels = Array.from(root.querySelectorAll<HTMLElement>(".hero__label"));
    const sparks = Array.from(root.querySelectorAll<HTMLElement>(".hero__spark"));

    const listeners: Array<() => void> = [];

    const ctx = gsap.context(() => {
      if (!loaded) {
        if (!reduced) {
          gsap.set(chars, { opacity: 0 });
          gsap.set(mascotWrap, { opacity: 0 });
          gsap.set(labels, { opacity: 0 });
        }
        return;
      }

      if (reduced) {
        gsap.set([chars, mascotWrap, labels], { opacity: 1, clearProps: "all" });
        return;
      }

      const entrance = gsap.timeline({ delay: 0.15 });
      entrance
        .fromTo(
          portChars,
          { yPercent: 120, rotate: 6, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, stagger: 0.055, duration: 1.15, ease: "expo.out" },
        )
        .fromTo(
          folioChars,
          { yPercent: 120, rotate: -6, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, stagger: 0.055, duration: 1.15, ease: "expo.out" },
          0.18,
        )
        .fromTo(
          mascotWrap,
          { y: 90, opacity: 0, scale: 0.92 },
          { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: "back.out(1.5)" },
          0.45,
        )
        .fromTo(labels, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.95);

      gsap.to(innerChars, {
        y: () => gsap.utils.random(-4, 4),
        duration: () => gsap.utils.random(4, 6),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: (index) => index * 0.18,
      });

      const onEnter = (index: number) => () => {
        gsap.to(chars, {
          y: (i) => (i === index ? -14 : Math.abs(i - index) === 1 ? -7 : 0),
          scale: (i) => (i === index ? 1.06 : 1),
          duration: 0.25,
          ease: "power2.out",
          overwrite: "auto",
        });
      };
      const onLeave = () => {
        gsap.to(chars, { y: 0, scale: 1, duration: 0.45, ease: "power2.out", overwrite: "auto" });
      };
      chars.forEach((char, index) => {
        char.addEventListener("pointerenter", onEnter(index));
        char.addEventListener("pointerleave", onLeave);
        listeners.push(() => {
          char.removeEventListener("pointerenter", onEnter(index));
          char.removeEventListener("pointerleave", onLeave);
        });
      });

      const onMove = (event: PointerEvent) => {
        if (!mascot) return;
        const rect = root.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        gsap.to(mascot, {
          rotateY: px * 7,
          x: px * 12,
          y: py * 10,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        });
      };
      const onPointerLeave = () => {
        gsap.to(mascot, { rotateY: 0, x: 0, y: 0, duration: 0.6, ease: "power2.out" });
      };
      root.addEventListener("pointermove", onMove);
      root.addEventListener("pointerleave", onPointerLeave);
      listeners.push(() => {
        root.removeEventListener("pointermove", onMove);
        root.removeEventListener("pointerleave", onPointerLeave);
      });

      const onClick = () => {
        if (!mascot) return;
        gsap
          .timeline()
          .to(mascot, { scaleY: 0.94, scaleX: 1.04, duration: 0.16, ease: "power2.in" })
          .to(mascot, { scaleY: 1.04, scaleX: 0.97, duration: 0.2, ease: "power2.out" })
          .to(mascot, { scaleY: 1, scaleX: 1, duration: 0.25, ease: "back.out(2)" });
        sparks.forEach((spark) => {
          gsap.fromTo(
            spark,
            { opacity: 1, x: 0, y: 0, scale: 1 },
            {
              opacity: 0,
              x: gsap.utils.random(-70, 70),
              y: gsap.utils.random(-80, -20),
              scale: gsap.utils.random(0.4, 1),
              duration: 0.7,
              ease: "power2.out",
            },
          );
        });
      };
      mascot?.addEventListener("click", onClick);
      listeners.push(() => mascot?.removeEventListener("click", onClick));

      const scrollTl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top top", end: "70% top", scrub: 1 },
      });
      scrollTl
        .to(wordPort, { xPercent: -10, opacity: 0, ease: "none" }, 0)
        .to(wordFolio, { xPercent: 10, opacity: 0, ease: "none" }, 0)
        .to(mascotWrap, { yPercent: -12, ease: "none" }, 0)
        .to(labels, { opacity: 0, ease: "none" }, 0.2);

      const flip = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 1 },
      });
      flip.to(root, { scale: 0.92, borderRadius: 10, ease: "none" }, 0);
    }, root);

    return () => {
      listeners.forEach((remove) => remove());
      ctx.revert();
    };
  }, [loaded]);

  return (
    <section
      ref={ref}
      id="hero"
      aria-labelledby="hero-title"
      className="hero slide"
      style={{ transformOrigin: "50% 0%" }}
    >
      <h1 id="hero-title" className="sr-only">
        Portfolio — Illustrator &amp; Graphic Designer
      </h1>

      <div className="hero__stage">
        <div className="hero__word hero__word--port" aria-hidden="true">
          {"PORT".split("").map((char, index) => (
            <span key={index} className="hero__char">
              <span className="hero__char-inner">{char}</span>
            </span>
          ))}
        </div>

        <div className="hero__mascot-wrap">
          <img
            src={site.mascot.src}
            alt={site.mascot.alt}
            className="hero__mascot"
            width={476}
            height={1400}
            data-cursor="view"
            draggable={false}
          />
          {Array.from({ length: 6 }).map((_, index) => (
            <span
              key={index}
              className="hero__spark"
              style={{ left: "50%", bottom: "55%" }}
              aria-hidden="true"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" />
              </svg>
            </span>
          ))}
        </div>

        <div className="hero__word hero__word--folio" aria-hidden="true">
          {"FOLIO".split("").map((char, index) => (
            <span key={index} className="hero__char">
              <span className="hero__char-inner">{char}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="hero__labels">
        <span className="hero__label">Illustrator</span>
        <span className="hero__label">Graphic Designer</span>
      </div>
    </section>
  );
}
