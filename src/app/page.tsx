import type { Metadata, Viewport } from "next";
import { PageShell } from "@/components/chrome/PageShell";
import { Archive } from "@/components/home/Archive";
import { Brands } from "@/components/home/Brands";
import { Disciplines } from "@/components/home/Disciplines";
import { Reel } from "@/components/home/Reel";
import { SelectedWork } from "@/components/home/SelectedWork";

export const metadata: Metadata = {
  title: "Nitin Khatri — Graphic & motion designer",
};

export const viewport: Viewport = {
  themeColor: "#0c0d0c",
};

export default function HomePage() {
  return (
    <PageShell page="home" contactZ={6}>
      <Reel />
      <Brands />
      <SelectedWork />
      <Disciplines />
      <Archive />
    </PageShell>
  );
}
