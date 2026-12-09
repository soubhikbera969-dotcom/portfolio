"use client";

import Chapter, { ChapterHead } from "@/components/Chapter";
import Reveal from "@/components/Reveal";
import { chapters } from "@/content/site";
import { useUI } from "@/lib/store";

const chapter = chapters[5];

const books = [
  { title: "Wild Bloom", src: "/art/book-wild-bloom.jpg", bg: "#123f38", ink: "#f3efd9" },
  { title: "Midnight Garden", src: "/art/book-midnight-garden.jpg", bg: "#101418", ink: "#f3efd9" },
  { title: "Coastlines", src: "/art/book-coastlines.jpg", bg: "#d9c19c", ink: "#2b1508" },
];

export default function BookCover() {
  const openLightbox = useUI((state) => state.openLightbox);
  const items = books.map((book) => ({
    label: book.title,
    src: book.src,
    bg: book.bg,
    ink: book.ink,
    kind: "book" as const,
  }));

  return (
    <Chapter chapter={chapter} index={5}>
      <div className="container-wide">
        <ChapterHead
          chapter={chapter}
          tagline={chapter.tagline}
          side={
            <p className="tagline" style={{ textAlign: "right" }}>
              Three covers, three worlds. Every spine is a small stage.
            </p>
          }
        />

        <Reveal>
          <div className="book-scene">
            {books.map((book, index) => (
              <button
                key={book.title}
                type="button"
                className={`book book--${["a", "b", "c"][index]}`}
                style={{ background: book.bg, color: book.ink }}
                data-cursor="view"
                onClick={() => openLightbox("Book covers", items, index)}
                aria-label={`Open ${book.title}`}
              >
                <img className="book__img" src={book.src} alt="" loading="lazy" />
                <span className="book__spine" aria-hidden="true" />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </Chapter>
  );
}
