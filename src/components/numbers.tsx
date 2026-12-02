"use client";
import { useEffect, useRef, useState } from "react";
import { APP } from "@/content/site";
import { prefersReduced } from "@/lib/dom";
import { BrandLogo } from "./BrandLogo";

/* ---------- home: Indian phone numbers (copy + tabs on the left, a numbers console over an India dot map on the right) ---------- */

/* Simplified outline of India (lon, lat). It only drives the dot pattern, so a rough shape is enough. */
const OUTLINE: [number, number][] = [
  [68.2, 23.7], [68.8, 22.3], [70.0, 20.9], [72.6, 21.1], [72.8, 19.0], [73.4, 16.0], [74.4, 14.0], [75.0, 12.5], [76.0, 10.0], [77.5, 8.1],
  [78.2, 8.9], [79.3, 10.3], [79.9, 12.0], [80.3, 13.5], [80.1, 15.5], [81.3, 16.4], [82.3, 17.0], [84.0, 18.3], [85.1, 19.5], [86.9, 20.8],
  [87.0, 21.6], [88.6, 21.6], [89.0, 22.0], [88.8, 24.3], [88.2, 25.2], [89.0, 26.0], [90.0, 25.4], [92.0, 25.1], [92.3, 24.2], [92.6, 22.0],
  [93.3, 23.9], [94.6, 24.6], [95.2, 26.0], [96.5, 27.3], [97.3, 28.2], [95.0, 28.8], [92.0, 27.8], [89.8, 26.7], [88.6, 26.6], [88.1, 27.9],
  [86.0, 27.6], [84.0, 27.4], [82.0, 28.0], [80.4, 28.8], [80.0, 30.2], [79.0, 31.0], [78.4, 32.5], [79.5, 33.5], [78.0, 35.5], [76.5, 35.8],
  [75.0, 34.6], [74.0, 34.5], [73.9, 33.0], [74.6, 32.0], [74.5, 31.0], [73.9, 30.0], [72.8, 28.9], [71.0, 27.9], [70.0, 26.5], [70.6, 25.7],
  [69.5, 24.5],
];
const W = 360;
const H = 400;
const px = (lon: number, lat: number): [number, number] => [((lon - 67.5) / 30.5) * W, ((36.5 - lat) / 29) * H];
const inside = (x: number, y: number, poly: [number, number][]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const POLY = OUTLINE.map(([lo, la]) => px(lo, la));
const STEP = 8.5;
const DOTS: [number, number][] = [];
for (let y = STEP / 2; y < H; y += STEP) for (let x = STEP / 2; x < W; x += STEP) if (inside(x, y, POLY)) DOTS.push([x, y]);

type City = { id: string; name: string; at: [number, number]; side?: "l" };
const CITIES: City[] = [
  { id: "del", name: "Delhi", at: px(77.2, 28.6) },
  { id: "mum", name: "Mumbai", at: px(72.9, 19.1), side: "l" },
  { id: "blr", name: "Bengaluru", at: px(77.6, 13.0) },
  { id: "kol", name: "Kolkata", at: px(88.4, 22.6), side: "l" },
  { id: "hyd", name: "Hyderabad", at: px(78.5, 17.4) },
];

type Tab = { id: string; label: string; search: string; body: [string, string]; rows: number[]; pins: string[] };
const TABS: Tab[] = [
  {
    id: "local",
    label: "Local",
    search: "Bengaluru · Local",
    body: ["A city number your callers recognise.", " Pick a local line in the city you call most, so outbound calls from your agent look familiar and get answered."],
    rows: [1, 2],
    pins: ["blr", "mum"],
  },
  {
    id: "national",
    label: "National",
    search: "All India · National",
    body: ["One number for the whole country.", " Run campaigns and support lines across every state from a single national number, routed to the same agent."],
    rows: [3],
    pins: ["del", "mum", "blr", "kol", "hyd"],
  },
  {
    id: "tollfree",
    label: "Toll-free",
    search: "1800 · Toll-free",
    body: ["Free to call, from anywhere in India.", " Give customers an 1800 line for support and bookings, and let your agent pick up on the first ring."],
    rows: [0],
    pins: ["del", "mum", "blr", "kol", "hyd"],
  },
];

const ROWS: { n: string; t: string; s: "live" | "kyc" }[] = [
  { n: "1800 XXX 4410", t: "Toll-free · Inbound", s: "live" },
  { n: "+91 80 XXXX 2290", t: "Local · Bengaluru", s: "live" },
  { n: "+91 22 XXXX 7781", t: "Local · Mumbai", s: "live" },
  { n: "+91 XXXXX X8120", t: "National · All India", s: "kyc" },
];

const ROUTES = ["vapi", "retell", "livekit"];

export function PhoneNumbers() {
  const [k, setK] = useState(0);
  const hold = useRef(false);
  const box = useRef<HTMLElement>(null);
  const tab = TABS[k];

  useEffect(() => {
    if (prefersReduced()) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    const id = setInterval(() => {
      if (seen && !hold.current) setK((v) => (v + 1) % TABS.length);
    }, 5200);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, []);

  return (
    <section
      className="pn wrap"
      id="numbers"
      aria-labelledby="pn-h"
      ref={box}
      onMouseEnter={() => (hold.current = true)}
      onMouseLeave={() => (hold.current = false)}
      onFocus={() => (hold.current = true)}
    >
      <div className="pn-copy">
        <p className="tag">
          <i />
          Phone numbers
        </p>
        <h2 className="hd h2" id="pn-h">
          Indian numbers for <em>your voice agent.</em>
        </h2>
        <p className="sub">
          Search, buy and assign local, national and toll-free numbers from the dashboard or the API. Business KYC runs online, and each number goes live the moment it clears.
        </p>
        <div className="cta">
          <a className="kbtn" href={APP}>Get a number</a>
          <a className="obtn" href="/products/phone-numbers/">How numbers work</a>
        </div>

        <div className="pn-tabs">
          <div className="pn-tl" role="tablist" aria-label="Number types">
            {TABS.map((t, i) => (
              <button
                type="button"
                role="tab"
                id={`pn-t-${t.id}`}
                aria-selected={i === k}
                aria-controls="pn-panel"
                className={i === k ? "on" : undefined}
                onClick={() => setK(i)}
                key={t.id}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="pn-tp" id="pn-panel" role="tabpanel" aria-labelledby={`pn-t-${tab.id}`} key={tab.id}>
            <b>{tab.body[0]}</b>
            {tab.body[1]}
          </p>
        </div>
      </div>

      <div className="pn-vis" aria-hidden="true">
        <div className="pn-card">
          <span className="pn-cap">Self-serve · Online KYC · Instant routing</span>
          <svg className="pn-map" viewBox={`0 0 ${W} ${H}`}>
            {DOTS.map(([x, y]) => (
              <circle cx={x} cy={y} r="1.6" key={`${x}-${y}`} />
            ))}
            {CITIES.map((c) => {
              const on = tab.pins.includes(c.id);
              const [x, y] = c.at;
              return (
                <g className={`pin${on ? " on" : ""}`} key={c.id}>
                  <circle className="ring" cx={x} cy={y} r="9" />
                  <circle className="dot" cx={x} cy={y} r="4" />
                  <text x={c.side === "l" ? x - 10 : x + 10} y={y + 3.5} textAnchor={c.side === "l" ? "end" : "start"}>
                    {c.name.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="pn-ui">
            <div className="pn-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" />
              </svg>
              <span key={tab.id}>{tab.search}</span>
              <b>Buy</b>
            </div>
            <div className="pn-list">
              <div className="pn-lh">
                <span>Your numbers</span>
                <span className="add">+ Add number</span>
              </div>
              {ROWS.map((r, i) => (
                <div className={`pn-row${tab.rows.includes(i) ? " on" : ""}`} key={r.n}>
                  <span className="cc">IN</span>
                  <span className="nm">
                    <b>{r.n}</b>
                    <small>{r.t}</small>
                  </span>
                  <span className={`st ${r.s}`}>{r.s === "live" ? "Live" : "In review"}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pn-foot">
            <span>
              <small>Route each number to</small>
              Your agent, a SIP trunk or VoxML
            </span>
            <span className="pn-logos">
              {ROUTES.map((id) => (
                <span key={id}>
                  <BrandLogo id={id} size={16} />
                </span>
              ))}
              <span className="more">&amp; more</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
