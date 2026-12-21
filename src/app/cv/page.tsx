import type { Metadata } from "next";
import { PageShell } from "@/components/chrome/PageShell";
import { Folio } from "@/components/cv/Folio";

export const metadata: Metadata = {
  title: "CV | Nitin Khatri",
  description: "Curriculum vitae, as plates and a PDF.",
  openGraph: {
    title: "CV | Nitin Khatri",
    description: "Curriculum vitae, as plates and a PDF.",
  },
  twitter: {
    title: "CV | Nitin Khatri",
    description: "Curriculum vitae, as plates and a PDF.",
  },
};

export default function CvPage() {
  return (
    <PageShell page="cv" contactZ={2} skipLabel="Skip to the CV">
      <Folio />
    </PageShell>
  );
}
