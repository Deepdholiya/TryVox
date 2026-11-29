"use client";
/* How it works: one call, played out. Steps sit at the bottom left with a progress line on the current one;
   a call panel on the right fills in as the call moves along (status word, system lines, the conversation,
   the follow-up, the logged outcome). It plays while on screen and loops; clicking a step jumps to it.
   With reduced motion it shows the finished call. */
import { useEffect, useRef, useState } from "react";

type Item = { s: number; kind: "sys" | "log" | "agent" | "caller" | "done"; t: string; d?: string };

const STEPS = [
  { name: "A caller dials your number", status: "ringing", tag: "inbound" },
  { name: "TryVox checks and routes it", status: "routing", tag: "caller ID ok" },
  { name: "Your agent answers", status: "talking", tag: "live audio" },
  { name: "The follow-up goes out", status: "following up", tag: "whatsapp" },
  { name: "Every call leaves a record", status: "logged", tag: "webhooks" },
];

const ITEMS: Item[] = [
  { s: 0, kind: "sys", t: "Incoming call", d: "+91 98•• ••418 → +91 80 4718 2290" },
  { s: 1, kind: "log", t: "Caller ID verified", d: "Business name: Kirana Box" },
  { s: 1, kind: "log", t: "Routed to your agent", d: "Bound to Vapi · support-agent" },
  { s: 2, kind: "agent", t: "Namaste! Calling from Kirana Box about your COD order #48213. Shall we deliver tomorrow evening?" },
  { s: 2, kind: "caller", t: "Haan, kal shaam ko bhej do." },
  { s: 3, kind: "log", t: "WhatsApp sent", d: "Order #48213 · tomorrow, 6–8 PM" },
  { s: 3, kind: "agent", t: "Done. I’ve sent the slot to your WhatsApp." },
  { s: 4, kind: "done", t: "Outcome logged", d: "Order confirmed in one call · recording saved · hangup: completed" },
];

const STEP_MS = 3600;

export function CallDemo() {
  const [cur, setCur] = useState(0);
  const [run, setRun] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const feed = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCur(STEPS.length - 1);
      return;
    }
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const last = cur === STEPS.length - 1;
    const t = window.setTimeout(() => setCur((c) => (c + 1) % STEPS.length), last ? STEP_MS + 1800 : STEP_MS);
    return () => clearTimeout(t);
  }, [cur, seen, run]);

  useEffect(() => {
    const f = feed.current;
    if (f) f.scrollTo({ top: f.scrollHeight, behavior: "smooth" });
  }, [cur]);

  const step = STEPS[cur];
  const typing = cur === 2 ? "Haan, kal shaam ko bhej do." : "";
  return (
    <div className={`cd2${seen ? " play" : ""}`}>
      <div className="cd2-l">
        <ol className="cd2-steps">
          {STEPS.map((x, n) => (
            <li key={x.name} className={n === cur ? "cur" : n < cur ? "past" : undefined}>
              <button
                type="button"
                onClick={() => {
                  setCur(n);
                  setRun((r) => r + 1);
                }}
              >
                <span className="cd2-n">0{n + 1}</span>
                {x.name}
              </button>
              {n === cur && <i className="cd2-bar" key={`${cur}-${run}`} style={{ animationDuration: `${STEP_MS}ms` }} />}
            </li>
          ))}
        </ol>
      </div>

      <div className="cd2-dev" aria-hidden="true" ref={root}>
        <div className="cd2-top">
          <p className="cd2-status" key={step.status}>
            {step.status}
          </p>
          <p className="cd2-tag">{step.tag}</p>
        </div>
        <div className="cd2-feed" ref={feed}>
          {ITEMS.filter((it) => it.s <= cur).map((it) => (
            <div key={it.t} className={`cd2-it ${it.kind}`}>
              {it.kind === "agent" || it.kind === "caller" ? (
                <p>{it.t}</p>
              ) : (
                <>
                  <p className="k">{it.t}</p>
                  {it.d && <p className="d">{it.d}</p>}
                </>
              )}
            </div>
          ))}
        </div>
        <div className="cd2-in">
          <span className={typing ? "on" : undefined}>{typing ? <span className="cd2-type">{typing}</span> : cur >= 3 ? "Call ended" : "Listening…"}</span>
          <b>
            <svg viewBox="0 0 16 16">
              <rect x="5.5" y="2" width="5" height="8" rx="2.5" />
              <path d="M3.5 8a4.5 4.5 0 0 0 9 0M8 12.5V14" />
            </svg>
          </b>
        </div>
        <div className="cd2-base">
          <span className="scr" />
          <span>TryVox</span>
          <span className="live">
            <i />
            Call
          </span>
          <span className="grille" />
          <span className="scr" />
        </div>
      </div>
    </div>
  );
}
