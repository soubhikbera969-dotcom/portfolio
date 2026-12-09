"use client";

import Chapter from "@/components/Chapter";
import JitterTitle from "@/components/JitterTitle";
import Reveal from "@/components/Reveal";
import PhoneFeed from "@/components/PhoneFeed";
import { chapters, feedPosts, internshipPosters } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[11];

export default function FeedInternship() {
  const openLightbox = useUI((state) => state.openLightbox);
  const feedItems = [...feedPosts, ...internshipPosters].map((post) => ({
    label: post.label,
    src: post.src,
    bg: post.bg,
    ink: post.ink,
    kind: "art" as const,
  }));

  return (
    <Chapter chapter={chapter} index={11}>
      <div className="container-wide">
        <Reveal className="chapter__head">
          <div>
            <span className="kicker">
              {chapter.num} · {chapter.label}
            </span>
            <JitterTitle
              id="feed-internship-title"
              text={chapter.title}
              className="chapter-title"
            />
            <p className="tagline" style={{ marginTop: 16 }}>
              Learning. Growing. Contributing.
            </p>
          </div>
          <div className="chapter__head-side" style={{ textAlign: "right", alignItems: "flex-end" }}>
            <span
              style={{
                fontFamily: "var(--face-display)",
                fontWeight: 700,
                fontSize: "clamp(1.4rem, 2.6vw, 2.2rem)",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--ivory)",
              }}
            >
              Internship
            </span>
            <p className="tagline" style={{ textAlign: "right" }}>
              A year inside a studio: grids, critiques and shipping the feed.
            </p>
          </div>
        </Reveal>

        <div className="feed-composite">
          <Reveal variant="left">
            <div className="post-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {feedPosts.map((post, index) => (
                <button
                  key={post.label}
                  type="button"
                  className="post"
                  style={{ background: post.bg, color: post.ink }}
                  data-cursor="view"
                  onClick={() => openLightbox("Feed design", feedItems, index)}
                  aria-label={`View ${post.label}`}
                >
                  <img className="post__img" src={post.src} alt="" loading="lazy" />
                  <span className="post__label">{post.label}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="phone-pair">
              <PhoneFeed posts={feedPosts} tilt />
              <PhoneFeed posts={internshipPosters} />
            </div>
          </Reveal>

          <Reveal delay={2}>
            <div className="post-grid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              {internshipPosters.map((poster, index) => (
                <button
                  key={poster.label}
                  type="button"
                  className="post"
                  style={{ background: poster.bg, color: poster.ink }}
                  data-cursor="view"
                  onClick={() =>
                    openLightbox("Internship posters", feedItems, feedPosts.length + index)
                  }
                  aria-label={`View ${poster.label}`}
                >
                  <img className="post__img" src={poster.src} alt="" loading="lazy" />
                  <span className="post__label">{poster.label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
