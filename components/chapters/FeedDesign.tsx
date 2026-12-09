"use client";

import Chapter from "@/components/Chapter";
import JitterTitle from "@/components/JitterTitle";
import Reveal from "@/components/Reveal";
import PhoneFeed from "@/components/PhoneFeed";
import { chapters, feedDesignPosts } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[12];

export default function FeedDesign() {
  const openLightbox = useUI((state) => state.openLightbox);
  const items = feedDesignPosts.map((post) => ({
    label: post.label,
    src: post.src,
    bg: post.bg,
    ink: post.ink,
    kind: "art" as const,
  }));

  return (
    <Chapter chapter={chapter} index={12}>
      <div className="container-wide">
        <Reveal>
          <span className="kicker">
            {chapter.num} · {chapter.label}
          </span>
          <JitterTitle id="feed-design-title" text={chapter.title} className="chapter-title" />
        </Reveal>

        <div className="feeddesign-grid">
          <Reveal variant="left">
            <div className="feed-flank">
              {feedDesignPosts.slice(0, 2).map((post, index) => (
                <button
                  key={post.label}
                  type="button"
                  className="post"
                  style={{ background: post.bg, color: post.ink }}
                  data-cursor="view"
                  onClick={() => openLightbox("Feed design", items, index)}
                  aria-label={`View ${post.label}`}
                >
                  <img className="post__img" src={post.src} alt="" loading="lazy" />
                  <span className="post__label">{post.label}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={1} variant="scale">
            <button
              type="button"
              data-cursor="view"
              onClick={() => openLightbox("Feed design", items, 0)}
              aria-label="Open feed viewer"
              style={{ border: 0, padding: 0, background: "none" }}
            >
              <PhoneFeed posts={feedDesignPosts} />
            </button>
          </Reveal>

          <Reveal delay={2}>
            <div className="feed-flank">
              {feedDesignPosts.slice(2).map((post, index) => (
                <button
                  key={post.label}
                  type="button"
                  className="post"
                  style={{ background: post.bg, color: post.ink }}
                  data-cursor="view"
                  onClick={() => openLightbox("Feed design", items, index + 2)}
                  aria-label={`View ${post.label}`}
                >
                  <img className="post__img" src={post.src} alt="" loading="lazy" />
                  <span className="post__label">{post.label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={3}>
          <p className="tagline" style={{ marginTop: 28 }}>
            {chapter.tagline}
          </p>
        </Reveal>
      </div>
    </Chapter>
  );
}
