"use client";
/* ---------- home: how it works. One pinned dark stage: a big centred word per step, and a line
   drawing behind it that morphs as you scroll (strands converge on your agent, the agent connects,
   audio streams as dots, then every call rises as a curve). A pill bar tracks the step. ---------- */
import { useRef, useState } from "react";
import { all, clamp, one, useDom } from "@/lib/dom";

const HT: [string, string][] = [
  ["Number.", "Search, buy and configure numbers with KYC done online."],
  ["Connect.", "Bind the number to your Vapi, Retell, LiveKit or Bolna agent in the dashboard."],
  ["Stream.", "Live audio flows both ways while your agent talks."],
  ["Observe.", "Webhooks, recordings and call records for every call."],
];
const N = HT.length;

/* smooth 0..1 ramp between a and b */
const ramp = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export function HowItWorks() {
  const [step, setStep] = useState(0);
  const [swap, setSwap] = useState(false);
  const shown = useRef(0);
  const ref = useDom<HTMLElement>((how, c) => {
    const cv = one<HTMLCanvasElement>(how, "canvas");
    const cx = cv.getContext("2d")!;
    const ht = one(how, ".htrack"),
      hs = one(how, ".hstage");
    const railB = all(how, ".seg .grp button");
    let hp = 0,
      W = 0,
      H = 0;
    const t0 = performance.now();
    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      W = hs.clientWidth;
      H = hs.clientHeight;
      cv.width = Math.max(1, W * d);
      cv.height = Math.max(1, H * d);
      cx.setTransform(d, 0, 0, d, 0, 0);
    };
    size();
    c.on(window, "resize", size);
    const groups = [
      { label: "Phone numbers", y: 0.4, n: 14 },
      { label: "SIP trunks", y: 0.6, n: 10 },
      { label: "Carriers", y: 0.8, n: 14 },
    ];
    const bez = (p0: number, p1: number, p2: number, p3: number, t: number) => {
      const u = 1 - t;
      return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
    };
    const font = (w: number, s: number) => `${w} ${s}px Switzer, ui-sans-serif, system-ui, sans-serif`;

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      cx.clearRect(0, 0, W, H);
      const mob = W < 700;
      /* the agent node slides from right to centre as the agent connects */
      const nx = W * (0.74 - 0.12 * ramp(hp, 0.2, 0.42)),
        ny = H * 0.64;
      const strands = 1 - 0.85 * ramp(hp, 0.5, 0.66) - 0.15 * ramp(hp, 0.7, 0.8); // strands fade as audio takes over
      const dots = ramp(hp, 0.48, 0.6) * (1 - ramp(hp, 0.8, 0.9)); // the stream
      const curve = ramp(hp, 0.76, 0.9); // the observe curve

      /* 1 · strands from each source converge on the agent */
      if (strands > 0.01)
        groups.forEach((g, gi) => {
          const reach = gi === 0 ? ramp(hp, -0.2, 0.18) : ramp(hp, 0.16 + gi * 0.04, 0.4 + gi * 0.03);
          const sp = H * (mob ? 0.006 : 0.0075);
          const steps = 70,
            lim = Math.floor(steps * reach);
          for (let k = 0; k < g.n; k++) {
            const sx = W * (mob ? 0.02 : 0.06) + ((k * 37) % 11) * W * 0.004,
              sy = H * g.y + (k - g.n / 2) * sp + Math.sin(t * 0.6 + k) * 1.5;
            const c1x = W * 0.32,
              c1y = sy + (k - g.n / 2) * 2,
              c2x = nx - W * 0.2,
              c2y = ny + (k - g.n / 2) * 0.8;
            cx.beginPath();
            cx.moveTo(sx, sy);
            for (let s = 1; s <= lim; s++) {
              const u = s / steps;
              cx.lineTo(bez(sx, c1x, c2x, nx, u), bez(sy, c1y, c2y, ny, u));
            }
            const lead = k === Math.floor(g.n / 2);
            cx.strokeStyle = `rgba(255,255,255,${(lead ? 0.9 : 0.16 + 0.1 * reach) * strands})`;
            cx.lineWidth = lead ? 1.3 : 0.8;
            cx.stroke();
            cx.fillStyle = `rgba(255,255,255,${0.75 * strands})`;
            cx.fillRect(sx - 1, sy - 1, 2, 2);
            /* a pulse runs along the lead strand once it is connected */
            if (lead && reach > 0.99) {
              const u = (t * 0.25 + gi * 0.33) % 1;
              cx.fillStyle = `rgba(205,176,255,${strands})`;
              cx.beginPath();
              cx.arc(bez(sx, c1x, c2x, nx, u), bez(sy, c1y, c2y, ny, u), 2, 0, 7);
              cx.fill();
            }
          }
          if (!mob) {
            cx.fillStyle = `rgba(255,255,255,${0.7 * strands})`;
            cx.font = font(400, 14);
            cx.fillText(g.label, W * 0.06, H * g.y - (sp * g.n) / 2 - 14);
          }
        });

      /* 2 · the call as rows of dots streaming both ways through the agent */
      if (dots > 0.01) {
        const rows = 6,
          x0 = W * 0.16,
          x1 = W * 0.84;
        for (let r = 0; r < rows; r++) {
          const y = ny - H * 0.1 + r * H * 0.04;
          const dir = r % 2 ? -1 : 1;
          for (let x = x0; x < x1; x += 9) {
            const ph = Math.sin((x / W) * 9 + t * 2.4 * dir + r) * 0.5 + 0.5;
            const edge = Math.min(1, (x - x0) / (W * 0.12), (x1 - x) / (W * 0.12));
            const a = dots * edge * (0.15 + 0.7 * ph * ph);
            if (a < 0.03) continue;
            cx.fillStyle = r < 3 ? `rgba(205,176,255,${a})` : `rgba(124,255,138,${a * 0.85})`;
            cx.fillRect(x, y + Math.sin(x * 0.02 + t + r) * 3, 2, 2);
          }
        }
        cx.font = font(400, 12);
        cx.fillStyle = `rgba(255,255,255,${0.55 * dots})`;
        const xr = x1 - 90;
        cx.fillText("Caller audio", xr, ny - H * 0.13);
        cx.fillText("Agent audio", xr, ny + H * 0.15);
      }

      /* 3 · every call observed: a rising curve with its events */
      if (curve > 0.01) {
        const bx = W * 0.12,
          ex = W * 0.86,
          by = H * 0.8,
          ty = H * 0.5;
        const drawn = ramp(hp, 0.78, 0.93);
        const kx = bx + (ex - bx) * 0.42;
        cx.strokeStyle = `rgba(255,255,255,${0.35 * curve})`;
        cx.lineWidth = 1;
        cx.beginPath();
        cx.moveTo(bx, by);
        cx.lineTo(ex, by);
        cx.stroke();
        const grad = cx.createLinearGradient(kx, by, ex, ty);
        grad.addColorStop(0, `rgba(205,176,255,${curve})`);
        grad.addColorStop(1, `rgba(124,255,138,${curve})`);
        cx.strokeStyle = grad;
        cx.lineWidth = 2;
        cx.shadowColor = "rgba(157,97,255,.7)";
        cx.shadowBlur = 12;
        cx.beginPath();
        cx.moveTo(kx, by);
        const lim = 80;
        let px = kx,
          py = by;
        for (let s = 1; s <= Math.floor(lim * drawn); s++) {
          const u = s / lim;
          px = kx + (ex - kx) * u;
          py = by - (by - ty) * Math.pow(u, 2.2);
          cx.lineTo(px, py);
        }
        cx.stroke();
        cx.shadowBlur = 0;
        cx.fillStyle = `rgba(255,255,255,${curve})`;
        cx.fillRect(px - 4, py - 4, 8, 8);
        cx.font = font(400, 13);
        cx.fillStyle = `rgba(255,255,255,${0.6 * curve})`;
        cx.fillText("Calls handled", bx + 8, by - 14);
        cx.fillRect(kx, by + 4, 1, 10);
        const lbl = "Number live";
        cx.fillText(lbl, kx - cx.measureText(lbl).width / 2, by + 32);
        if (drawn > 0.98) {
          const e = "Every call, on record";
          cx.fillStyle = `rgba(255,255,255,${0.85 * curve})`;
          cx.fillText(e, Math.min(ex - cx.measureText(e).width, px - cx.measureText(e).width / 2), py - 18);
        }
      }

      /* the agent node and its label, present until the curve takes over */
      const na = 1 - curve;
      if (na > 0.01) {
        cx.globalAlpha = na;
        cx.fillStyle = "#0B0A10";
        cx.strokeStyle = "rgba(255,255,255,.9)";
        cx.lineWidth = 1.5;
        cx.beginPath();
        cx.rect(nx - 8, ny - 8, 16, 16);
        cx.fill();
        cx.stroke();
        cx.fillStyle = hp > 0.3 ? "#3EDB5A" : "rgba(255,255,255,.85)";
        cx.fillRect(nx - 4, ny - 4, 8, 8);
        const lbl = hp > 0.48 ? "Your agent, live" : hp > 0.3 ? "Your agent, connected" : "Your agent";
        cx.font = font(500, mob ? 14 : 16);
        cx.fillStyle = "#FFFFFF";
        const lw = cx.measureText(lbl).width;
        const lx = mob ? clamp(nx - lw / 2, 12, W - lw - 12) : nx + 22,
          ly = mob ? ny + 34 : ny + 6;
        cx.fillText(lbl, lx, ly);
        cx.globalAlpha = 1;
      }
    };
    const loop = c.loop(draw);
    c.watch([ht], (v) => (v && !c.reduce ? loop.start() : loop.stop()), { threshold: 0 });
    draw(performance.now());
    c.frame(() => {
      const r = ht.getBoundingClientRect();
      const stick = parseFloat(getComputedStyle(hs).top) || 0;
      hp = clamp((stick - r.top) / Math.max(1, ht.offsetHeight - hs.offsetHeight), 0, 1);
      how.style.setProperty("--hd", hp.toFixed(3));
      const s = Math.min(N - 1, Math.floor(hp * N));
      railB.forEach((b, k) => {
        const v = clamp(hp * N - k, 0, 1);
        (b.querySelector(".pf") as HTMLElement).style.setProperty("--p", v.toFixed(3));
        b.classList.toggle("done", v >= 0.999 && k < N - 1);
      });
      if (s !== shown.current) {
        shown.current = s;
        setSwap(true);
        c.after(c.reduce ? 0 : 240, () => {
          setStep(s);
          setSwap(false);
        });
      }
      if (c.reduce) draw(performance.now());
    });
    railB.forEach((b) =>
      c.on(b, "click", () => {
        const range = ht.offsetHeight - hs.offsetHeight;
        const stick = parseFloat(getComputedStyle(hs).top) || 0;
        scrollTo({ top: ht.getBoundingClientRect().top + scrollY - stick + range * ((+b.dataset.go! + 0.55) / N), behavior: c.reduce ? "auto" : "smooth" });
      }),
    );
  });

  return (
    <section className="how hw2" aria-labelledby="how-h" ref={ref}>
      <div className="wrap how-intro">
        <p className="tag">
          <i />
          How it works
        </p>
        <h2 className="hd h2" id="how-h">
          Turn any agent into a <em>phone line.</em>
        </h2>
        <p className="sub">Bring numbers, trunks and carriers together, connect your agent and watch every call it takes.</p>
      </div>
      <div className="htrack">
        <div className="hstage">
          <canvas aria-hidden="true" />
          <div className={`htitle${swap ? " swap" : ""}`} aria-live="polite">
            <h3>{HT[step][0]}</h3>
            <p>{HT[step][1]}</p>
          </div>
          <div className="seg">
            <span className="cnt">
              <b>0{step + 1}</b> / 0{N}
            </span>
            <div className="grp">
              {HT.map(([t], i) => (
                <button type="button" className={i === step ? "on" : undefined} data-go={i} key={t}>
                  {t.replace(".", "")}
                  <i className="pf" />
                </button>
              ))}
            </div>
            <a href="https://docs.tryvox.io/">Read the docs ↗</a>
          </div>
        </div>
      </div>
      {/* every step stays in the HTML for crawlers and screen readers */}
      <ol className="sr-only">
        {HT.map(([t, p]) => (
          <li key={t}>
            {t} {p}
          </li>
        ))}
      </ol>
    </section>
  );
}
