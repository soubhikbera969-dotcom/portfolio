import type { CSSProperties } from "react";

type Post = { label: string; bg: string; ink: string; src?: string };

export default function PhoneFeed({ posts, tilt = false }: { posts: Post[]; tilt?: boolean }) {
  const loop = [...posts, ...posts];
  return (
    <div className={`phone ${tilt ? "phone--tilt" : "phone--front"}`}>
      <span className="phone__notch" aria-hidden="true" />
      <div className="phone__screen">
        <div className="phone__feed">
          {loop.map((post, index) => (
            <div
              key={`${post.label}-${index}`}
              style={
                {
                  aspectRatio: "1",
                  borderRadius: 6,
                  position: "relative",
                  overflow: "hidden",
                  display: "grid",
                  placeItems: "end center",
                  background: post.bg,
                  color: post.ink,
                  fontFamily: "var(--face-condensed)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                } as CSSProperties
              }
            >
              {post.src ? (
                <img className="phone__img" src={post.src} alt="" loading="lazy" />
              ) : null}
              <span className="phone__label">{post.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
