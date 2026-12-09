"use client";

import { useUI } from "@/lib/store";

export default function ChapterCounter() {
  const mode = useUI((state) => state.mode);
  const active = useUI((state) => state.active);

  if (mode === "bento") return null;

  return (
    <div className="chapter-counter" aria-live="polite">
      {String(active + 1).padStart(2, "0")} <span>/ 16</span>
    </div>
  );
}
