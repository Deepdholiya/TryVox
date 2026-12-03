"use client";
/* Solution page sections: use-case tabs and the end-to-end call walkthrough.
   Both advance on their own while visible and stay still for reduced motion. Styles: v44 in v15.css. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PwChat } from "./pdp-widgets";

type Use = { tag: string; heading: ReactNode; body: string; lines: [string, string][] };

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

/** Use cases as tabs on a dark band: the list on the left, the live call for the chosen one on the right. */
export function SolUseTabs({ name, uses }: { name: string; uses: Use[] }) {
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useVisibleTimer(9000, () => setI((x) => (x + 1) % uses.length), held);
  const u = uses[i];
  return (
    <section className="sl-uc" aria-labelledby="sl-uc-h" ref={ref as React.RefObject<HTMLElement>}>
      <div className="wrap">
        <div className="sl-uc-hd">
          <p className="tag">
            <i />
            Use cases
          </p>
          <h2 className="hd h2" id="sl-uc-h">
            Where your agent <em>does the work.</em>
          </h2>
        </div>
        <div className="sl-uc-g">
          <div className="sl-tabs" role="tablist" aria-label={`${name} use cases`}>
            {uses.map((x, k) => (
              <button
                type="button"
                role="tab"
                aria-selected={k === i}
                className={`sl-tab${k === i ? " on" : ""}${held ? " held" : ""}`}
                onClick={() => {
                  setI(k);
                  setHeld(true);
                }}
                key={x.tag}
              >
                <span className="sl-tab-n">0{k + 1}</span>
                <span className="sl-tab-c">
                  <b>{x.tag}</b>
                  <span className="sl-tab-h">{x.heading}</span>
                  <span className="sl-tab-b">{x.body}</span>
                </span>
                <i className="sl-tab-bar" />
              </button>
            ))}
          </div>
          <div className="sl-uc-v" role="tabpanel" aria-label={u.tag}>
            <PwChat title={u.tag} lines={u.lines} key={u.tag} />
          </div>
        </div>
      </div>
    </section>
  );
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
