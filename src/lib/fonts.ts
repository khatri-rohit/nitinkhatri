import { Archivo, Inter_Tight, JetBrains_Mono } from "next/font/google";

/**
 * The three families from the v2 type system (TYPE.md § 1), self-hosted by next/font.
 * Archivo names things: variable weight plus the width axis, because poster type is set at 62% width.
 * Inter Tight explains them (400/500/600). JetBrains Mono labels and counts them (500 only).
 */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontVariables = [archivo.variable, interTight.variable, jetbrainsMono.variable].join(" ");
