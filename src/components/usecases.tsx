"use client";
/* ---------- home: use cases, as a list of industries beside one real call story ---------- */
import { useState } from "react";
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
};

/* the people and companies in these stories are examples */
const CASES: Case[] = [
  {
    slug: "financial-services",
    n: "Financial services",
    line: "EMI reminders and collections",
    story: "Rahul’s EMI of ₹4,250 is due on Friday, and he hasn’t paid yet.",
    who: "Your agent calls Rahul from a local number three days before the due date.",
    does: "It reminds him of the amount, hears that his salary lands on Thursday, and records a promise to pay on Friday.",
    next: "A WhatsApp payment link reaches him before the call ends. If he asks for a person, the call moves to your team.",
    call: [
      ["a", "Hi Rahul, this is Riya from Acme Finance. Your EMI of ₹4,250 is due on Friday."],
      ["c", "My salary comes on Thursday. I’ll pay on Friday."],
      ["a", "Noted. I’ve sent the payment link to your WhatsApp."],
    ],
    out: "Promise to pay recorded",
  },
  {
    slug: "healthcare",
    n: "Healthcare",
    line: "Appointments and reminders",
    story: "Priya needs to move Thursday’s check-up because of a work trip.",
    who: "Priya calls the clinic’s number at 9 PM, after the front desk has closed.",
    does: "The agent finds her booking, offers the next open slots and moves her to Saturday at 11 AM.",
    next: "She gets an SMS confirmation now and a reminder 24 hours before the visit.",
    call: [
      ["c", "I can’t make my Thursday appointment. Can I come on the weekend?"],
      ["a", "Saturday at 11 AM is open with the same doctor. Shall I book it?"],
      ["c", "Yes, please."],
    ],
    out: "Appointment moved to Saturday",
  },
  {
    slug: "ecommerce",
    n: "E-commerce",
    line: "COD confirmation and order support",
    story: "Amit places a ₹1,899 cash-on-delivery order at midnight during a sale.",
    who: "Your agent calls Amit a few minutes later, while the order is still fresh.",
    does: "It reads back the item and the address, and Amit presses 1 to confirm.",
    next: "The order is released to ship. Orders nobody confirms never leave the warehouse.",
    call: [
      ["a", "Hi Amit, you ordered running shoes for ₹1,899, cash on delivery, to Andheri East. Press 1 to confirm."],
      ["c", "Pressed 1."],
      ["a", "Thanks. Your order ships today."],
    ],
    out: "COD order confirmed",
  },
  {
    slug: "logistics",
    n: "Logistics",
    line: "Delivery slots and masked calls",
    story: "Sneha’s parcel is out for delivery, but she won’t be home until 6 PM.",
    who: "Your agent calls Sneha before the driver reaches her area.",
    does: "She asks for an evening slot, and the agent moves the delivery to 6 PM.",
    next: "The driver app updates at once, and neither side ever sees the other’s number.",
    call: [
      ["a", "Hi Sneha, your parcel arrives this afternoon. Will someone be home?"],
      ["c", "Not before 6. Can it come later?"],
      ["a", "Done. It’s now set for 6 PM today."],
    ],
    out: "Delivery moved to 6 PM",
  },
  {
    slug: "real-estate",
    n: "Real estate",
    line: "Instant lead callbacks",
    story: "Karan fills in a form for a 2BHK in Pune at 8:40 PM.",
    who: "Your agent calls him back within 60 seconds, while he is still browsing.",
    does: "It asks about budget, location and move-in date, then offers site-visit slots.",
    next: "A visit is booked for Sunday, and your sales team gets the call summary.",
    call: [
      ["a", "Hi Karan, you asked about the 2BHK in Baner. What budget are you looking at?"],
      ["c", "Around 90 lakh. Can I see it this weekend?"],
      ["a", "Sunday at 11 AM is free. I’ve booked your visit."],
    ],
    out: "Site visit booked for Sunday",
  },
  {
    slug: "travel-hospitality",
    n: "Travel & hospitality",
    line: "24/7 booking and guest lines",
    story: "Neha wants a late check-out on Sunday, and it is 1 AM.",
    who: "Neha calls the hotel’s toll-free number, which answers at any hour.",
    does: "The agent finds her booking and adds a late check-out at 2 PM.",
    next: "She gets an SMS confirmation, and the front desk sees the change in the morning.",
    call: [
      ["c", "Can I check out late on Sunday?"],
      ["a", "Yes, I can give you 2 PM at no charge. Shall I add it?"],
      ["c", "Perfect, thanks."],
    ],
    out: "Late check-out added",
  },
];

export function UseCases() {
  const [k, setK] = useState(0);
  const c = CASES[k];
  return (
    <section className="uc wrap" id="industries" aria-labelledby="uc-h">
      <div className="uc-hd">
        <p className="tag">
          <i />
          Use cases
        </p>
        <h2 className="hd h2" id="uc-h">
          Real calls your agent can take <em>today.</em>
        </h2>
        <p className="sub">Pick an industry to see one call from start to finish: who calls, what the agent does and what happens next.</p>
      </div>

      <div className="uc-box">
        <div className="uc-list" role="tablist" aria-label="Industries">
          {CASES.map((x, i) => (
            <button
              type="button"
              role="tab"
              id={`uc-t-${x.slug}`}
              aria-selected={i === k}
              aria-controls="uc-panel"
              className={i === k ? "on" : undefined}
              onClick={() => setK(i)}
              key={x.slug}
            >
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <span className="nm">
                <b>{x.n}</b>
                <small>{x.line}</small>
              </span>
              <span className="ar" aria-hidden="true">→</span>
            </button>
          ))}
        </div>

        <div className="uc-panel" id="uc-panel" role="tabpanel" aria-labelledby={`uc-t-${c.slug}`} key={c.slug}>
          <div className="uc-top">
            <span className="uc-k">{c.n}</span>
            <span className="uc-out">{c.out}</span>
          </div>
          <p className="uc-story">{c.story}</p>
          <div className="uc-cols">
            <ol className="uc-steps">
              <li>
                <b>Who calls</b>
                <span>{c.who}</span>
              </li>
              <li>
                <b>What the agent does</b>
                <span>{c.does}</span>
              </li>
              <li>
                <b>What happens next</b>
                <span>{c.next}</span>
              </li>
            </ol>
            <div className="uc-call" aria-label="Sample call">
              <span className="uc-cl">Sample call</span>
              {c.call.map(([w, t], i) => (
                <p className={`uc-m ${w}`} key={i}>
                  <small>{w === "a" ? "Agent" : "Caller"}</small>
                  {t}
                </p>
              ))}
            </div>
          </div>
          <div className="uc-ft">
            <a href={`/solutions/${c.slug}/`}>See {c.n.toLowerCase()} →</a>
            <a className="kbtn" href={APP}>Start free</a>
          </div>
        </div>
      </div>
    </section>
  );
}
