// app/layout.tsx
import type { Metadata } from "next";
import { Caveat, DM_Serif_Display, Quicksand } from "next/font/google";
import "./globals.css";

const hand = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-hand",
});

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
});

const body = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Ambient — A small place to gather your sounds",
  description:
    "Mix gentle ambient sounds — rain, ocean, fireplace and more — into your own quiet soundscape.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${hand.variable} ${display.variable} ${body.variable}`}>
      <body className="antialiased font-body">{children}</body>
    </html>
  );
}
