import { Gallery } from "@/components/work/Gallery";

/**
 * The gallery lives in the layout, not the pages, so it stays mounted while the visitor
 * switches categories (/work ↔ /work/[slug]): the portrait keeps running and only the
 * category list re-renders, matching the original single-page behaviour.
 * The pages only contribute metadata and slug validation.
 */
export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Gallery />
      {children}
    </>
  );
}
