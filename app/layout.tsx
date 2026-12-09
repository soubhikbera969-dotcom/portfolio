import type { Metadata } from "next";
import { Big_Shoulders, Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-big-shoulders",
  display: "swap",
});

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-barlow",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio | Illustrator & Graphic Designer",
  description:
    "Alex Rivera, illustrator and graphic designer. Book covers, brand profiles, feed design and campaigns that people remember.",
  openGraph: {
    title: "Portfolio | Illustrator & Graphic Designer",
    description:
      "Illustration, typography, book covers, brand profiles and campaigns. Designed with purpose.",
    type: "website",
  },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alex Rivera",
  jobTitle: "Illustrator & Graphic Designer",
  email: "mailto:hello@yourname.com",
  knowsAbout: ["Illustration", "Branding", "Feed Design", "Book Design"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${condensed.variable} ${body.variable}`}>
      <head>
        <noscript>
          <style>{`.preloader{display:none!important}.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <div className="grain" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
