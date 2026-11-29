"use client";
/* Homepage motion, all in one place:
   [data-rv]     fades and rises in when it enters the viewport (children stagger through --i)
   .spot         a soft light follows the pointer across the card
   .cap3d        a keycap that tilts toward the pointer and presses on hover
   [data-count]  counts up to its number once, when first seen
   Reduced motion skips the tilt and count and shows everything at once. */
import { useEffect } from "react";

export function HomeFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".h3d");
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      const dec = (el.dataset.count!.split(".")[1] || "").length;
      if (reduce || !Number.isFinite(end)) return;
      const t0 = performance.now();
      const step = (t: number) => {
        const a = Math.min(1, (t - t0) / 1400);
        el.textContent = (end * (1 - Math.pow(1 - a, 4))).toFixed(dec);
        if (a < 1) requestAnimationFrame(step);
      };
      el.textContent = (0).toFixed(dec);
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
          io.unobserve(el);
        }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    root.querySelectorAll("[data-rv]").forEach((el) => io.observe(el));

    const move = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const spot = t?.closest<HTMLElement>(".spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      const cap = t?.closest<HTMLElement>(".cap3d");
      if (cap && !reduce && e.pointerType === "mouse") {
        const r = cap.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        cap.style.setProperty("--ry", `${x * 10}deg`);
        cap.style.setProperty("--rx", `${-y * 10}deg`);
      }
    };
    const out = (e: PointerEvent) => {
      const cap = (e.target as Element | null)?.closest<HTMLElement>(".cap3d");
      if (cap && !cap.contains(e.relatedTarget as Node)) {
        cap.style.setProperty("--rx", "0deg");
        cap.style.setProperty("--ry", "0deg");
      }
    };
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerout", out);
    return () => {
      io.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerout", out);
    };
  }, []);
  return null;
}
