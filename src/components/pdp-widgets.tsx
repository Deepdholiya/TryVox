"use client";
/* Animated widgets for the dark feature cards on product pages.
   Each one advances only while it is on screen, and shows its finished state when the
   visitor prefers reduced motion. Styles: the v38 block in src/styles/v15.css. */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Steps through 0..n-1 on a timer while the element is visible, then loops. */
function useStep(n: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(n - 1);
      return;
    }
    let t: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(t);
      if (e.isIntersecting) t = setInterval(() => setStep((s) => (s + 1) % n), ms);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(t);
    };
  }, [n, ms]);
  return [ref, step] as const;
}

function Head({ tabs, right }: { tabs?: [string, string]; right?: ReactNode }) {
  if (!tabs && !right) return null;
  return (
    <div className="pw-h">
      {tabs && (
        <span className="pw-tabs">
          <span className="pill">{tabs[0]}</span>
          <span className="sl">/</span>
          <span className="pill on">{tabs[1]}</span>
        </span>
      )}
      {right}
    </div>
  );
}

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);

/** A search box that types a query, then results drop in and the first one is picked. */
export function PwSearch({ tabs, query, rows, action = "Buy" }: { tabs?: [string, string]; query: string; rows: [string, string][]; action?: string }) {
  const L = query.length;
  const n = L + rows.length * 4 + 30;
  const [ref, s] = useStep(n, 110);
  const typed = query.slice(0, Math.min(s, L));
  const shown = s < L ? 0 : Math.min(rows.length, Math.floor((s - L) / 4) + 1);
  const picked = s >= L + rows.length * 4 + 4;
  return (
    <div className="pw" ref={ref}>
      <Head tabs={tabs} />
      <div className="pw-q">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" />
          <path d="M16 16l4.5 4.5" />
        </svg>
        <span>
          {typed}
          <i className="pw-caret" />
        </span>
      </div>
      {rows.map(([a, b], i) => (
        <div className={`pw-r pw-in${i < shown ? " on" : ""}${picked && i === 0 ? " hi" : ""}`} key={a}>
          <span className="mono">{a}</span>
          <span className="pw-tag">{b}</span>
          <b className="pw-btn">{picked && i === 0 ? "Added" : action}</b>
        </div>
      ))}
    </div>
  );
}

/** A checklist that completes item by item, with a progress bar. */
export function PwProgress({ tabs, items, done = "Done" }: { tabs?: [string, string]; items: [string, string][]; done?: string }) {
  const n = items.length + 4;
  const [ref, s] = useStep(n, 1000);
  const k = Math.min(s, items.length);
  const all = k === items.length;
  return (
    <div className="pw" ref={ref}>
      <Head tabs={tabs} right={<span className={`pw-st${all ? " ok" : ""}`}>{all ? done : `${k} / ${items.length}`}</span>} />
      <span className="pw-bar">
        <i style={{ width: `${(k / items.length) * 100}%` }} />
      </span>
      {items.map(([a, b], i) => (
        <div className={`pw-r pw-ck${i < k ? " ok" : i === k ? " now" : ""}`} key={a}>
          <span className="pw-dot">{i < k ? <Check /> : null}</span>
          <span>{a}</span>
          <b>{i < k ? b : i === k ? "…" : ""}</b>
        </div>
      ))}
    </div>
  );
}

