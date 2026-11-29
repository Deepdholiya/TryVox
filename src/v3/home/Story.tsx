"use client";
/* "How a call reaches your agent": a scroll story. Chapters scroll on the left; a sticky device on the right
   shows what TryVox is doing at that moment and switches as each chapter reaches the middle of the screen.
   Without JS every chapter shows its own panel inline (the stage is hidden), so nothing is lost. */
import { useEffect, useRef, useState, type ReactNode } from "react";

export type Chapter = { k: string; t: string; p: string; ui: ReactNode };

export function Story({ chapters }: { chapters: Chapter[] }) {
  const [cur, setCur] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    el.classList.add("on");
    const items = [...el.querySelectorAll<HTMLElement>(".st-ch")];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCur(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <div className="st" ref={root}>
      <ol className="st-l">
        {chapters.map((c, i) => (
          <li key={c.k} className={`st-ch${i === cur ? " cur" : ""}`} data-i={i}>
            <p className="st-n">
              <span>{String(i + 1).padStart(2, "0")}</span> · {c.k}
            </p>
            <h3 className="st-t">{c.t}</h3>
            <p className="st-p">{c.p}</p>
            <div className="st-inline">{c.ui}</div>
          </li>
        ))}
      </ol>
      <div className="st-r" aria-hidden="true">
        <div className="st-dev">
          <div className="st-bar">
            <span>tryvox / live</span>
            <span className="st-prog">
              {chapters.map((c, i) => (
                <i key={c.k} className={i <= cur ? "on" : undefined} />
              ))}
            </span>
          </div>
          <div className="st-stage">
            {chapters.map((c, i) => (
              <div key={c.k} className={`st-scene${i === cur ? " cur" : ""}`}>
                {c.ui}
              </div>
            ))}
          </div>
          <div className="st-foot">
            <span>
              {String(cur + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
            </span>
            <span>{chapters[cur].k}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
