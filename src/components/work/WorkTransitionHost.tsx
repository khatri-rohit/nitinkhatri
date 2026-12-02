"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { WorkTransition } from "./WorkTransition";

const isWorkPath = (path: string) => path === "/work" || path.startsWith("/work/");

/**
 * Lives in the root layout so the overlay survives the route change it triggers.
 * Intercepts plain left-clicks on links into /work from any other page; the capture-phase
 * preventDefault stops next/link's own navigation, and the overlay navigates when it lifts.
 */
export function WorkTransitionHost() {
  const pathname = usePathname();
  const router = useRouter();
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    if (isWorkPath(pathname)) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== window.location.origin || !isWorkPath(url.pathname)) return;
      if (prefersReducedMotion()) return;
      e.preventDefault();
      setTarget(url.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  if (!target) return null;
  return <WorkTransition onArrive={() => router.push(target)} onDone={() => setTarget(null)} />;
}
