# PORTFOLIO — Illustrator & Graphic Designer

A cinematic, deck-style portfolio site built from the 15-slide teal reference board. Every slide becomes a scroll chapter, with a bento overview of the whole board one key away.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm start
```

## What to replace

| What | Where |
| --- | --- |
| Name, role, email, copy | `content/site.ts` |
| JSON-LD person | `app/layout.tsx` |
| Mascot | `public/mascot/mascot.png` (or point `site.mascot.src` elsewhere) |
| Portrait, digital, jar, product photos | `public/art/` (`intro.jpg`, `digital-*`, `jar.jpg`, `product-*`) |
| Illustration, typography, book, brand, feed, internship, kit, promo art | `public/art/` + arrays in `content/site.ts` |
| Contact endpoint | `app/api/contact/route.ts` |
| Résumé PDF | social row in `components/chapters/Introduction.tsx` |

All artwork is AI-generated substitute work sized to the reference board, including the eight jar-label emblems keyed to transparency. To regenerate, edit the source sheets in `vibe_images/` and run `npm i --no-save sharp && node scripts/prepare-art.mjs && node scripts/prepare-logos.mjs`. See `DECISIONS.md` for every assumption.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis · Framer Motion · Zustand · `@lucasmarkes/hairline`

Built with the Hallmark design floor and an Unslop pass (tokenized colour/type, `transform`/`opacity` only, reduced-motion fallbacks, no decorative-tracked labels in body copy), and 21st.dev references for the mascot hero, bento grid and scroll choreography.

## Keyboard

- `G` — bento overview
- `←` / `→` — previous / next chapter
- `Esc` — close viewer, return from bento
