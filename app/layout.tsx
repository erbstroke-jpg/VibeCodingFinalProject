// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ambient Noise — Mix sounds for focus & calm",
  description:
    "Mix rain, ocean, fireplace, white noise and more into your own ambient soundscape. Free, no signup.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
