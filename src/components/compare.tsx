"use client";
/* Home comparison plate. Desktop shows every column; on phones the three alternatives become tabs and
   the table shows TryVox against the one picked. */
import { useState } from "react";
import { LogoMark } from "./ui";
import { Steel } from "./kit";

const COMPARE: [string, string, string, string, string][] = [
  ["Infrastructure only, never competes with you", "y", "n", "y", "y"],
  ["Bring any agent platform", "y", "Varies", "y", "SIP only"],
  ["Indian numbers with KYC handled", "y", "y", "Limited", "y"],
  ["DLT-ready messaging", "y", "y", "Limited", "Varies"],
  ["Self-serve setup in minutes", "y", "Varies", "y", "n"],
  ["Voice, WhatsApp and SMS on one account", "y", "Varies", "y", "n"],
];
/* [heading, descriptor, short tab label] */
const COLS: [string, string, string][] = [
  ["TryVox", "Phone layer only", "TryVox"],
  ["Telephony + own AI agents", "Sells agents too", "Telcos + agents"],
  ["Global CPaaS", "Built for everywhere", "Global CPaaS"],
  ["Local telcos", "Lines, not software", "Local telcos"],
];
const cellOf = (v: string) =>
  v === "y" ? (
    <span className="cy">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>Yes
    </span>
  ) : v === "n" ? (
    <span className="cx">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 5l6 6M11 5l-6 6" /></svg>No
    </span>
  ) : (
    <span className="cp">{v}</span>
  );
const cls = (i: number) => `c3v k${i}${i === 0 ? " us" : ""}`;

export function CompareTable() {
  const [sel, setSel] = useState(1);
  const score = (i: number) => COMPARE.filter((r) => r[i + 1] === "y").length;
  return (
    <Steel className="cmp3" style={{ "--sel": sel } as React.CSSProperties}>
      <div className="c3tabs" role="tablist" aria-label="Compare TryVox with">
        <span className="c3tabs-l">TryVox vs</span>
        <div className="c3tabs-r">
          {COLS.slice(1).map(([, , t], j) => {
            const i = j + 1;
            return (
              <button type="button" role="tab" aria-selected={sel === i} aria-controls="cmp3-t" className={sel === i ? "on" : ""} onClick={() => setSel(i)} key={t}>
                {t}
                <em>
                  {score(i)}/{COMPARE.length}
                </em>
              </button>
            );
          })}
        </div>
      </div>
      <div className="cmp3-in" id="cmp3-t" data-sel={sel} role="table" aria-label="TryVox compared with telephony providers that sell their own AI agents, global CPaaS and local telcos">
        <div className="c3r c3h" role="row">
          <span className="c3l" role="columnheader">
            <span className="sr-only">Capability</span>
          </span>
          {COLS.map(([h, d], i) => (
            <span className={cls(i)} role="columnheader" key={h}>
              {i === 0 ? (
                <span className="cmp3-us">
                  <LogoMark />
                  TryVox
                </span>
              ) : (
                <b>{h}</b>
              )}
              <small>{d}</small>
            </span>
          ))}
        </div>
        {COMPARE.map(([label, ...v]) => (
          <div className="c3r" role="row" key={label}>
            <span className="c3l" role="rowheader">{label}</span>
            {v.map((x, i) => (
              <span className={cls(i)} role="cell" key={`${i}-${i === sel ? sel : 0}`}>
                {cellOf(x)}
              </span>
            ))}
          </div>
        ))}
        <div className="c3r c3f" role="row">
          <span className="c3l" role="rowheader">Score</span>
          {COLS.map(([h], i) => (
            <span className={cls(i)} role="cell" key={h}>
              <b>
                {score(i)}
                <small>/{COMPARE.length}</small>
              </b>
            </span>
          ))}
        </div>
      </div>
    </Steel>
  );
}
