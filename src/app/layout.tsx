import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Archana — Digital Marketer & Visual Creator",
  description:
    "Archana is a digital marketer and visual creator shaping thoughtful campaigns, compelling video, and bold visual identities.",
  keywords: [
    "Archana", "digital marketer", "video editor", "graphic designer", "videographer", "creative portfolio",
  ],
  openGraph: {
    title: "Archana — Digital Marketer & Visual Creator",
    description: "Creative minds. Digital impact. See what we can make together.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#111110",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
