"use client";

import { useEffect } from "react";
import { chapters } from "@/content/site";
import { useUI } from "@/lib/store";
import { scrollToId } from "@/lib/lenis";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import SignatureLine from "@/components/SignatureLine";
import Nav from "@/components/Nav";
import ChapterCounter from "@/components/ChapterCounter";
import Lightbox from "@/components/Lightbox";
import BentoOverview from "@/components/BentoOverview";

import Hero from "@/components/chapters/Hero";
import Introduction from "@/components/chapters/Introduction";
import Content from "@/components/chapters/Content";
import Illustration from "@/components/chapters/Illustration";
import Typography from "@/components/chapters/Typography";
import BookCover from "@/components/chapters/BookCover";
import DigitalImaging from "@/components/chapters/DigitalImaging";
import OtherProjects from "@/components/chapters/OtherProjects";
import ProductBookDesign from "@/components/chapters/ProductBookDesign";
import JarLabelDesign from "@/components/chapters/JarLabelDesign";
import BrandProfileBook from "@/components/chapters/BrandProfileBook";
import FeedInternship from "@/components/chapters/FeedInternship";
import FeedDesign from "@/components/chapters/FeedDesign";
import MediaKit from "@/components/chapters/MediaKit";
import PromotionalContent from "@/components/chapters/PromotionalContent";
import Contact from "@/components/chapters/Contact";

export default function Page() {
  const mode = useUI((state) => state.mode);
  const toggleMode = useUI((state) => state.toggleMode);
  const lightbox = useUI((state) => state.lightbox);
  const closeLightbox = useUI((state) => state.closeLightbox);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest("input, textarea, select")) return;

      if (event.key === "Escape") {
        closeLightbox();
        return;
      }
      if (lightbox) return;
      if (event.key === "g" || event.key === "G") {
        toggleMode();
        return;
      }
      if (useUI.getState().mode !== "story") return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const active = useUI.getState().active;
        const next = active + (event.key === "ArrowRight" ? 1 : -1);
        if (next >= 0 && next < chapters.length) {
          event.preventDefault();
          scrollToId(chapters[next].slug);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, closeLightbox, toggleMode]);

  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Cursor />
      {mode === "story" ? (
        <>
          <ScrollProgress />
          <SignatureLine />
          <Nav />
          <ChapterCounter />
          <main id="story" className="story">
            <Hero />
            <Introduction />
            <Content />
            <Illustration />
            <Typography />
            <BookCover />
            <DigitalImaging />
            <OtherProjects />
            <ProductBookDesign />
            <JarLabelDesign />
            <BrandProfileBook />
            <FeedInternship />
            <FeedDesign />
            <MediaKit />
            <PromotionalContent />
            <Contact />
          </main>
        </>
      ) : (
        <BentoOverview />
      )}
      <Lightbox />
    </>
  );
}
