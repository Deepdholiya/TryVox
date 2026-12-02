"use client";
/* ---------- home: how it works, three steps that advance as you scroll (pinned on wide screens) ---------- */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { prefersReduced } from "@/lib/dom";

type Step = { n: string; t: string; lead: string; subs: [string, string][] };
const STEPS: Step[] = [
  {
    n: "01",
    t: "Get a number",
    lead: "Search Indian numbers, finish business KYC online, and go live the moment it clears.",
    subs: [
      [
        "Search and buy",
        "Local, national and toll-free, from the dashboard or the API.",
      ],
      [
        "KYC online",
        "Upload documents once. No branch visits, no paperwork by courier.",
      ],
      [
        "Verified caller ID",
        "Outbound calls show a number your customers recognise.",
      ],
    ],
  },
  {
    n: "02",
    t: "Connect your agent",
    lead: "Bind the number to the agent you already use, or point a SIP trunk at your own stack.",
    subs: [
      [
        "One-click bindings",
        "Vapi, Retell, ElevenLabs, LiveKit and Bolna. No SIP setup.",
      ],
      [
        "SIP trunks",
        "Credentials, IP access lists and channel limits for your own code.",
      ],
      ["Live audio", "Audio streams both ways while your agent talks."],
    ],
  },
  {
    n: "03",
    t: "See every call",
    lead: "Every call sends events to your webhook, with recordings and call records, and follow-ups from the same account.",
    subs: [
      [
        "Real-time webhooks",
        "Ringing, answered, transferred and completed, as they happen.",
      ],
      ["Recordings and records", "Duration, outcome and audio for every call."],
      ["Follow-ups", "WhatsApp or SMS the moment a call ends."],
    ],
  },
];

function Vis({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="hw-ui">
        <div className="hw-uh">
          <span>Phone numbers</span>
          <span className="pl">Search: Bengaluru</span>
        </div>
        {[
          ["+91 80 XXXX 2290", "Local · Bengaluru", "Reserved"],
          ["+91 80 XXXX 7714", "Local · Bengaluru", "Available"],
          ["1800 XXX 4410", "Toll-free", "Available"],
        ].map(([a, b, c], k) => (
          <div className={`hw-row${k === 0 ? " on" : ""}`} key={a}>
            <span>
              <b>{a}</b>
              <small>{b}</small>
            </span>
            <em>{c}</em>
          </div>
        ))}
        <div className="hw-kyc">
          <span>Business KYC</span>
          <span className="bar">
            <i />
          </span>
          <b>Verified</b>
        </div>
      </div>
    );
  if (i === 1)
    return (
      <div className="hw-ui">
        <div className="hw-uh">
          <span>AI agents</span>
          <span className="pl">Connect number</span>
        </div>
        <div className="hw-bind">
          <div className="nd">
            <small>Number</small>
            <b>+91 80 XXXX 2290</b>
          </div>
          <div className="ln">
            <i />
          </div>
          <div className="nd ag">
            <small>Agent</small>
            <b>Vapi · Collections</b>
          </div>
        </div>
        <div className="hw-chips">
          {[
            "Vapi",
            "Retell",
            "ElevenLabs",
            "LiveKit",
            "Bolna",
            "SIP trunk",
          ].map((x, k) => (
            <span className={k === 0 ? "on" : undefined} key={x}>
              {x}
            </span>
          ))}
        </div>
        <div className="hw-wave" aria-hidden="true">
          {Array.from({ length: 40 }, (_, k) => (
            <i style={{ animationDelay: `${(k % 9) * -0.11}s` }} key={k} />
          ))}
        </div>
      </div>
    );
  return (
    <div className="hw-ui">
      <div className="hw-uh">
        <span>Webhook · call.events</span>
        <span className="pl">200 OK</span>
      </div>
      <pre className="hw-log">
        {[
          ["10:42:01", "call.ringing", "+91 98XXX X4410"],
          ["10:42:03", "call.answered", "agent: vapi"],
          ["10:44:31", "call.completed", "2m 28s"],
          ["10:44:32", "recording.ready", "rec_8f21.mp3"],
          ["10:44:32", "whatsapp.sent", "payment link"],
        ].map(([t, e, d], k) => (
          <span style={{ "--k": k } as CSSProperties} key={e}>
            <i>{t}</i> <b>{e}</b> {d}
          </span>
        ))}
      </pre>
    </div>
  );
}

export function HowItWorks() {
  const [k, setK] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const pinned = useRef(false);
  const [p, setP] = useState(0);

  useEffect(() => {
    const mq = matchMedia("(min-width:1001px) and (min-height:640px)");
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = track.current;
      if (!el || !pinned.current) return;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - innerHeight;
      const v = span > 0 ? Math.min(0.999, Math.max(0, -r.top / span)) : 0;
      setP(v);
      setK(Math.floor(v * STEPS.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    const sync = () => {
      pinned.current = mq.matches;
      track.current?.classList.toggle("pin", mq.matches);
      read();
    };
    sync();
    mq.addEventListener("change", sync);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      mq.removeEventListener("change", sync);
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el || !pinned.current) return setK(i);
    const span = el.offsetHeight - innerHeight;
    scrollTo({
      top:
        el.getBoundingClientRect().top +
        scrollY +
        span * ((i + 0.5) / STEPS.length),
      behavior: prefersReduced() ? "auto" : "smooth",
    });
  };

  return (
    <section className="hw" aria-labelledby="hw-h">
      <div className="hw-track" ref={track}>
        <div className="hw-st">
          <div className="wrap hw-in">
            <div className="hw-l">
              <p className="tag">
                <i />
                How it works
              </p>
              <h2 className="hd h2" id="hw-h">
                Turn any agent into a <em>phone line.</em>
              </h2>
              <ol className="hw-steps">
                {STEPS.map((s, i) => (
                  <li
                    className={i === k ? "on" : i < k ? "done" : undefined}
                    key={s.n}
                  >
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-current={i === k ? "step" : undefined}
                    >
                      <span className="no">{s.n}</span>
                      <span className="tt">{s.t}</span>
                    </button>
                    <div className="hw-body">
                      <div>
                        <p className="hw-lead">{s.lead}</p>
                        <ul>
                          {s.subs.map(([a, b]) => (
                            <li key={a}>
                              <b>{a}</b>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    {/* phones and short screens: each step carries its own view */}
                    <div className="hw-vis-m" aria-hidden="true">
                      <Vis i={i} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="hw-r" aria-hidden="true">
              <div className="hw-prog">
                <i style={{ "--hp": p } as CSSProperties} />
              </div>
              <div className="hw-frame">
                {STEPS.map((s, i) => (
                  <div className={`hw-pane${i === k ? " on" : ""}`} key={s.n}>
                    <span className="hw-pn">
                      Step {s.n} / 03 · {s.t}
                    </span>
                    <Vis i={i} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
