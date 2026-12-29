import { Geist_Mono, Mona_Sans } from "next/font/google";
import localFont from "next/font/local";

/** The width axis is what lets titles and tool names stretch. */
export const monaSans = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-mona-sans",
});

export const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  preload: false,
});

/**
 * The name as a logo: Mona Sans with a redrawn H and A. It only holds the
 * letters of "Haikal Adityo". Being a font, it stays real text that Tech Text can outline.
 */
export const logo = localFont({
  src: "./logo/haikal-logo.woff2",
  weight: "600",
  variable: "--font-haikal-logo",
});
