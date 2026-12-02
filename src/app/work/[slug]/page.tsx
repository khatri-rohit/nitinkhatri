import type { Metadata } from "next";
import { WORK_CATEGORIES } from "@/content/site";

// Every category is prerendered. The gallery itself is in ../layout.tsx and shows all work for an
// unknown slug, as the original did. This page deliberately never reads `params`, so category
// navigation stays instant under Cache Components.
export function generateStaticParams() {
  return WORK_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = WORK_CATEGORIES.find((c) => c.slug === slug);
  return cat
    ? { title: `${cat.name} · Work · Nitin Khatri Portfolio`, description: cat.desc }
    : { title: "Work · Nitin Khatri Portfolio" };
}

export default function WorkCategoryPage() {
  return null;
}