/** An event timeline that lights up one event at a time. */
export function PwEvents({ tabs, items, badge }: { tabs?: [string, string]; items: [string, string, string][]; badge?: string }) {
  const n = items.length + 3;
  const [ref, s] = useStep(n, 900);
  const k = Math.min(s, items.length - 1);
  return (
    <div className="pw" ref={ref}>
      <Head tabs={tabs} right={badge ? <span className="pw-st ok">{badge}</span> : undefined} />
      <ol className="pw-tl">
        {items.map(([t, e, d], i) => (
          <li className={i < k ? "ok" : i === k ? "now" : ""} key={t + e}>
            <span className="t">{t}</span>
            <b>{e}</b>
            <span className="d">{d}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Sources, TryVox in the middle, destinations. Packets travel the lines and the active route changes. */
export function PwFlow({ from, mid, to }: { from: string[]; mid: string; to: string[] }) {
  const [ref, s] = useStep(Math.max(from.length, 1) * Math.max(to.length, 1) * 2, 1500);
  const ai = Math.floor(s / 2) % from.length;
  const bi = Math.floor(s / 2) % to.length;
  return (
    <div className="pw-flow" ref={ref}>
      <div className="pw-col">
        {from.map((x, i) => (
          <span className={i === ai ? "on" : ""} key={x}>
            {x}
          </span>
        ))}
      </div>
      <i className="pw-ln" />
      <span className="pw-mid">
        <i className="pw-ping" />
        {mid}
      </span>
      <i className="pw-ln" />
      <div className="pw-col out">
        {to.map((x, i) => (
          <span className={i === bi ? "on" : ""} key={x}>
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

const WOBBLE = [0, 2, -1, 3, 1, -2, 2, 0];

/** Live usage meters: [name, used, capacity]. Values move a little, like live traffic. */
export function PwMeter({ tabs, rows }: { tabs?: [string, string]; rows: [string, number, number][] }) {
  const [ref, s] = useStep(WOBBLE.length, 1100);
  return (
    <div className="pw" ref={ref}>
      <Head tabs={tabs} right={<span className="pw-live">Live</span>} />
      {rows.map(([name, u, c], i) => {
        const v = Math.max(0, Math.min(c, u + Math.round(WOBBLE[(s + i * 3) % WOBBLE.length] * (c / 30))));
        return (
          <div className="pw-m" key={name}>
            <span className="pw-ml">
              <span>{name}</span>
              <b>
                {v} / {c}
              </b>
            </span>
            <span className="pw-mb">
              <i style={{ width: `${(v / c) * 100}%` }} />
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** A list where a highlight walks down the rows. A row with a third value changes to it once highlighted. */
export function PwStack({ tabs, rows }: { tabs?: [string, string]; rows: [string, string, string?][] }) {
  const n = rows.length + 2;
  const [ref, s] = useStep(n, 1100);
  return (
    <div className="pw" ref={ref}>
      <Head tabs={tabs} />
      {rows.map(([a, b, c], i) => {
        const flipped = c && s > i;
        return (
          <div className={`pw-r pw-sk${s === i ? " hi" : ""}`} key={a}>
            <span className="mono">{a}</span>
            <b className={flipped ? "ok" : ""}>{flipped ? c : b}</b>
          </div>
        );
      })}
    </div>
  );
}

/** Traffic arriving at a trunk: allowed or denied. */
export function PwGate({ rows }: { rows: [string, boolean][] }) {
  const [ref, s] = useStep(rows.length * 4, 1000);
  const view = Array.from({ length: 4 }, (_, k) => {
    const j = (s - k + rows.length * 4) % rows.length;
    return { key: s - k, r: rows[j] };
  });
  return (
    <div className="pw pw-gate" ref={ref}>
      <Head tabs={["Access", "Live"]} />
      {view.map(({ key, r: [src, ok] }, k) => (
        <div className={`pw-r pw-g${k === 0 ? " new" : ""}`} key={key}>
          <span className="mono">{src}</span>
          <b className={ok ? "ok" : "no"}>{ok ? "Allowed" : "Denied"}</b>
        </div>
      ))}
    </div>
  );
}

/** A rich RCS card with suggested replies; one reply gets tapped. */
export function PwRcs({ title, body, replies, button }: { title: string; body: string; replies: string[]; button: string }) {
  const [ref, s] = useStep(6, 1000);
  return (
    <div className="pw pw-rcs" ref={ref}>
      <div className="pw-img">
        <i />
      </div>
      <b className="pw-rt">{title}</b>
      <p className="pw-rb">{body}</p>
      <span className={`pw-cta${s === 3 ? " tap" : ""}`}>{button}</span>
      <div className="pw-chips">
        {replies.map((r, i) => (
          <span className={s >= 1 + i ? "on" : ""} key={r}>
            {r}
          </span>
        ))}
      </div>
    </div>
  );
}

const FB = ["Composing", "Checking RCS", "RCS not supported", "Sent as SMS", "Delivered"];

/** RCS first, SMS when the phone can't take RCS. */
export function PwFallback() {
  const [ref, s] = useStep(FB.length + 2, 1100);
  const k = Math.min(s, FB.length - 1);
  return (
    <div className="pw" ref={ref}>
      <Head tabs={["Message", "Route"]} right={<span className={`pw-st${k === FB.length - 1 ? " ok" : ""}`}>{FB[k]}</span>} />
      <div className={`pw-lane${k >= 1 ? " try" : ""}${k >= 2 ? " no" : ""}`}>
        <span>RCS</span>
        <i />
        <b>{k >= 2 ? "Not supported" : k >= 1 ? "Checking" : "Waiting"}</b>
      </div>
      <div className={`pw-lane${k >= 3 ? " go" : ""}`}>
        <span>SMS</span>
        <i />
        <b>{k >= 4 ? "Delivered" : k >= 3 ? "Sent" : "Standby"}</b>
      </div>
    </div>
  );
}

/** An incoming call that rings, connects and counts up. */
export function PwRing({ name, sub, label = "Incoming call" }: { name: string; sub: string; label?: string }) {
  const [ref, s] = useStep(10, 1000);
  const live = s >= 3;
  return (
    <div className="pw pw-ring" ref={ref}>
      <span className={`pw-av${live ? " live" : ""}`}>
        <i />
        <i />
      </span>
      <b>{name}</b>
      <small>{live ? `Connected · 00:0${s - 3}` : label}</small>
      <span className="pw-sub">{sub}</span>
      <div className="pw-acts">
        <span className="end">{live ? "End" : "Decline"}</span>
        <span className={`ok${!live ? " pulse" : ""}`}>{live ? "Mute" : "Accept"}</span>
      </div>
    </div>
  );
}

const CB = ["Call us", "Calling…", "Microphone allowed", "Connected"];

/** A web page with a call button: press, allow the microphone, talk. */
export function PwCallBtn({ url }: { url: string }) {
  const [ref, s] = useStep(CB.length + 3, 1100);
  const k = Math.min(s, CB.length - 1);
  return (
    <div className="pw pw-web" ref={ref}>
      <div className="pw-wb">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="url">{url}</span>
      </div>
      <div className="pw-wp">
        <b />
        <i />
        <i className="s" />
        <span className={`pw-call k${k}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
          </svg>
          {CB[k]}
        </span>
        <span className={`pw-wave${k === 3 ? " on" : ""}`}>
          {Array.from({ length: 14 }, (_, i) => (
            <i style={{ "--d": `${(i % 5) * -0.15}s` } as CSSProperties} key={i} />
          ))}
        </span>
      </div>
    </div>
  );
}

/** A phone inbox where messages arrive one by one. */
export function PwInbox({ items }: { items: [string, string][] }) {
  const [ref, s] = useStep(items.length + 3, 1300);
  const k = Math.min(s + 1, items.length);
  return (
    <div className="pw pw-inbox" ref={ref}>
      <Head tabs={["Messages", "Inbox"]} />
      {items.map(([from, t], i) => (
        <div className={`pw-msg${i < k ? " on" : ""}`} key={from + t}>
          <b>{from}</b>
          <p>{t}</p>
        </div>
      ))}
    </div>
  );
}

/** A terminal that types its lines in, holds the result, then starts again. The last line shows as a result. */
export function PwTerm({ lines }: { lines: string[] }) {
  const total = lines.reduce((a, l) => a + l.length, 0);
  const [ref, s] = useStep(total + 30, 45);
  let left = s;
  return (
    <div className="pw pw-term" ref={ref}>
      <span className="dots">
        <i />
        <i />
        <i />
      </span>
      {lines.map((l, i) => {
        const shown = Math.max(0, Math.min(l.length, left));
        const typing = left >= 0 && left < l.length;
        left -= l.length;
        const last = i === lines.length - 1;
        return (
          <span className={`pw-tl2${last ? " res" : ""}${shown ? "" : " empty"}`} key={i}>
            {l.slice(0, shown) || " "}
            {typing && <i className="pw-caret" />}
          </span>
        );
      })}
    </div>
  );
}

/** A phone running your app: the customer taps "Talk to us" and the call opens inside the app. */
export function PwAppCall({ app = "Acme", item = "Order #4821" }: { app?: string; item?: string }) {
  const [ref, s] = useStep(11, 900);
  const stage = s < 2 ? 0 : s < 3 ? 1 : 2; // 0 app, 1 tap, 2 in call
  const secs = Math.max(0, s - 3);
  return (
    <div className="pw-ph" ref={ref}>
      <span className="pw-ph-notch" />
      <div className={`pw-ph-scr st${stage}`}>
        <div className="pw-app">
          <div className="pw-app-h">
            <b>{app}</b>
            <span>My orders</span>
          </div>
          <div className="pw-app-c">
            <b>{item}</b>
            <span>Out for delivery</span>
            <i />
          </div>
          <div className="pw-app-c sm">
            <i />
            <i className="s" />
          </div>
          <span className="pw-app-btn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
            </svg>
            Talk to us
          </span>
        </div>
        <div className="pw-incall">
          <span className="pw-av live" />
          <b>{app} support</b>
          <span className="pw-ic-t">In-app call · 00:{String(secs).padStart(2, "0")}</span>
          <span className="pw-wave on">
            {Array.from({ length: 12 }, (_, i) => (
              <i style={{ "--d": `${(i % 5) * -0.15}s` } as CSSProperties} key={i} />
            ))}
          </span>
          <span className="pw-app-end">End call</span>
        </div>
      </div>
    </div>
  );
}

/** A live call transcript: events, agent and caller lines appear one at a time, with typing dots before speech. */
export function PwChat({ title, lines }: { title: string; lines: [string, string][] }) {
  const n = lines.length * 2 + 4;
  const [ref, s] = useStep(n, 750);
  const shown = Math.min(lines.length, Math.ceil(s / 2));
  const typing = s % 2 === 1 && Math.ceil(s / 2) <= lines.length ? lines[Math.ceil(s / 2) - 1]?.[0] : null;
  return (
    <div className="pw pw-chat" ref={ref}>
      <Head tabs={["Call", title]} right={<span className="pw-live">Live</span>} />
      <div className="pw-cb">
        {lines.map(([k, t], i) => {
          const on = i < shown && !(typing && i === shown - 1 && k !== "ev" && !k.startsWith("ev"));
          const kind = k.startsWith("ev") ? (k.includes("ok") ? "ev ok" : "ev") : k;
          return (
            <div className={`pw-ln2 ${kind}${on ? " on" : ""}`} key={i}>
              {kind === "a" && <span className="who">Agent</span>}
              {kind === "c" && <span className="who">Caller</span>}
              <p>{t}</p>
            </div>
          );
        })}
        {typing && !typing.startsWith("ev") && (
          <span className={`pw-typing ${typing}`}>
            <i />
            <i />
            <i />
          </span>
        )}
      </div>
    </div>
  );
}
