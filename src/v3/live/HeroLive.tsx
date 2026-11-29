"use client";
/* The live site's home hero, carried over as it is: the purple sky with a dotted globe and typed telemetry,
   the headline with its side copy, and the call rig (a glass screen and a call pad you can press). */
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { APP } from "@/content/site";
import { all, mmss, prefersReduced, useDom } from "@/lib/dom";
import { ThreeField } from "./ThreeField";

const THF = ["call_8f2a19 · ringing", "201 · status: queued", "+91 80 4718 2290", "KYC · verified", "X-TryVox-Route: ai-agent", "consent · recorded", "answer_url · VoxML", "whatsapp · read"];

export function HeroFx({ variant = "globe" }: { variant?: "globe" | "wave" }) {
  const ref = useDom<HTMLDivElement>((el, c) => {
    all(el, "span").forEach((sp, idx) => {
      const t = sp.dataset.t || "";
      if (c.reduce) {
        sp.textContent = t;
        return;
      }
      let i = 0;
      let dir = 1;
      const step = () => {
        i += dir;
        sp.textContent = t.slice(0, i);
        if (i >= t.length) {
          dir = -1;
          c.after(2600 + Math.random() * 2000, step);
          return;
        }
        if (i <= 0) {
          dir = 1;
          c.after(600 + Math.random() * 1500, step);
          return;
        }
        c.after(dir > 0 ? 55 : 25, step);
      };
      c.after(idx * 450, step);
    });
  });
  return (
    <>
      <ThreeField variant={variant} />
      <div className="th-f" aria-hidden="true" ref={ref}>
        {THF.map((t, i) => (
          <span className="mono" style={{ "--i": i } as CSSProperties} data-t={t} key={t} />
        ))}
      </div>
    </>
  );
}

/* ================================================================ hero call rig */
const SCRIPT: [string, string][] = [
  ["a", "Hi, this is Riya calling from Acme Finance. Is this a good time?"],
  ["c", "Yes, go ahead."],
  ["a", "Your EMI of ₹4,250 is due on Friday. Shall I send a payment link on WhatsApp?"],
  ["c", "Yes please."],
  ["ev ok", "Call completed · 6 events sent to your webhook"],
];

let audio: AudioContext | null = null;
function tone(fs: number[], dur: number, vol: number) {
  try {
    audio = audio || new (window.AudioContext || (window as any).webkitAudioContext)();
    const g = audio.createGain();
    g.connect(audio.destination);
    const n = audio.currentTime;
    g.gain.setValueAtTime(0, n);
    g.gain.linearRampToValueAtTime(vol, n + 0.03);
    g.gain.setValueAtTime(vol, n + dur - 0.05);
    g.gain.linearRampToValueAtTime(0, n + dur);
    fs.forEach((f) => {
      const o = audio!.createOscillator();
      o.frequency.value = f;
      o.connect(g);
      o.start(n);
      o.stop(n + dur + 0.02);
    });
  } catch {}
}

