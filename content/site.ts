export type Chapter = {
  slug: string;
  num: string;
  label: string;
  title: string;
  tagline?: string;
  glow: [number, number];
};

export const site = {
  name: "Alex Rivera",
  role: "Illustrator & Graphic Designer",
  location: "Lisbon, Portugal",
  focus: "Illustration, Branding, Feed Design",
  tools: "Illustrator, Photoshop, Procreate, Figma",
  email: "hello@yourname.com",
  intro:
    "I turn ideas into illustrations, brands and campaigns that people remember. From book covers to social feeds, I design with purpose.",
  introClosing: "Let's create something amazing!",
  mascot: {
    src: "/mascot/mascot.png",
    alt: "3D illustrated mascot of the designer: a boy in a black DREAM tee, camo cargo pants, watch and chunky sneakers",
  },
};

export const toc = [
  { num: "01", label: "Illustration", slug: "illustration" },
  { num: "02", label: "Designs", slug: "book-cover" },
  { num: "03", label: "Projects", slug: "other-projects" },
  { num: "04", label: "About", slug: "introduction" },
  { num: "05", label: "Contact", slug: "contact" },
];

export const chapters: Chapter[] = [
  { slug: "hero", num: "01", label: "Hero", title: "PORTFOLIO", glow: [25, 15] },
  { slug: "introduction", num: "02", label: "Introduction", title: "INTRODUCTION", glow: [78, 12] },
  { slug: "content", num: "03", label: "Content", title: "CONTENT", glow: [50, 10] },
  { slug: "illustration", num: "04", label: "Illustration", title: "ILLUSTRATION", tagline: "Bringing ideas to life through creative and expressive illustrations.", glow: [20, 25] },
  { slug: "typography", num: "05", label: "Typography", title: "TYPOGRAPHY", tagline: "Designs that speak with words.", glow: [80, 30] },
  { slug: "book-cover", num: "06", label: "Book Cover", title: "BOOK COVER", tagline: "Stories in a new cover.", glow: [30, 20] },
  { slug: "digital-imaging", num: "07", label: "Digital Imaging", title: "DIGITAL IMAGING", tagline: "Capturing moments, creating emotions.", glow: [70, 40] },
  { slug: "other-projects", num: "08", label: "Other Projects", title: "OTHER PROJECTS", tagline: "Exploring more creative avenues and ideas.", glow: [50, 60] },
  { slug: "product-book", num: "09", label: "Print Designs", title: "PRODUCT & BOOK DESIGN", tagline: "Designing with purpose, for a better tomorrow.", glow: [50, 15] },
  { slug: "jar-label", num: "10", label: "Jar Label", title: "JAR LABEL DESIGN", tagline: "Fresh · Healthy · Premium · Natural", glow: [25, 45] },
  { slug: "brand-profile", num: "11", label: "Brand Profile", title: "BRAND PROFILE BOOK DESIGN", tagline: "Building brands, one story at a time.", glow: [75, 35] },
  { slug: "feed-internship", num: "12", label: "Feed & Internship", title: "FEED DESIGN", tagline: "Learning. Growing. Contributing.", glow: [40, 25] },
  { slug: "feed-design", num: "13", label: "Feed Design", title: "FEED DESIGN", tagline: "Creative feeds, stronger presence.", glow: [65, 50] },
  { slug: "media-kit", num: "14", label: "Media Kit", title: "MEDIA KIT", tagline: "Brand media kit design", glow: [30, 35] },
  { slug: "promotional", num: "15", label: "Promotional", title: "PROMOTIONAL CONTENT DESIGN", tagline: "Campaign posters and social promos", glow: [55, 20] },
  { slug: "contact", num: "16", label: "Contact", title: "LET'S TALK", tagline: "Have a project in mind? Let's create something amazing!", glow: [50, 45] },
];

export const illustrationTiles = [
  { label: "Daydreamer", src: "/art/illustration-1.jpg", bg: "#f3c8c2", ink: "#5d3a35" },
  { label: "Soft Ghost", src: "/art/illustration-2.jpg", bg: "#bfe9e4", ink: "#2f5b57" },
  { label: "Orbit Cat", src: "/art/illustration-3.jpg", bg: "#a9d6f5", ink: "#23435c" },
  { label: "Night Walk", src: "/art/illustration-4.jpg", bg: "#4a2e63", ink: "#e9d8f4" },
  { label: "Quiet Kid", src: "/art/illustration-5.jpg", bg: "#efe6cf", ink: "#5b5238" },
  { label: "Lime Mood", src: "/art/illustration-6.jpg", bg: "#d8e8a3", ink: "#49542b" },
  { label: "Blue Hour", src: "/art/illustration-7.jpg", bg: "#bcd7e6", ink: "#2c4a5c" },
  { label: "Sunday", src: "/art/illustration-8.jpg", bg: "#e8d9c5", ink: "#5c4a37" },
];

