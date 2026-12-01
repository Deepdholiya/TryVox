"use client";
/* Interactive pieces of the home page: the pixel field behind the statement band, the code
   window tabs, the live call console clock and the FAQ. Everything is decorative except the tabs
   and the FAQ, and all motion stops under prefers-reduced-motion. */
import { useEffect, useRef, useState, type ReactNode } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A field of square pixels that flicker, with a few lit "nodes" that pulse. Draws only while on screen. */
export function PixelField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let vis = false;
    let w = 0;
    let h = 0;
    let cells: { x: number; y: number; a: number; t: number; s: number; hot: boolean }[] = [];
    const G = 18;
    const size = () => {
      const r = cv.getBoundingClientRect();
      const d = Math.min(devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      cv.width = w * d;
      cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      cells = [];
      for (let y = G / 2; y < h; y += G)
        for (let x = G / 2; x < w; x += G) {
          // denser towards the centre, sparse at the edges
          const dx = (x - w / 2) / (w / 2);
          const dy = (y - h / 2) / (h / 2);
          const fall = Math.max(0, 1 - Math.sqrt(dx * dx * 0.8 + dy * dy * 1.4));
          if (Math.random() > fall * 1.6) continue;
          cells.push({ x, y, a: Math.min(1, Math.random() * fall * 1.5), t: Math.random() * 6.28, s: 0.4 + Math.random() * 1.6, hot: Math.random() < 0.012 });
        }
      draw(0);
    };
    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const t = now / 1000;
      for (const c of cells) {
        const f = 0.35 + 0.65 * Math.max(0, Math.sin(t * c.s + c.t));
        const a = c.a * f;
        if (a < 0.03) continue;
        ctx.fillStyle = c.hot ? `rgba(255,170,110,${0.5 + f * 0.5})` : `rgba(236,238,255,${a * 0.7})`;
        const s = c.hot ? 9 : 3 + a * 4;
        ctx.fillRect(c.x - s / 2, c.y - s / 2, s, s);
      }
    };
    const loop = (now: number) => {
      draw(now);
      if (vis) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (vis && !reduced()) raf = requestAnimationFrame(loop);
    });
    size();
    io.observe(cv);
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

/** Cycles through words, one at a time, with a typed-in look. */
export function Cycle({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, [words.length]);
  return (
    <span className="x-cycle" aria-live="off">
      <span key={i}>{words[i]}</span>
    </span>
  );
}

/** Code window with tabs. */
export function CodeTabs({ tabs, foot }: { tabs: [string, string][]; foot?: ReactNode }) {
  const [i, setI] = useState(0);
  return (
    <div className="x-win">
      <div className="x-win-bar">
        <span className="x-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div className="x-tabs" role="tablist" aria-label="Code samples">
          {tabs.map(([t], n) => (
            <button key={t} role="tab" aria-selected={n === i} className={n === i ? "on" : undefined} onClick={() => setI(n)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <pre className="x-code" role="tabpanel" tabIndex={0}>
        <code>{tabs[i][1]}</code>
      </pre>
      {foot ? <div className="x-win-foot">{foot}</div> : null}
    </div>
  );
}

/** Running call timer for the console mock. */
export function CallClock({ start = 47 }: { start?: number }) {
  const [s, setS] = useState(start);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => setS((n) => n + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="x-mono">
      {String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}
    </span>
  );
}

/** Keycap that presses itself every few seconds (and on click), then shows a connected state. */
export function Keycap({ label, done }: { label: string; done: string }) {
  const [state, setState] = useState<"idle" | "down" | "done">("idle");
  const press = () => {
    setState("down");
    setTimeout(() => setState("done"), 220);
    setTimeout(() => setState("idle"), 2600);
  };
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(press, 5200);
    const first = setTimeout(press, 1600);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
  }, []);
  return (
    <div className={`x-key-wrap ${state}`}>
      <button type="button" className="x-key" onClick={press} aria-label={`${label} (demo)`}>
        <span>{label}</span>
      </button>
      <p className="x-key-st" aria-live="polite">
        <i />
        {state === "done" ? done : "Ready to connect"}
      </p>
    </div>
  );
}

/** FAQ accordion: one open at a time. */
export function XFaq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number>(0);
  return (
    <div className="x-faq">
      {items.map(([q, a], n) => (
        <div className={`x-qa${open === n ? " on" : ""}`} key={q}>
          <h3>
            <button type="button" aria-expanded={open === n} aria-controls={`xa${n}`} id={`xq${n}`} onClick={() => setOpen(open === n ? -1 : n)}>
              {q}
              <span className="x-plus" aria-hidden="true" />
            </button>
          </h3>
          <div className="x-ans" id={`xa${n}`} role="region" aria-labelledby={`xq${n}`}>
            <div>
              <p>{a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
