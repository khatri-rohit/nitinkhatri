import type { Metadata } from "next";
import { Career } from "@/components/about/Career";
import { Profile } from "@/components/about/Profile";
import { Toolkit } from "@/components/about/Toolkit";
import { PageShell } from "@/components/chrome/PageShell";

export const metadata: Metadata = {
  title: "About — Nitin Khatri",
};

export default function AboutPage() {
  return (
    <PageShell page="about" contactZ={5}>
      <Profile />
      <Career />
      <Toolkit z={4} />
    </PageShell>
  );
}