export const typographyPosters = [
  { label: "Joker's Berg", src: "/art/type-1.jpg", style: "paper", ink: "#111111", bg: "#f6f1e6" },
  { label: "Smile", src: "/art/type-2.jpg", style: "paper", ink: "#111111", bg: "#f3ecdc" },
  { label: "Bee", src: "/art/type-3.jpg", style: "orange", ink: "#f3efd9", bg: "#d9541e" },
  { label: "Midnight Library", src: "/art/type-4.jpg", style: "night", ink: "#f3efd9", bg: "#101418" },
  { label: "123", src: "/art/type-5.jpg", style: "night", ink: "#f3efd9", bg: "#0b0d10" },
  { label: "M", src: "/art/type-6.jpg", style: "paper", ink: "#f3efd9", bg: "#101418" },
];

export const digitalImages = [
  { label: "Portrait, low key", src: "/art/digital-portrait.jpg", palette: ["#0d2733", "#1c4a58"] as const },
  { label: "Sea, last light", src: "/art/digital-beach.jpg", palette: ["#7c5a44", "#d9a56f"] as const },
  { label: "Old town", src: "/art/digital-city.jpg", palette: ["#24313a", "#6c7d84"] as const },
];

export const jarLabels = [
  { label: "Maple Crunch", logo: "/art/label-logo-1.png", bg: "#7c4a2a", ink: "#f6e6c8" },
  { label: "Citrus Mix", logo: "/art/label-logo-2.png", bg: "#d97a2b", ink: "#241407" },
  { label: "Red Berry", logo: "/art/label-logo-3.png", bg: "#a8402f", ink: "#f6e0c4" },
  { label: "Cocoa Roast", logo: "/art/label-logo-4.png", bg: "#5c3526", ink: "#eed9b7" },
  { label: "Honey Oat", logo: "/art/label-logo-5.png", bg: "#c9a24a", ink: "#2e2008" },
  { label: "Fig & Nut", logo: "/art/label-logo-6.png", bg: "#7b2f3a", ink: "#f4ddc9" },
  { label: "Green Trail", logo: "/art/label-logo-7.png", bg: "#5d6b3a", ink: "#eef0d6" },
  { label: "Tropic", logo: "/art/label-logo-8.png", bg: "#b4552f", ink: "#f9e7c9" },
];

export const brandPages = [
  { label: "Cover", src: "/art/brand-2.jpg", tone: "#efe4cd" },
  { label: "Story", src: "/art/brand-3.jpg", tone: "#f4ecd9" },
  { label: "Plates", src: "/art/brand-1.jpg", tone: "#ece0c6" },
  { label: "Type", src: "/art/brand-4.jpg", tone: "#f7f0de" },
];

export const feedPosts = [
  { label: "Morning still", src: "/art/feed-1.jpg", bg: "#2c6f8f", ink: "#f3efd9" },
  { label: "Arc study", src: "/art/feed-2.jpg", bg: "#d9a52f", ink: "#241a06" },
  { label: "Amber serum", src: "/art/feed-3.jpg", bg: "#c85a33", ink: "#f8e8cf" },
  { label: "Paper layers", src: "/art/feed-4.jpg", bg: "#1d3a4a", ink: "#cfe3ec" },
];

export const internshipPosters = [
  { label: "Studio desk", src: "/art/internship-1.jpg", bg: "#efe3c6", ink: "#3d2f18" },
  { label: "Sketching", src: "/art/internship-2.jpg", bg: "#f2d98f", ink: "#43330e" },
  { label: "On the move", src: "/art/internship-3.jpg", bg: "#dcb98a", ink: "#3a2a12" },
  { label: "Behind the lens", src: "/art/internship-4.jpg", bg: "#e9dcc0", ink: "#40321a" },
  { label: "The pitch", src: "/art/internship-5.jpg", bg: "#f0e2bd", ink: "#3d2f18" },
  { label: "Closing", src: "/art/internship-6.jpg", bg: "#e4c98d", ink: "#402f0f" },
];

export const feedDesignPosts = [
  { label: "Studio sale", src: "/art/feed-4.jpg", bg: "#f0e3c8", ink: "#6a2f24" },
  { label: "New grid", src: "/art/feed-2.jpg", bg: "#7b2f3a", ink: "#f4ddc9" },
  { label: "Process", src: "/art/feed-3.jpg", bg: "#efe6cf", ink: "#5b5238" },
  { label: "Calendar", src: "/art/feed-1.jpg", bg: "#c9a24a", ink: "#2e2008" },
];

export const mediaKit = [
  { label: "Headphones", src: "/art/media-headphones.jpg", alt: "Matte headphones product study on a dark backdrop", tone: "#101418", accent: "#2a3138" },
  { label: "Timepiece", src: "/art/media-watch.jpg", alt: "Monochrome watch product study on a dark backdrop", tone: "#0a2a33", accent: "#155b6b" },
  { label: "Sneaker", src: "/art/media-sneaker.jpg", alt: "Sneaker product study on a dark backdrop", tone: "#141414", accent: "#3a3a3a" },
];

export const promoPosters = [
  { label: "Drop 01", src: "/art/promo-drop.jpg", bg: "#2a0909", ink: "#f5e9dd" },
  { label: "Night run", src: "/art/promo-night-run.jpg", bg: "#3d0d0d", ink: "#f3d9c4" },
  { label: "Motion", src: "/art/promo-motion.jpg", bg: "#16090b", ink: "#f7e6d2" },
  { label: "Signal", src: "/art/promo-signal.jpg", bg: "#42100e", ink: "#f5ddc4" },
];
