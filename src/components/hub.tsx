/* ---------- home: integrations. Drifting rows of logo tiles on the left (faded at the edges),
   heading, copy and two actions on the right. ---------- */
import Link from "next/link";
import type { CSSProperties } from "react";
import { DOCS, IG } from "@/content/site";
import { BrandLogo } from "./BrandLogo";

export function IntegrationHub() {
  /* one row per category, each drifting the opposite way to the one above */
  const agents = IG[0][1];
  /* three rows of the agent platforms, each starting at a different logo and drifting the opposite way */
  const rows = [0, 2, 4].map((k) => [...agents.slice(k), ...agents.slice(0, k)]);
  return (
    <section className="hb2 wrap" id="integrations" aria-labelledby="hb-h">
      <div className="hb2-wall" aria-hidden="true">
        {rows.map((ids, i) => (
          <div className={`hb2-row${i % 2 ? " rev" : ""}`} style={{ "--d": `${46 + i * 6}s` } as CSSProperties} key={i}>
            <div className="hb2-track">
              {[0, 1, 2, 3].map((k) =>
                ids.map((id) => (
                  <span className="hb2-t" key={`${k}${id}`}>
                    <BrandLogo id={id} size={26} />
                  </span>
                )),
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="hb2-copy">
        <p className="tag">
          <i />
          Integrations
        </p>
        <h2 className="hd h2" id="hb-h">
          Connect with everything <em>you already run.</em>
        </h2>
        <p className="sub">Bind a TryVox number to Vapi, Retell, LiveKit, Bolna or ElevenLabs in a few clicks, with no SIP setup.</p>
        <div className="cta">
          <Link className="kbtn" href="/integrations/">
            See all integrations
          </Link>
          <a className="obtn" href={`${DOCS}/ai-agents`}>
            Read the docs
          </a>
        </div>
      </div>
    </section>
  );
}
