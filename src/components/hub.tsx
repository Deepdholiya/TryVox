/* ---------- home: integrations. Drifting rows of logo tiles on the left (faded at the edges),
   heading, copy and two actions on the right. ---------- */
import Link from "next/link";
import type { CSSProperties } from "react";
import { DOCS, IG } from "@/content/site";
import { BrandLogo } from "./BrandLogo";

export function IntegrationHub() {
  /* one row per category, each drifting the opposite way to the one above */
  const rows = IG.map(([name, ids]) => ({ name, ids }));
  return (
    <section className="hb2 wrap" id="integrations" aria-labelledby="hb-h">
      <div className="hb2-wall" aria-hidden="true">
        {rows.map((r, i) => (
          <div className={`hb2-row${i % 2 ? " rev" : ""}`} style={{ "--d": `${46 + i * 6}s` } as CSSProperties} key={r.name}>
            <div className="hb2-track">
              {[0, 1, 2].map((k) =>
                r.ids.map((id) => (
                  <span className="hb2-t" key={`${k}${id}`}>
                    <BrandLogo id={id} size={22} />
                  </span>
                )),
              )}
            </div>
          </div>
        ))}
        {/* phones: a second row of the agent platforms only, drifting the other way */}
        <div className="hb2-row rev hb2-mo" style={{ "--d": "52s" } as CSSProperties}>
          <div className="hb2-track">
            {[0, 1, 2].map((k) =>
              [...rows[0].ids].reverse().map((id) => (
                <span className="hb2-t" key={`m${k}${id}`}>
                  <BrandLogo id={id} size={22} />
                </span>
              )),
            )}
          </div>
        </div>
      </div>
      <div className="hb2-copy">
        <p className="tag">
          <i />
          Integrations
        </p>
        <h2 className="hd h2" id="hb-h">
          Connect with everything <em>you already run.</em>
        </h2>
        <p className="sub">Your agent platform, your voice stack and your channels meet on one phone layer, with no SIP setup for the agents you already use.</p>
        <div className="cta">
          <Link className="kbtn" href="/integrations/">
            See all integrations
          </Link>
          <a className="obtn" href={`${DOCS}/ai-agents`}>
            Read the docs
          </a>
        </div>
        <ul className="hb2-cats">
          {rows.map((r) => (
            <li key={r.name}>
              <b>{r.ids.length}</b> {r.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
