"use client";
/* Solution page section: the end-to-end call walkthrough.
   It advances on its own while visible and stays still for reduced motion. Styles: v44 in v15.css. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PwChat } from "./pdp-widgets";

function useVisibleTimer(ms: number, onTick: () => void, paused = false) {
  const ref = useRef<HTMLElement>(null);
  const tick = useRef(onTick);
  tick.current = onTick;
  useEffect(() => {
    const el = ref.current;
    if (!el || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting) t = setInterval(() => tick.current(), ms);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(t);
    };
  }, [ms, paused]);
  return ref;
}

/** One real call from start to finish: the transcript on the left, what TryVox did on the right, ticking in step. */
export function SolWalkthrough({ call, did, result }: { call: [string, string][]; did: ReactNode[]; result: ReactNode }) {
  const n = did.length + 3;
  const [s, setS] = useState(0);
  const ref = useVisibleTimer(1300, () => setS((x) => (x + 1) % n));
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setS(n - 1);
  }, [n]);
  const k = Math.min(s, did.length);
  return (
    <div className="sl-wt" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="sl-wt-call">
        <PwChat title="Live call" lines={call} />
      </div>
      <div className="sl-wt-did">
        <p className="sl-wt-l">What TryVox did</p>
        <ol>
          {did.map((x, j) => (
            <li className={j < k ? "ok" : j === k ? "now" : ""} key={j}>
              <span className="sl-wt-d" />
              <span>{x}</span>
            </li>
          ))}
        </ol>
        <div className={`sl-wt-out${k === did.length ? " on" : ""}`}>
          <span>Outcome</span>
          <p>{result}</p>
        </div>
      </div>
    </div>
  );
}
