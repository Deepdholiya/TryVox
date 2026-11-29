"use client";
/* Site motion, all in one place (mounted once in the layout):
   [data-rv]     fades and rises in when it enters the viewport (children stagger through --i)
   .spot         a soft light follows the pointer across the card
   .cap3d        a keycap that tilts toward the pointer and presses on hover
   [data-count]  counts up to its number once, when first seen
   .lit          the pointer light; added here to panels and cards on every page
   Below-the-fold blocks on inner pages are tagged [data-rv] here, so nothing on screen at load flickers.
   Reduced motion skips the tilt and count and shows everything at once. */
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const AUTO_RV = ".sec-h,.pn,.cmp-w,.faq,.bento>li,.cta-g>*,.fit-l,.fit-r,.price>div,.steps>li,.flow4>li,.rows>li,.ph-stats,.badges,.grid2>*,.grid3>*,.grid4>*";
const AUTO_LIT = ".pn,.bx a,.fit-r a,.price>div,.rows>li,.cell";

export function SiteFx() {
  const path = usePathname();
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("main");
    if (!root) return;
    root.querySelectorAll<HTMLElement>(AUTO_LIT).forEach((el) => el.classList.add("lit"));
    const fold = innerHeight * 0.92;
    root.querySelectorAll<HTMLElement>(AUTO_RV).forEach((el) => {
      if (el.closest("[data-rv]") || el.getBoundingClientRect().top < fold) return;
      el.setAttribute("data-rv", "");
    });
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
      const spot = t?.closest<HTMLElement>(".spot,.lit");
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

    /* chapter counter: the numbered section labels on the page, shown as "03 / 06 · name" */
    const marks = [...root.querySelectorAll<HTMLElement>(".lbl, .hh-k")]
      .map((el) => {
        const n = el.querySelector(".lbl-n, .hh-n")?.textContent?.trim();
        const name = el.classList.contains("hh-k") ? el.textContent!.replace(/^\s*\d+\s*·\s*/, "") : el.querySelector(".lbl-d + span")?.textContent;
        return n && name ? { el, n, name: name.trim().toLowerCase() } : null;
      })
      .filter((m): m is { el: HTMLElement; n: string; name: string } => !!m);
    let chap: HTMLElement | null = null;
    let onChap = () => {};
    if (marks.length >= 3) {
      /* a floating bar of chapter keys, like a segmented control: click to jump, the current one is pressed */
      chap = document.createElement("nav");
      chap.className = "chap";
      chap.setAttribute("aria-label", "Sections on this page");
      const links = marks.map((m) => {
        const a = document.createElement("a");
        const sec = m.el.closest("section") || m.el;
        if (!sec.id) sec.id = "ch-" + m.n;
        a.href = "#" + sec.id;
        a.innerHTML = "<b>" + m.n + "</b>";
        a.append(m.name.length > 18 ? m.name.slice(0, 17) + "…" : m.name);
        a.addEventListener("click", (e) => {
          e.preventDefault();
          sec.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        });
        chap!.appendChild(a);
        return a;
      });
      document.body.appendChild(chap);
      let raf = 0;
      onChap = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          let cur = -1;
          marks.forEach((m, k) => m.el.getBoundingClientRect().top < innerHeight * 0.5 && (cur = k));
          const nearEnd = scrollY + innerHeight > document.documentElement.scrollHeight - 700;
          chap!.classList.toggle("on", cur >= 0 && scrollY > 300 && !nearEnd);
          links.forEach((a, k) => a.classList.toggle("cur", k === cur));
        });
      };
      addEventListener("scroll", onChap, { passive: true });
      onChap();
    }
    return () => {
      removeEventListener("scroll", onChap);
      chap?.remove();
      io.disconnect();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerout", out);
    };
  }, [path]);
  return null;
}
