"use client";

import { useEffect, useState } from "react";
import { toc } from "@/content/site";
import { scrollToId } from "@/lib/lenis";
import { useUI } from "@/lib/store";

function tocIndexFor(chapter: number) {
  if (chapter >= 3 && chapter <= 4) return 0;
  if (chapter >= 5 && chapter <= 6) return 1;
  if (chapter >= 7 && chapter <= 12) return 2;
  if (chapter >= 1 && chapter <= 2) return 3;
  return 4;
}

export default function Nav() {
  const mode = useUI((state) => state.mode);
  const active = useUI((state) => state.active);
  const toggleMode = useUI((state) => state.toggleMode);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last + 6 && y > 180);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (mode === "bento") return null;

  const activeToc = tocIndexFor(active);

  return (
    <header className={`nav ${hidden ? "nav--hidden" : ""}`}>
      <div className="container-wide nav__bar">
        <a
          href="#hero"
          className="wordmark"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("hero");
          }}
        >
          P/F
        </a>
        <nav className="nav__toc" aria-label="Chapters">
          {toc.map((item, index) => (
            <a
              key={item.slug}
              href={`#${item.slug}`}
              className="nav__link"
              data-active={activeToc === index}
              onClick={(event) => {
                event.preventDefault();
                scrollToId(item.slug);
              }}
            >
              {item.num} {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="nav__grid-btn"
          onClick={toggleMode}
          aria-label="Open bento overview"
          data-cursor="view"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="1" y="1" width="5.4" height="5.4" stroke="currentColor" />
            <rect x="9.6" y="1" width="5.4" height="5.4" stroke="currentColor" />
            <rect x="1" y="9.6" width="5.4" height="5.4" stroke="currentColor" />
            <rect x="9.6" y="9.6" width="5.4" height="5.4" stroke="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
}
