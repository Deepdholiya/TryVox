"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { APP } from "@/content/site";
import { prefersReduced } from "@/lib/dom";
import { LogoMark } from "./ui";

/* ---------- home: Indian phone numbers (copy + tabs on the left, a numbers console over an India dot map on the right) ---------- */

type Line = ["q" | "u" | "r", string];
type Tab = { id: string; label: string; body: [string, string]; brief: [string, string, string]; chat: Line[]; num: [string, string, "live" | "kyc"] };
const TABS: Tab[] = [
  {
    id: "local",
    label: "Local",
    body: ["A city number your callers recognise.", " Pick a local line in the city you call most, so outbound calls from your agent look familiar and get answered."],
    brief: ["Number request", "Local · Bengaluru", "Outbound collections, routed to a Vapi agent"],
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
    brief: ["Number request", "National · All India", "One support line for every state"],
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
    brief: ["Number request", "Toll-free · Inbound", "Order support, answered by a Retell agent"],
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
    }, 7000);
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
        <div className="pn-brief" key={`b-${tab.id}`}>
          {tab.brief.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="pn-who">
          <span className="pn-av">
            <LogoMark />
          </span>
          <b>TryVox console</b>
          <span>Phone numbers</span>
        </div>
        <div className="pn-card">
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
  );
}
