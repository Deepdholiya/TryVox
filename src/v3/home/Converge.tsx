"use client";
/* Connect / Observe / Improve: three bundles of fine lines flow from the left and converge on one point,
   with light running along a few of them. A segmented control at the bottom switches the labels and the
   title. It cycles on its own while on screen; with reduced motion the light stays still. */
import { useEffect, useRef, useState } from "react";

const W = 1200;
const H = 640;
const TX = 980;
const TY = 400;

const MODES = [
  { k: "Connect", t: "Connect.", p: "Bring your numbers, carriers and compliance together on one line.", in: ["Numbers", "Carriers", "Compliance"], out: "Your agent" },
  { k: "Observe", t: "Observe.", p: "See every ring, answer and hangup as it happens.", in: ["Call events", "Recordings", "Call reasons"], out: "Your server" },
  { k: "Improve", t: "Improve.", p: "Keep more calls answered as you scale.", in: ["Caller ID", "Number health", "Resting numbers"], out: "More answers" },
];

/* three groups of starting points; each group has three columns of dots */
const GROUPS = [
  { y: 150, cols: [[60, 13, 120], [150, 9, 90], [245, 6, 60]] },
  { y: 410, cols: [[40, 6, 40], [130, 4, 26]] },
  { y: 560, cols: [[70, 13, 110], [165, 9, 80], [260, 5, 50]] },
] as const;

type Line = { d: string; x: number; y: number; hot: boolean; g: number };
const LINES: Line[] = [];
GROUPS.forEach((g, gi) =>
  g.cols.forEach(([x, n, spread], ci) => {
    for (let k = 0; k < n; k++) {
      const y = g.y - spread / 2 + (spread * k) / Math.max(1, n - 1);
      const bend = 560 + ci * 40 + k * 4;
      LINES.push({ d: `M${x},${y} C${bend},${y} ${TX - 280},${TY + (y - TY) * 0.04} ${TX},${TY}`, x, y, hot: ci === 0 && (k === 3 || k === n - 4), g: gi });
    }
  }),
);

export function Converge() {
  const [m, setM] = useState(0);
  const [seen, setSeen] = useState(false);
  const [hold, setHold] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || hold || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setM((v) => (v + 1) % MODES.length), 6000);
    return () => clearTimeout(t);
  }, [m, seen, hold]);

  const mode = MODES[m];
  return (
    <div className={`cv${seen ? " play" : ""}`} ref={root}>
      <div className="cv-stage">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
          <g className="cv-lines">
            {LINES.map((l, n) => (
              <path key={n} d={l.d} />
            ))}
          </g>
          <g className="cv-hot">
            {LINES.filter((l) => l.hot).map((l, n) => (
              <path key={n} d={l.d} pathLength={1000} style={{ animationDelay: `${n * -0.9}s` }} />
            ))}
          </g>
          <g className="cv-dots">
            {LINES.map((l, n) => (
              <circle key={n} cx={l.x} cy={l.y} r={1.8} />
            ))}
          </g>
          <rect className="cv-node" x={TX - 7} y={TY - 7} width={14} height={14} rx={3} />
        </svg>
        <ul className="cv-in" aria-hidden="true">
          {mode.in.map((t, n) => (
            <li key={t} style={{ top: `${((GROUPS[n].y - (n === 1 ? 62 : 96)) / H) * 100}%` }}>
              {t}
            </li>
          ))}
        </ul>
        <p className="cv-out" style={{ left: `${((TX + 28) / W) * 100}%`, top: `${(TY / H) * 100}%` }} aria-hidden="true">
          {mode.out}
        </p>
        <div className="cv-copy" key={mode.k}>
          <h3 className="cv-t">{mode.t}</h3>
          <p className="cv-p">{mode.p}</p>
        </div>
      </div>
      <div className="cv-ctl">
        <div className="cv-seg" role="tablist" aria-label="What TryVox does">
          {MODES.map((x, n) => (
            <button
              key={x.k}
              type="button"
              role="tab"
              aria-selected={n === m}
              onClick={() => {
                setM(n);
                setHold(true);
              }}
            >
              {x.k}
            </button>
          ))}
        </div>
        <a className="cv-go" href="/products/sip-trunking/">
          <i aria-hidden="true" />
          Explore the platform ↗
        </a>
      </div>
    </div>
  );
}
