"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Price and button that stay in reach on phones, except while a button or the form itself is on screen. */
export function RegisterBar({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setHidden(visible.size > 0);
    });
    document.querySelectorAll("[data-hides-bar]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`on-dark sticky bottom-0 z-30 flex items-center justify-between gap-4 bg-ink px-5 py-2.5 text-white lg:hidden ${hidden ? "invisible" : ""}`}>
      {children}
    </div>
  );
}
