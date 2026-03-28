import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import ScrollRefractionProvider from "@/components/ScrollRefractionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
  // Variable font: load full weight range
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AI Saathi | An Ascending Sanctuary for the Mind",
  description: "A clinically-grounded, adaptive environment for mental clarity and healing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${newsreader.variable}`}>
      <body className="min-h-full flex flex-col">
        {/* ── Global GPU-efficient noise overlay ────────────────────
            One fixed element with SVG filter instead of per-section
            pseudo-elements. Saves GPU cycles (single composited layer). */}
        <svg className="fixed w-0 h-0" aria-hidden="true">
          <defs>
            <filter id="grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="4"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </defs>
        </svg>
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-[9999] select-none"
          style={{
            filter: "url(#grain)",
            opacity: 0.032,
            mixBlendMode: "overlay",
          }}
        />

        {/* ── Scroll-linked glass refraction ── */}
        <ScrollRefractionProvider />

        {children}
      </body>
    </html>
  );
}
