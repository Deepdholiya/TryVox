"use client";
/* The live site's How it works, carried over: a pinned canvas where strands from numbers, SIP trunks and
   carriers grow into your agent as you scroll, with a segmented control to jump between the four steps.
   The band is darker here than on the live site. */
import { useRef, useState } from "react";
import { all, clamp, one, useDom } from "@/lib/dom";

/* ================================================================ how it works: strands canvas */
const HT: [string, string][] = [
  ["Number.", "Search, buy and configure numbers with KYC done online."],
  ["Connect.", "Bind the number to your Vapi, Retell, LiveKit or Bolna agent in the dashboard."],
  ["Stream.", "Live audio flows both ways while your agent talks."],
  ["Observe.", "Webhooks, recordings and call records for every call."],
];

export function HowItWorks() {
  const [step, setStep] = useState(0);
  const [swap, setSwap] = useState(false);
  const shown = useRef(0);
  const ref = useDom<HTMLElement>((how, c) => {
    const cv = one<HTMLCanvasElement>(how, "canvas");
    const cx = cv.getContext("2d")!;
    const ht = one(how, ".htrack"), hs = one(how, ".hstage");
    const railB = all(how, ".seg .grp button");
    let hp = 0, W = 0, H = 0, L = 0;
    const t0 = performance.now();
    const size = () => {
      const d = Math.min(2, devicePixelRatio || 1);
      W = hs.clientWidth;
      H = hs.clientHeight;
      /* strands start inside the page margin lines: margin + padding, as set in unify.css */
      const cs = getComputedStyle(hs);
      L = (parseFloat(cs.getPropertyValue("--edge")) || 0) + (parseFloat(cs.getPropertyValue("--inset")) || L);
      cv.width = Math.max(1, W * d);
      cv.height = Math.max(1, H * d);
      cx.setTransform(d, 0, 0, d, 0, 0);
    };
    size();
    c.on(window, "resize", size);
    const groups = [{ label: "Phone numbers", y: 0.34, n: 12 }, { label: "SIP trunks", y: 0.52, n: 10 }, { label: "Carriers", y: 0.7, n: 12 }];
    const bez = (p0: number, p1: number, p2: number, p3: number, t: number) => {
      const u = 1 - t;
      return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
    };
    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      cx.clearRect(0, 0, W, H);
      const col = "255,255,255";
      const mob = W < 700, nx = W * 0.62, ny = H * (mob ? 0.6 : 0.56);
      groups.forEach((g, gi) => {
        const active = gi === 0 || hp > 0.2;
        const reach = gi === 0 ? clamp(0.35 + hp * 2.2, 0, 1) : clamp((hp - 0.2) * 2.6, 0, 1);
        const sp = H * (mob ? 0.007 : 0.009);
        for (let k = 0; k < g.n; k++) {
          const sx = L + ((k * 37) % 11) * W * 0.004, sy = H * g.y + (k - g.n / 2) * sp + Math.sin(t * 0.6 + k) * 2;
          const c1x = W * 0.28, c1y = sy + (k - g.n / 2) * 3, c2x = nx - W * 0.18, c2y = ny + (k - g.n / 2) * 1.2, steps = 60, lim = Math.floor(steps * reach);
          cx.beginPath();
          cx.moveTo(sx, sy);
          for (let s = 1; s <= lim; s++) {
            const u = s / steps;
            cx.lineTo(bez(sx, c1x, c2x, nx, u), bez(sy, c1y, c2y, ny, u));
          }
          const lead = k === Math.floor(g.n / 2);
          cx.strokeStyle = `rgba(${col},${lead ? 0.95 : active ? 0.28 : 0.1})`;
          cx.lineWidth = lead ? 1.4 : 1;
          cx.stroke();
          cx.fillStyle = `rgba(${col},.7)`;
          cx.fillRect(sx - 1, sy - 1, 2, 2);
          if (hp > 0.48 && k % 3 === 0)
            for (let m = 0; m < 2; m++) {
              const u = (t * 0.18 + k * 0.07 + m * 0.5) % 1;
              cx.fillStyle = "rgba(124,255,138,.95)";
              cx.beginPath();
              cx.arc(bez(sx, c1x, c2x, nx, u), bez(sy, c1y, c2y, ny, u), 1.8, 0, 7);
              cx.fill();
            }
        }
        cx.fillStyle = `rgba(${col},${active ? 0.85 : 0.45})`;
        cx.font = "13px 'Instrument Sans', system-ui, sans-serif";
        cx.fillText(g.label, L, H * g.y - (sp * g.n) / 2 - 12);
      });
      const lbl = hp > 0.72 ? "Your agent, on every call" : hp > 0.48 ? "Your agent, live" : "Your agent";
      cx.font = "500 15px 'Instrument Sans', system-ui, sans-serif";
      const pw = cx.measureText(lbl).width + 24, ph = 32;
      const lx = mob ? clamp(nx - pw / 2, 12, W - pw - 12) : nx + 18, ly = mob ? ny + 20 : ny - ph / 2;
      if (hp > 0.72) {
        const x0 = mob ? nx + 14 : lx + pw + 14, r = clamp((hp - 0.72) * 4, 0, 1), ex = x0 + (W - x0 - 24) * r;
        if (ex > x0) {
          cx.strokeStyle = `rgba(${col},.5)`;
          cx.lineWidth = 1;
          cx.setLineDash([2, 5]);
          cx.beginPath();
          cx.moveTo(x0, ny);
          cx.lineTo(ex, ny);
          cx.stroke();
          cx.setLineDash([]);
          for (let i = 1; i < 5; i++) {
            const x = x0 + ((W - x0 - 24) * i) / 5;
            if (x < ex) {
              cx.fillStyle = `rgba(${col},.8)`;
              cx.fillRect(x - 1, ny - 5, 2, 10);
            }
          }
        }
      }
      cx.fillStyle = "#121016";
      cx.strokeStyle = "rgba(255,255,255,.9)";
      cx.lineWidth = 1.5;
      cx.beginPath();
      if (cx.roundRect) cx.roundRect(nx - 9, ny - 9, 18, 18, 4);
      else cx.rect(nx - 9, ny - 9, 18, 18);
      cx.fill();
      cx.stroke();
      cx.fillStyle = "#00B900";
      cx.fillRect(nx - 5, ny - 5, 10, 10);
      cx.beginPath();
      if (cx.roundRect) cx.roundRect(lx, ly, pw, ph, ph / 2);
      else cx.rect(lx, ly, pw, ph);
      cx.fillStyle = "rgba(24,8,58,.62)";
      cx.fill();
      cx.strokeStyle = "rgba(255,255,255,.22)";
      cx.lineWidth = 1;
      cx.stroke();
      cx.fillStyle = "#FFFFFF";
      cx.fillText(lbl, lx + 12, ly + 21);
    };
    const loop = c.loop(draw);
    c.watch([ht], (v) => (v && !c.reduce ? loop.start() : loop.stop()), { threshold: 0 });
    draw(performance.now());
    c.frame(() => {
      const r = ht.getBoundingClientRect();
      const stick = parseFloat(getComputedStyle(hs).top) || 0;
      hp = clamp((stick - r.top) / Math.max(1, ht.offsetHeight - hs.offsetHeight), 0, 1);
      const s = Math.min(3, Math.floor(hp * 4));
      railB.forEach((b, k) => {
        const v = clamp(hp * 4 - k, 0, 1);
        (b.querySelector(".pf") as HTMLElement).style.setProperty("--p", v.toFixed(3));
        b.classList.toggle("done", v >= 0.999 && k < 3);
      });
      how.style.setProperty("--hd", hp.toFixed(3));
      if (s !== shown.current) {
        shown.current = s;
        setSwap(true);
        c.after(c.reduce ? 0 : 260, () => {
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
        scrollTo({ top: ht.getBoundingClientRect().top + scrollY - stick + range * ((+b.dataset.go! + 0.55) / 4), behavior: c.reduce ? "auto" : "smooth" });
      }),
    );
  });

  return (
    <section className="how" aria-labelledby="how-h" ref={ref}>
      <div className="wrap how-intro rv">
        <p className="tag">
          <i />
          How it works
        </p>
        <h2 className="hd h2" id="how-h" style={{ marginTop: 20 }}>
          Turn any agent into a <em>phone line.</em>
        </h2>
        <p className="sub">Bring numbers, trunks and carriers together, connect your agent and watch every call it takes.</p>
      </div>
      <div className="htrack" id="htrack">
        <div className="hstage" id="hstage">
          <canvas aria-hidden="true" />
          <div className="vig" aria-hidden="true" />
          <div className={`htitle${swap ? " swap" : ""}`} aria-live="polite">
            <h3>{HT[step][0]}</h3>
            <p>{HT[step][1]}</p>
          </div>
          <div className="seg">
            <span className="cnt">
              <b>0{step + 1}</b> / 04
            </span>
            <div className="grp">
              {HT.map(([t], i) => (
                <button className={i === step ? "on" : undefined} data-go={i} key={t}>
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