export function HeroRig() {
  const [status, setStatus] = useState("ready");
  const [secs, setSecs] = useState(0);
  const [live, setLive] = useState(false);
  const [led, setLed] = useState<[boolean, boolean]>([true, false]);
  const [feed, setFeed] = useState<{ id: number; k: string; t: string }[]>([
    { id: -2, k: "ev", t: "Number provisioned · SIP trunk attached" },
    { id: -1, k: "ev ok", t: "Agent connected · waiting for a call" },
  ]);
  const [down, setDown] = useState(false);
  const [done, setDone] = useState(false);
  const [emailHint, setEmailHint] = useState("you@company.com");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const clock = useRef<ReturnType<typeof setInterval>>(undefined);
  const typer = useRef<ReturnType<typeof setInterval>>(undefined);
  const uid = useRef(0);
  const rig = useRef<HTMLDivElement>(null);

  const later = (f: () => void, ms: number) => timers.current.push(setTimeout(f, ms));
  const add = (k: string, t: string) => setFeed((f) => [...f, { id: uid.current++, k, t }].slice(-6));
  const type = (word: string) => {
    clearInterval(typer.current);
    if (prefersReduced()) return setStatus(word);
    let i = 0;
    setStatus("");
    typer.current = setInterval(() => {
      setStatus(word.slice(0, ++i));
      if (i >= word.length) clearInterval(typer.current);
    }, 45);
  };
  const stopAll = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    clearInterval(clock.current);
  };
  const end = (finished: boolean) => {
    stopAll();
    setLive(false);
    type(finished ? "call ended" : "ready");
  };
  const start = () => {
    stopAll();
    setFeed([]);
    setLive(true);
    setLed([false, false]);
    setSecs(0);
    type("dialing");
    tone([350, 440], 0.25, 0.03);
    later(() => {
      setLed([true, false]);
      add("ev", "Outbound from +91 80 4718 2290");
    }, 400);
    later(() => {
      type("ringing");
      add("ev", "Routed · carrier primary · in-south");
      tone([440, 480], 1, 0.025);
    }, 1000);
    later(() => {
      setLed([true, true]);
      type("connected");
      add("ev ok", "Answered · audio streaming to your agent");
      clock.current = setInterval(() => setSecs((s) => s + 1), 1000);
      SCRIPT.forEach(([k, t], i) => later(() => add(k, t), 900 + i * 1700));
      later(() => end(true), 900 + SCRIPT.length * 1700);
    }, 2600);
  };
  useEffect(() => () => {
    stopAll();
    clearInterval(typer.current);
  }, []);

  useEffect(() => {
    const el = rig.current;
    if (!el || prefersReduced() || !matchMedia("(hover:hover)").matches) return;
    el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)";
    const mv = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1600px) rotateY(${x * 2.4}deg) rotateX(${-y * 2.4}deg)`;
    };
    const lv = () => (el.style.transform = "");
    el.addEventListener("mousemove", mv);
    el.addEventListener("mouseleave", lv);
    return () => {
      el.removeEventListener("mousemove", mv);
      el.removeEventListener("mouseleave", lv);
    };
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const em = e.currentTarget.elements.namedItem("email") as HTMLInputElement;
    if (!em.value || !em.checkValidity()) {
      em.value = "";
      setEmailHint("Enter a valid work email");
      em.focus();
      return;
    }
    setDone(true);
  };

  return (
    <div className="rig" id="rig" ref={rig}>
      <div className="glass">
        <div className="g-status">
          <span>{status}</span>
          <small>
            Line 01 · <b>{mmss(secs)}</b>
          </small>
        </div>
        <div className="g-lcd">+91 80 4718 2290</div>
        <div className="g-feed" aria-live="polite">
          {feed.map((m) => (
            <div className={`msg ${m.k}`} key={m.id}>
              {m.t}
            </div>
          ))}
        </div>
        {done ? (
          <p className="g-done">
            Next, create your account. <a href={APP}>Continue to sign-up ↗</a>
          </p>
        ) : (
          <form noValidate onSubmit={submit}>
            <p className="g-hint">
              Press <b style={{ color: "var(--glass-ink)", fontWeight: 500 }}>Call</b> to hear a call flow through TryVox. Then start free with your work email.
            </p>
            <div className="g-form">
              <input name="email" type="email" placeholder={emailHint} aria-label="Work email" autoComplete="email" required />
              <button type="submit">Continue</button>
            </div>
            <p className="g-fine">Used to set up your free account and test number.</p>
          </form>
        )}
      </div>
      <div className="pad">
        <div className="grille" aria-hidden="true">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <div className="qd q1">
          <span className="mark">TRYVOX</span>
        </div>
        <div className="qd q2" />
        <div className="qd q3">
          <span className={`led${led[0] ? " on" : ""}`}>
            <i />
            Number
          </span>
        </div>
        <div className="qd q4">
          <span className={`led${led[1] ? " on" : ""}`}>
            <i />
            SIP · Stream
          </span>
        </div>
        <button
          className={`dial${live ? " live" : ""}${down ? " down" : ""}`}
          aria-label={live ? "End the demo call" : "Start the demo call"}
          onClick={() => {
            setDown(true);
            setTimeout(() => setDown(false), 150);
            live ? end(false) : start();
          }}
        >
          <span className="dial-face">
            <span className="dash" />
            <span>{live ? "END" : "CALL"}</span>
          </span>
        </button>
      </div>
    </div>
  );
}
