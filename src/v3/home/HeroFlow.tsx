"use client";
/* Hero visual: one call, drawn flat. A caller on the left, TryVox in the middle, the agent on the right.
   A status pill above the middle card steps through what TryVox does, and the cards light up as the call
   moves along. It loops while on screen; with reduced motion it rests on the connected state. */
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

const STEPS = [
  { pill: "Incoming call", note: "INVITE from the carrier" },
  { pill: "Verifying caller ID", note: "Business name: Kirana Box" },
  { pill: "Routing to your agent", note: "Bound to Vapi · support-agent" },
  { pill: "Connected", note: "Audio streaming both ways" },
];

export function HeroFlow() {
  const [s, setS] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setS(3);
      return;
    }
    let t = 0;
    let on = false;
    const tick = () => {
      setS((v) => (v + 1) % (STEPS.length + 1));
      t = window.setTimeout(tick, 1700);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) {
        on = true;
        t = window.setTimeout(tick, 1200);
      } else if (!e.isIntersecting && on) {
        on = false;
        clearTimeout(t);
      }
    });
    if (root.current) io.observe(root.current);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  const step = Math.min(s, STEPS.length - 1);
  const live = s >= 3;
  return (
    <div className={`hf s${s}`} ref={root} aria-hidden="true">
      <div className="hf-arc" />
      <p className={`hf-pill${live ? " ok" : ""}`} key={step}>
        <i />
        {STEPS[step].pill}
      </p>

      <div className="hf-row">
        <div className="hf-c hf-caller">
          <p className="hf-h">
            <span className="hf-d" /> Caller
          </p>
          <p className="hf-big">+91 98•• ••418</p>
          <p className="hf-m">{s === 0 ? "Dialling…" : live ? "On the call · 00:04" : "Ringing…"}</p>
        </div>

        <span className={`hf-wire${s >= 1 ? " on" : ""}`}>
          <b />
        </span>

        <div className={`hf-c hf-mid${s >= 1 ? " on" : ""}`}>
          <p className="hf-h">
            <span className="hf-d" /> TryVox
            <span className="hf-tag">+91 80 4718 2290</span>
          </p>
          <ul className="hf-steps">
            {["Call received", "Caller ID verified", "Routed to agent", "Audio streaming"].map((t, n) => (
              <li key={t} className={s > n ? "done" : s === n ? "now" : undefined}>
                <i />
                {t}
              </li>
            ))}
          </ul>
          <p className="hf-m">{STEPS[step].note}</p>
        </div>

        <span className={`hf-wire${s >= 3 ? " on" : ""}`}>
          <b />
        </span>

        <div className={`hf-c hf-agent${live ? " on" : ""}`}>
          <p className="hf-h">
            <span className="hf-d" /> Your agent
          </p>
          <p className="hf-logo">
            <BrandLogo id="vapi" size={18} />
          </p>
          <div className="hf-wave">
            {Array.from({ length: 18 }, (_, j) => (
              <b key={j} style={{ ["--j" as string]: j }} />
            ))}
          </div>
          <p className="hf-m">{live ? "“Namaste! How can I help?”" : "Waiting for audio"}</p>
        </div>
      </div>
    </div>
  );
}
