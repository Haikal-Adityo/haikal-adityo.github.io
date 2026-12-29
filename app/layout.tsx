import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { bootScript } from "@/lib/boot";
import { geistMono, logo, monaSans } from "./fonts";
import "./globals.css";

const title = `${profile.name} | Full-Stack Developer`;

/** The share image is app/opengraph-image.jpg. */
export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description: profile.lede,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description: profile.lede,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${monaSans.variable} ${geistMono.variable} ${logo.variable}`}
      // The script below adds attributes to this element before React starts.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
