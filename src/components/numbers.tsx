"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { APP } from "@/content/site";
import { prefersReduced } from "@/lib/dom";
import { LogoMark } from "./ui";

/* ---------- home: Indian phone numbers (copy + tabs on the left, a numbers console over an India dot map on the right) ---------- */

type Line = ["q" | "u" | "r", string];
type Tab = { id: string; label: string; body: [string, string]; chat: Line[]; num: [string, string, "live" | "kyc"] };
const TABS: Tab[] = [
  {
    id: "local",
    label: "Local",
    body: ["A city number your callers recognise.", " Pick a local line in the city you call most, so outbound calls from your agent look familiar and get answered."],
    chat: [
      ["q", "Which city should your agent call from?"],
      ["u", "Bengaluru. We call customers across Karnataka."],
      ["r", "+91 80 XXXX 2290 is reserved. Business KYC is verified, so it is live and routed to your Vapi agent."],
    ],
    num: ["+91 80 XXXX 2290", "Local · Bengaluru", "live"],
  },
  {
    id: "national",
    label: "National",
    body: ["One number for the whole country.", " Run campaigns and support lines across every state from a single national number, routed to the same agent."],
    chat: [
      ["q", "Do you need one number for all of India?"],
      ["u", "Yes, one line for our national support campaign."],
      ["r", "A national number is reserved. It goes live as soon as your business KYC clears online."],
    ],
    num: ["+91 XXXXX X8120", "National · All India", "kyc"],
  },
  {
    id: "tollfree",
    label: "Toll-free",
    body: ["Free to call, from anywhere in India.", " Give customers an 1800 line for support and bookings, and let your agent pick up on the first ring."],
    chat: [
      ["q", "Should customers reach you for free?"],
      ["u", "Yes, a toll-free line for order support."],
      ["r", "1800 XXX 4410 is live on inbound and answers with your Retell agent on the first ring."],
    ],
    num: ["1800 XXX 4410", "Toll-free · Inbound", "live"],
  },
];

export function PhoneNumbers() {
  const [k, setK] = useState(0);
  const box = useRef<HTMLElement>(null);
  const tab = TABS[k];

  const track = useRef<HTMLDivElement>(null);
  const pinned = useRef(false);

  /* on wide screens the section pins while you scroll, and the scroll steps through Local, National and Toll-free */
  useEffect(() => {
    const mq = matchMedia("(min-width:1001px) and (min-height:640px)");
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = track.current;
      if (!el || !pinned.current) return;
      const r = el.getBoundingClientRect();
      const span = el.offsetHeight - innerHeight * 2; /* the last screen is where the platform section slides over */
      const p = span > 0 ? Math.min(0.999, Math.max(0, -r.top / span)) : 0;
      setK(Math.floor(p * TABS.length));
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

  const pick = (i: number) => {
    const el = track.current;
    if (!el || !pinned.current) return setK(i);
    const span = el.offsetHeight - innerHeight * 2; /* the last screen is where the platform section slides over */
    const top = el.getBoundingClientRect().top + scrollY + span * ((i + 0.5) / TABS.length);
    scrollTo({ top, behavior: prefersReduced() ? "auto" : "smooth" });
  };

  return (
    <div className="pn-track" ref={track}>
    <section className="pn wrap" id="numbers" aria-labelledby="pn-h" ref={box}>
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
                onClick={() => pick(i)}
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
        <div className="pn-who">
          <span className="pn-av">
            <LogoMark />
          </span>
          <b>TryVox console</b>
          <span>Phone numbers</span>
        </div>
        <div className="pn-card">
          {["tl", "tr", "bl", "br"].map((c) => (
            <i className={`bolt ${c}`} key={c} />
          ))}
          <div className="pn-chat" key={tab.id}>
            {tab.chat.map(([w, t], i) => (
              <p className={`pn-b ${w}`} style={{ "--d": `${i * 0.55}s` } as CSSProperties} key={i}>
                {t}
              </p>
            ))}
            <div className="pn-num" style={{ "--d": `${tab.chat.length * 0.55}s` } as CSSProperties}>
              <span className="cc">IN</span>
              <span className="nm">
                <b>{tab.num[0]}</b>
                <small>{tab.num[1]}</small>
              </span>
              <span className={`st ${tab.num[2]}`}>{tab.num[2] === "live" ? "Live" : "KYC in review"}</span>
            </div>
          </div>
          <div className="pn-in">
            <span>Search a city or number type…</span>
            <b>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </b>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
