"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HeaderFrame({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const syncScroll = () => {
      header.current?.toggleAttribute("data-scrolled", window.scrollY > 0);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, []);

  return (
    <header className="site-header" ref={header}>
      <div className="site-width header-content">{children}</div>
    </header>
  );
}
