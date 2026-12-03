"use client";
/* Homepage interactive sections. */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { APP } from "@/content/site";
import { mmss, prefersReduced } from "@/lib/dom";

/* ================================================================ hero call rig */
/* [kind, transcript, spoken text]: a for the agent, c for the caller, ev for call events */
const SCRIPT: [string, string, string?][] = [
  ["a", "Hi, this is Riya calling from Acme Finance. Am I speaking with Rahul?"],
  ["c", "Yes, this is Rahul."],
  ["a", "Thanks, Rahul. Your EMI of ₹4,250 is due this Friday. Shall I send you a payment link on WhatsApp?", "Thanks, Rahul. Your E M I of four thousand two hundred and fifty rupees is due this Friday. Shall I send you a payment link on WhatsApp?"],
  ["c", "Yes, please send it."],
  ["ev", "WhatsApp · payment link delivered"],
  ["a", "Done. The link is on your WhatsApp now. Is there anything else I can help with?"],
  ["c", "No, that's all. Thank you."],
  ["a", "Thank you, Rahul. Have a great day."],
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

/* faint line hiss under the call, so it sounds like a phone line rather than a speaker */
function lineNoise(): () => void {
  try {
    audio = audio || new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audio;
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      d[i] = last * 3.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 1200;
    f.Q.value = 0.6;
    const g = ctx.createGain();
    g.gain.value = 0.035;
    src.connect(f).connect(g).connect(ctx.destination);
    src.start();
    return () => {
      try {
        g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
        src.stop(ctx.currentTime + 0.25);
      } catch {}
    };
  } catch {
    return () => {};
  }
}

/* the agent always speaks with a female voice and the caller with a male one; Indian English first */
const FEM = /female|woman|heera|neerja|swara|kalpana|veena|lekha|priya|aditi|raveena|kajal|isha|aria|jenny|zira|samantha|karen|moira|tessa|fiona|victoria|susan|hazel|sonia|libby|natasha|serena|allison|ava|joanna|kendra|salli|google us english|google हिन्दी/i;
const MAL = /\bmale|\bman\b|ravi|prabhat|hemant|rishi|madhur|aarav|guy|david|mark|daniel|alex|fred|arthur|oliver|ryan|thomas|aaron|gordon|lee|george|james|matthew|joey|justin|brian|google uk english male/i;
/* false when no voice on the device is known to be female, so Riya's voice is pitched up */
let riyaSure = true;
function pickVoices(): [SpeechSynthesisVoice | null, SpeechSynthesisVoice | null] {
  if (typeof speechSynthesis === "undefined") return [null, null];
  const all = speechSynthesis.getVoices().filter((v) => /^en|^hi/i.test(v.lang));
  if (!all.length) return [null, null];
  const rank = (v: SpeechSynthesisVoice) => (/en[-_]IN/i.test(v.lang) ? 0 : /en[-_](GB|US)/i.test(v.lang) ? 1 : /^en/i.test(v.lang) ? 2 : 3) + (v.localService ? 0 : 0.5);
  const sorted = [...all].sort((x, y) => rank(x) - rank(y));
  const fem = sorted.filter((v) => FEM.test(v.name) && !/male/i.test(v.name.replace(/female/i, "")));
  const mal = sorted.filter((v) => MAL.test(v.name) && !/female/i.test(v.name));
  /* Riya: a known Indian English female voice first, then any named female English voice */
  const RIYA = ["neerja", "heera", "veena", "isha", "swara", "kalpana", "aditi", "raveena", "priya", "kajal"];
  const named = RIYA.map((n) => fem.find((v) => /^en/i.test(v.lang) && v.name.toLowerCase().includes(n))).find(Boolean);
  const a = named || fem.find((v) => /^en/i.test(v.lang)) || fem[0] || sorted.find((v) => !mal.includes(v)) || sorted[0];
  riyaSure = !!(named || fem.length);
  const c = mal.find((v) => /^en/i.test(v.lang)) || mal[0] || null;
  return [a, c];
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
  const run = useRef(0);
  const hiss = useRef<() => void>(() => {});
  const voices = useRef<[SpeechSynthesisVoice | null, SpeechSynthesisVoice | null]>([null, null]);
  const idle = useRef(0);
  const callVoices = useRef<[SpeechSynthesisVoice | null, SpeechSynthesisVoice | null]>([null, null]);

  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return;
    const load = () => {
      if (run.current === idle.current) voices.current = pickVoices();
    };
    load();
    speechSynthesis.addEventListener?.("voiceschanged", load);
    return () => speechSynthesis.removeEventListener?.("voiceschanged", load);
  }, []);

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
  const wait = (ms: number) => new Promise<void>((r) => later(r, ms));
  /* speaks one line and resolves when it ends; falls back to a reading-time pause without speech */
  const say = (text: string, who: "a" | "c") =>
    new Promise<void>((done) => {
      const est = 900 + text.length * 55;
      const synth = typeof speechSynthesis !== "undefined" ? speechSynthesis : null;
      const [va, vc] = callVoices.current;
      if (!synth || !va) return void later(done, est);
      const u = new SpeechSynthesisUtterance(text);
      // no male voice on this device: the caller uses the same engine pitched well down
      const v = who === "a" ? va : vc || va;
      u.voice = v;
      u.lang = v.lang;
      u.rate = who === "a" ? 1.02 : 0.95;
      u.pitch = who === "a" ? (riyaSure ? 1.05 : 1.3) : vc ? 0.95 : 0.55;
      let fin = false;
      const end = () => {
        if (fin) return;
        fin = true;
        done();
      };
      u.onend = end;
      u.onerror = end;
      later(end, est * 2.2);
      synth.speak(u);
    });
  const stopAll = () => {
    run.current++;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    clearInterval(clock.current);
    hiss.current();
    hiss.current = () => {};
    try {
      speechSynthesis.cancel();
    } catch {}
  };
  const end = (finished: boolean) => {
    stopAll();
    idle.current = run.current;
    setLive(false);
    type(finished ? "call ended" : "ready");
  };
  const start = async () => {
    stopAll();
    const id = run.current;
    idle.current = -1;
    const alive = () => id === run.current;
    // unlock speech on mobile browsers while we are still inside the tap
    try {
      speechSynthesis.cancel();
      speechSynthesis.speak(new SpeechSynthesisUtterance(""));
      if (!voices.current[0]) voices.current = pickVoices();
    } catch {}
    // the two voices are fixed for the whole call, even if the browser loads more voices mid-call
    callVoices.current = voices.current;
    setFeed([]);
    setLive(true);
    setLed([false, false]);
    setSecs(0);
    type("dialing");
    tone([350, 440], 0.6, 0.03);
    await wait(700);
    if (!alive()) return;
    setLed([true, false]);
    add("ev", "Outbound from +91 80 4718 2290");
    type("ringing");
    await wait(300);
    if (!alive()) return;
    add("ev", "Routed · carrier primary · in-south");
    // Indian ringback: two short bursts, then a pause
    for (let r = 0; r < 2; r++) {
      tone([400, 450], 0.4, 0.025);
      await wait(600);
      if (!alive()) return;
      tone([400, 450], 0.4, 0.025);
      await wait(r ? 900 : 2000);
      if (!alive()) return;
    }
    setLed([true, true]);
    type("connected");
    add("ev ok", "Answered · audio streaming to your agent");
    hiss.current = lineNoise();
    clock.current = setInterval(() => setSecs((s) => s + 1), 1000);
    await wait(500);
    for (const [k, t, spoken] of SCRIPT) {
      if (!alive()) return;
      add(k, t);
      if (k === "a" || k === "c") {
        await say(spoken || t, k);
        await wait(k === "a" ? 380 : 520);
      } else await wait(900);
    }
    if (!alive()) return;
    add("ev ok", "Call completed · 6 events sent to your webhook");
    await wait(600);
    if (alive()) end(true);
  };
  useEffect(
    () => () => {
      stopAll();
      clearInterval(typer.current);
    },
    [],
  );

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
      {["tl", "tr", "bl", "br"].map((c) => (
        <i className={`bolt ${c}`} aria-hidden="true" key={c} />
      ))}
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
