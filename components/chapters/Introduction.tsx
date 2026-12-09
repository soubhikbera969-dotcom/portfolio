"use client";

import Chapter from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import JitterTitle from "@/components/JitterTitle";
import Typewriter from "@/components/Typewriter";
import { chapters, site } from "@/content/site";
import { scrollToId } from "@/lib/lenis";

const chapter = chapters[1];

const socials = [
  {
    label: "Email",
    href: `mailto:${site.email}`,
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="1.5" y="3" width="13" height="10" rx="1" stroke="currentColor" />
        <path d="M2 4 L8 9 L14 4" stroke="currentColor" />
      </svg>
    ),
  },
  {
    label: "Portfolio archive",
    href: "#content",
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6" stroke="currentColor" />
        <path d="M2 8 H14 M8 2 C10.5 4.5 10.5 11.5 8 14 C5.5 11.5 5.5 4.5 8 2" stroke="currentColor" />
      </svg>
    ),
  },
  {
    label: "Case studies",
    href: "#other-projects",
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="5" height="5" stroke="currentColor" />
        <rect x="9" y="9" width="5" height="5" stroke="currentColor" />
        <path d="M9 4.5 H14 M4.5 9 V14" stroke="currentColor" />
      </svg>
    ),
  },
  {
    label: "Process",
    href: "#feed-internship",
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 13 L6 4 L13 3 L12 10 Z" stroke="currentColor" />
        <path d="M6 10 L13 3" stroke="currentColor" />
      </svg>
    ),
  },
  {
    label: "Résumé",
    href: "#contact",
    icon: (
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M4 1.5 H10 L12.5 4 V14.5 H4 Z" stroke="currentColor" />
        <path d="M6 6.5 H10 M6 9 H10 M6 11.5 H9" stroke="currentColor" />
      </svg>
    ),
  },
];

export default function Introduction() {
  return (
    <Chapter chapter={chapter} index={1}>
      <div className="container-wide">
        <div className="intro-grid">
          <Reveal variant="left">
            <div className="portrait">
              <div className="portrait__frame">
                <img
                  src="/art/intro.jpg"
                  alt={`Portrait of ${site.name}, ${site.role.toLowerCase()}, in the studio`}
                />
              </div>
              <div className="intro-info">
                <div>
                  <span>Name</span> {site.name}
                </div>
                <div>
                  <span>Role</span> {site.role}
                </div>
                <div>
                  <span>Focus</span> {site.focus}
                </div>
                <div>
                  <span>Tools</span> {site.tools}
                </div>
              </div>
              <div className="intro-socials">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="social-dot"
                    aria-label={social.label}
                    onClick={(event) => {
                      if (social.href.startsWith("#")) {
                        event.preventDefault();
                        scrollToId(social.href.slice(1));
                      }
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="kicker">Hello, I&apos;m {site.name}</span>
              <JitterTitle
                id="introduction-title"
                text={chapter.title}
                className="chapter-title"
              />
            </Reveal>
            <Reveal delay={1} className="body-copy">
              <p>
                With a <span className="intro-highlight">keen eye for detail</span> and a{" "}
                <span className="intro-highlight">creative mindset</span>, {site.intro}
              </p>
            </Reveal>
            <Reveal delay={2}>
              <p className="intro-closing">
                <Typewriter text={site.introClosing} />
              </p>
              <a
                href="#content"
                className="btn"
                style={{ marginTop: 8 }}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToId("content");
                }}
              >
                See the work
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </Chapter>
  );
}
