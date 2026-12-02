import { Archivo, Inter_Tight, JetBrains_Mono } from "next/font/google";

// Same families and weights the artifact loaded from Google Fonts, now self-hosted.
// The headline token used to list "Cabinet Grotesk" first, but it was never loaded,
// so Archivo is what actually rendered.
export const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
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
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontVariables = [archivo.variable, interTight.variable, jetbrainsMono.variable].join(" ");
