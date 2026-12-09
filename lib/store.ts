import { create } from "zustand";

export type LightboxItem = {
  label: string;
  src?: string;
  bg?: string;
  ink?: string;
  kind?: "art" | "poster" | "book" | "page" | "kit";
};

type Lightbox = {
  title: string;
  items: LightboxItem[];
  index: number;
} | null;

type UI = {
  loaded: boolean;
  setLoaded: (value: boolean) => void;
  mode: "story" | "bento";
  setMode: (mode: "story" | "bento") => void;
  toggleMode: () => void;
  active: number;
  setActive: (active: number) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  lightbox: Lightbox;
  openLightbox: (title: string, items: LightboxItem[], index: number) => void;
  closeLightbox: () => void;
  stepLightbox: (direction: 1 | -1) => void;
};

export const useUI = create<UI>((set) => ({
  loaded: false,
  setLoaded: (loaded) => set({ loaded }),
  mode: "story",
  setMode: (mode) => set({ mode }),
  toggleMode: () => set((state) => ({ mode: state.mode === "story" ? "bento" : "story" })),
  active: 0,
  setActive: (active) => set({ active }),
  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  lightbox: null,
  openLightbox: (title, items, index) => set({ lightbox: { title, items, index } }),
  closeLightbox: () => set({ lightbox: null }),
  stepLightbox: (direction) =>
    set((state) => {
      if (!state.lightbox) return state;
      const count = state.lightbox.items.length;
      return {
        lightbox: {
          ...state.lightbox,
          index: (state.lightbox.index + direction + count) % count,
        },
      };
    }),
}));
