"use client";
/* Holds "How it works" in place while the dark features section slides over it, as on the home page.
   The steps stick once their bottom edge reaches the bottom of the screen, so they are never cut off. */
import { useEffect, useRef, type ReactNode } from "react";

export function PdpStack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.firstElementChild as HTMLElement | null;
    if (!el) return;
    const fit = () => el.style.setProperty("--st-top", `${Math.min(0, window.innerHeight - el.offsetHeight)}px`);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);
  return (
    <div className="pdp-stack" ref={ref}>
      {children}
    </div>
  );
}
