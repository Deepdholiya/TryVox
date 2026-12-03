"use client";
/* ---------- home: use cases. A call story on the left, the industries as an accordion of slabs on the right ---------- */
import { useState, type CSSProperties } from "react";
import { APP } from "@/content/site";

type Case = {
  slug: string;
  n: string;
  line: string;
  story: string;
  who: string;
  does: string;
  next: string;
  call: ["a" | "c", string][];
  out: string;
  brief: string;
};

/* the people and companies in these stories are examples */
const CASES: Case[] = [
  {
    slug: "financial-services",
    n: "Financial services",
    line: "EMI reminders and collections",
    story: "Rahul’s ₹4,250 EMI is due Friday.",
    who: "Your agent, three days before the due date.",
    does: "Reminds him of the amount and records a promise to pay.",
    next: "A payment link reaches his WhatsApp before the call ends.",
    call: [
      ["a", "Hi Rahul, this is Riya from Acme Finance. Your EMI of ₹4,250 is due on Friday."],
      ["c", "My salary comes on Thursday. I’ll pay on Friday."],
      ["a", "Noted. I’ve sent the payment link to your WhatsApp."],
    ],
    out: "Promise to pay recorded",
    brief: "Calls before an EMI is due and sends a payment link.",
  },
  {
    slug: "healthcare",
    n: "Healthcare",
    line: "Appointments and reminders",
    story: "Priya needs to move Thursday’s check-up.",
    who: "Priya, at 9 PM, after the front desk has closed.",
    does: "Finds her booking and moves it to Saturday, 11 AM.",
    next: "An SMS confirmation now, and a reminder a day before.",
    call: [
      ["c", "I can’t make my Thursday appointment. Can I come on the weekend?"],
      ["a", "Saturday at 11 AM is open with the same doctor. Shall I book it?"],
      ["c", "Yes, please."],
    ],
    out: "Appointment moved to Saturday",
    brief: "Answers the clinic line after hours and rebooks visits.",
  },
  {
    slug: "ecommerce",
    n: "E-commerce",
    line: "COD confirmation and order support",
    story: "Amit places a ₹1,899 COD order at midnight.",
    who: "Your agent, a few minutes after the order.",
    does: "Reads back the item and address. Amit presses 1.",
    next: "The order ships. Unconfirmed orders stay in the warehouse.",
    call: [
      ["a", "Hi Amit, you ordered running shoes for ₹1,899, cash on delivery, to Andheri East. Press 1 to confirm."],
      ["c", "Pressed 1."],
      ["a", "Thanks. Your order ships today."],
    ],
    out: "COD order confirmed",
    brief: "Calls every cash-on-delivery order to confirm it.",
  },
  {
    slug: "logistics",
    n: "Logistics",
    line: "Delivery slots and masked calls",
    story: "Sneha won’t be home for her parcel until 6 PM.",
    who: "Your agent, before the driver reaches her area.",
    does: "Moves the delivery to the 6 PM slot she asks for.",
    next: "The driver app updates, and both numbers stay masked.",
    call: [
      ["a", "Hi Sneha, your parcel arrives this afternoon. Will someone be home?"],
      ["c", "Not before 6. Can it come later?"],
      ["a", "Done. It’s now set for 6 PM today."],
    ],
    out: "Delivery moved to 6 PM",
    brief: "Confirms delivery slots before the driver arrives.",
  },
  {
    slug: "real-estate",
    n: "Real estate",
    line: "Instant lead callbacks",
    story: "Karan asks about a 2BHK in Pune at 8:40 PM.",
    who: "Your agent, within 60 seconds of the form.",
    does: "Asks about budget and timing, then offers visit slots.",
    next: "A Sunday visit is booked, and sales gets the summary.",
    call: [
      ["a", "Hi Karan, you asked about the 2BHK in Baner. What budget are you looking at?"],
      ["c", "Around 90 lakh. Can I see it this weekend?"],
      ["a", "Sunday at 11 AM is free. I’ve booked your visit."],
    ],
    out: "Site visit booked for Sunday",
    brief: "Calls new leads back within a minute and books visits.",
  },
  {
    slug: "travel-hospitality",
    n: "Travel & hospitality",
    line: "24/7 booking and guest lines",
    story: "Neha wants a late check-out, and it’s 1 AM.",
    who: "Neha, on the hotel’s toll-free line.",
    does: "Finds her booking and adds a 2 PM check-out.",
    next: "An SMS confirmation, and the front desk sees it by morning.",
    call: [
      ["c", "Can I check out late on Sunday?"],
      ["a", "Yes, I can give you 2 PM at no charge. Shall I add it?"],
      ["c", "Perfect, thanks."],
    ],
    out: "Late check-out added",
    brief: "Handles guest calls on a toll-free line at any hour.",
  },
];

