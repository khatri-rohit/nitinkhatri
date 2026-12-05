import type { Metadata } from "next";
import { PageShell } from "@/components/chrome/PageShell";
import { WorkCatalogue } from "@/components/work/WorkCatalogue";

export const metadata: Metadata = {
  title: "Work — Nitin Khatri",
};

export default function WorkPage() {
  return (
    <PageShell page="work" contactZ={30} skipTo="#discs" skipLabel="Skip to the work">
      <WorkCatalogue />
    </PageShell>
  );
}
