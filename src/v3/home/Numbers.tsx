"use client";
/* Phone numbers: three kinds of Indian number as tabs, each showing a few example numbers the way the
   dashboard lists them. The numbers are examples with the middle digits hidden, not live inventory. */
import { useState } from "react";

type Kind = { id: string; name: string; p: string; rows: [string, string][] };

const KINDS: Kind[] = [
  {
    id: "local",
    name: "Local",
    p: "A city number your customers recognise, for support lines and callbacks.",
    rows: [
      ["+91 80 4718 2290", "Bengaluru"],
      ["+91 22 •••• 4405", "Mumbai"],
      ["+91 11 •••• 8836", "Delhi"],
      ["+91 40 •••• 1174", "Hyderabad"],
    ],
  },
  {
    id: "national",
    name: "National",
    p: "One number that works across India, for outbound campaigns and sales.",
    rows: [
      ["+91 96 •••• 4421", "All India"],
      ["+91 70 •••• 8802", "All India"],
      ["+91 88 •••• 6613", "All India"],
      ["+91 63 •••• 0457", "All India"],
    ],
  },
  {
    id: "toll-free",
    name: "Toll-free",
    p: "1800 numbers that are free for the caller, for helplines and inbound sales.",
    rows: [
      ["1800 ••• 4471", "Toll-free"],
      ["1800 ••• 1186", "Toll-free"],
      ["1800 ••• 2234", "Toll-free"],
      ["1800 ••• 6620", "Toll-free"],
    ],
  },
];

export function Numbers() {
  const [k, setK] = useState(0);
  const kind = KINDS[k];
  return (
    <div className="nm">
      <div className="nm-tabs" role="tablist" aria-label="Number type">
        {KINDS.map((x, n) => (
          <button key={x.id} role="tab" type="button" aria-selected={n === k} aria-controls="nm-panel" id={`nm-${x.id}`} onClick={() => setK(n)} className="nm-tab">
            <span className="nm-n">0{n + 1}</span>
            <span className="nm-t">{x.name}</span>
            <span className="nm-p">{x.p}</span>
          </button>
        ))}
      </div>
      <div className="nm-panel" role="tabpanel" id="nm-panel" aria-labelledby={`nm-${kind.id}`}>
        <div className="nm-bar">
          <span className="nm-search">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5 14 14" />
            </svg>
            {kind.name} numbers
          </span>
          <span className="nm-kyc">
            <i /> KYC verified
          </span>
        </div>
        <ul className="nm-rows" key={kind.id}>
          {kind.rows.map(([num, where], n) => (
            <li key={num} style={{ ["--i" as string]: n }}>
              <span className="nm-num">{num}</span>
              <span className="nm-where">{where}</span>
              <span className="nm-price">₹399/mo</span>
              <span className={`nm-buy${n === 0 ? " on" : ""}`}>{n === 0 ? "Selected" : "Select"}</span>
            </li>
          ))}
        </ul>
        <p className="nm-foot">
          <span>Example numbers</span>
          <span>₹100 one-time setup · ₹399 a month per number</span>
        </p>
      </div>
    </div>
  );
}
