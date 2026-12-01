"use client";
/* Interactive pieces of the home page: code window tabs, the console call timer and the FAQ.
   The timer stops under prefers-reduced-motion. */
import { useEffect, useState, type ReactNode } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