/* slab tints: one family of deep purples and steels, so the accordion reads as one object */
const TINT = ["#3B2A6E", "#2E3550", "#4A2A63", "#33304A", "#2B3A48", "#3A2F5C"];

function SlabArt({ i }: { i: number }) {
  return (
    <svg className="art" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={`ig${i}`} cx={`${30 + i * 9}%`} cy={`${70 - i * 6}%`} r="80%">
          <stop offset="0" stopColor="#B98BFF" stopOpacity=".5" />
          <stop offset=".55" stopColor="#B98BFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#ig${i})`} />
      {Array.from({ length: 14 }, (_, k) => (
        <path key={k} d={`M${-20 + k * 4} ${80 + k * 18} C 140 ${40 + k * 20}, 260 ${200 + k * 6}, 420 ${120 + k * 16}`} stroke="#fff" strokeOpacity={(0.05 + k * 0.012).toFixed(3)} fill="none" />
      ))}
    </svg>
  );
}

export function UseCases() {
  const [cur, setCur] = useState(0);
  const set = (i: number) => setCur((i + CASES.length) % CASES.length);
  const d = CASES[cur];
  return (
    <section className="ind uc2 wrap" id="industries" aria-labelledby="ind-h">
      <div className="ind-head">
        <div>
          <p className="tag">
            <i />
            Use cases
          </p>
          <h2 className="hd h2" id="ind-h">
            Built for AI calling in <em>every industry.</em>
          </h2>
          <p className="sub">Swap call-centre queues for agents that pick up on the first ring. Pick an industry to see one real call, start to finish.</p>
        </div>
        <div className="arrows">
          <button type="button" aria-label="Previous industry" onClick={() => set(cur - 1)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M10 3L5 8l5 5" />
            </svg>
          </button>
          <button type="button" aria-label="Next industry" onClick={() => set(cur + 1)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>
      <div className="ind-card">
        {["tl", "tr", "bl", "br"].map((c) => (
          <i className={`bolt ${c}`} aria-hidden="true" key={c} />
        ))}
        <div className="ind-copy" aria-live="polite" key={d.slug}>
          <span className="uc-k">
            {String(cur + 1).padStart(2, "0")} / 06 · {d.n}
          </span>
          <h3>{d.story}</h3>
          <div className="ind-flow">
            {(
              [
                ["Who calls", d.who],
                ["Agent does", d.does],
                ["What next", d.next],
              ] as const
            ).map(([k, v]) => (
              <div key={k}>
                <b>{k}</b>
                <span>{v}</span>
              </div>
            ))}
          </div>
          <div className="row">
            <a href={`/solutions/${d.slug}/`}>See {d.n.toLowerCase()} →</a>
            <a className="kbtn" href={APP}>Start free</a>
          </div>
        </div>
        <div className="acc" role="tablist" aria-label="Industries">
          {CASES.map((x, i) => (
            <div
              key={x.slug}
              className={`slab${i === cur ? " on" : ""}`}
              style={{ "--bgc": TINT[i] } as CSSProperties}
              role="tab"
              tabIndex={0}
              aria-selected={i === cur}
              aria-label={x.n}
              onClick={() => set(i)}
              onMouseEnter={() => matchMedia("(hover:hover)").matches && set(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  set(i);
                }
              }}
            >
              <SlabArt i={i} />
              <span className="vert">{x.n}</span>
              <span className="big">
                <small>What the agent does</small>
                {x.brief}
              </span>
              <span className="sl-out">
                <i>Result</i>
                {x.out}
              </span>
              <span className="lbl">
                {String(i + 1).padStart(2, "0")} · {x.n}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
