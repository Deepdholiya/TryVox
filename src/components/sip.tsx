/* Extra sections for the SIP Trunking product page: setup steps, how each stack connects, related products. */
import { BrandLogo } from "./BrandLogo";
import type { CSSProperties } from "react";
import type { Product } from "@/content/products";
import { Head, Steel, Tick, pad2, type Row } from "./kit";

const STEPS: [string, string][] = [
  ["Create the trunk", "Name it, choose inbound, outbound or both, and copy the SIP domain TryVox gives you."],
  ["Lock it down", "Add SIP credentials, an IP allow-list for your servers, or both."],
  ["Attach a number", "Buy a local, national or toll-free Indian number with online KYC and attach it to the trunk."],
  ["Point your stack", "Set LiveKit, Asterisk, FreeSWITCH or your PBX to the trunk domain and place the first call."],
];

const STACKS: [string[], string, string][] = [
  [["vapi", "retell", "elevenlabs", "bolna"], "Number binding", "Pick the platform and bind a number in a few clicks. No trunk or SIP setup needed."],
  [["livekit"], "SIP trunk", "Point LiveKit at your trunk domain and sign in with the trunk credentials."],
  [["asterisk", "freeswitch"], "SIP trunk", "Add TryVox as a SIP provider, then use credentials, an IP allow-list or both."],
  [["any-sip-pbx"], "SIP trunk", "Connect like any SIP provider. Extensions and call flows stay as they are."],
  [["sip-byoc"], "Bring Your Own Carrier", "Keep your carrier's routes and rates. TryVox adds routing and call events on top."],
];

const RELATED: [string, string, string][] = [
  ["Phone Numbers", "Local, national and toll-free Indian numbers to attach to your trunk.", "/products/phone-numbers/"],
  ["Voice API", "Place and control calls with REST and get webhooks at every stage.", "/products/voice-api/"],
  ["Compliance", "Business KYC, consent records and DLT registration, built in.", "/products/compliance/"],
];

export function SipSteps() {
  return (
    <section className="wrap sipst">
      <Head tag="How it works" sub="No tickets and no email back and forth. Your first call over your own SIP stack takes minutes.">
        Four steps to <em>a live trunk.</em>
      </Head>
      <ol className="sipst-l">
        {STEPS.map(([t, b], i) => (
          <li key={t}>
            <span className="sipst-n">{pad2(i + 1)}</span>
            <h3>{t}</h3>
            <p>{b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function SipStacks() {
  return (
    <section className="wrap sipsk">
      <Head tag="Works with your stack" sub="Hosted agent platforms skip SIP entirely. Everything else connects over a trunk.">
        How each stack <em>connects.</em>
      </Head>
      <Steel className="sipsk-s">
        <div className="sipsk-in" role="table" aria-label="How each voice stack connects to TryVox">
          <div className="sk-r sk-h" role="row">
            <span role="columnheader">Stack</span>
            <span role="columnheader">Connects by</span>
            <span role="columnheader">What you set up</span>
          </div>
          {STACKS.map(([ids, by, what]) => (
            <div className="sk-r" role="row" key={ids.join()}>
              <span className="sk-l" role="cell">
                {ids.map((id) => (
                  <BrandLogo id={id} size={20} key={id} />
                ))}
              </span>
              <span className="sk-b" role="cell">
                <i className={by === "Number binding" ? "g" : ""} />
                {by}
              </span>
              <span className="sk-w" role="cell">{what}</span>
            </div>
          ))}
        </div>
      </Steel>
      <div className="sipre">
        {RELATED.map(([t, b, h]) => (
          <a className="sipre-a" href={h} key={t}>
            <b>{t}</b>
            <span>{b}</span>
            <em aria-hidden="true">→</em>
          </a>
        ))}
      </div>
    </section>
  );
}

/** Feature grid: two wide cards, then three narrow ones. Copy sits on top, the product visual below. */
export function SipFeatures({ rows }: { rows: Row[] }) {
  return (
    <section className="wrap sipf">
      <Head tag="What you get" sub="Everything a production trunk needs, in one account.">
        Built for agents <em>that take real calls.</em>
      </Head>
      <div className="sipf-g">
        {rows.map((r, i) => (
          <article className={`sipf-c${i < 2 ? " w" : ""}`} key={i}>
            <div className="sipf-t">
              <p className="tag">
                <i />
                {r.tag}
              </p>
              <h3 className="hd">{r.heading}</h3>
              <p className="sipf-b">{r.body}</p>
              {r.points && r.points.length > 0 && (
                <ul className="sipf-p">
                  {r.points.map((x) => (
                    <li key={x}>
                      <Tick />
                      {x}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="sipf-v">{r.visual}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Hero visual: the call path through a trunk, on a steel plate. */
export function SipHeroPlate({ d }: { d: Product }) {
  return (
    <Steel className="shp">
      <div className="ihp-g">
        <div className="ihp-hd">
          <span>trunk-prod</span>
          <small>
            <i /> Live
          </small>
        </div>
        <ol className="ihp-l">
          {d.layers.map((l, i) => (
            <li key={l} style={{ "--i": i } as CSSProperties}>
              <span className="n">{pad2(i + 1)}</span>
              <b>{l}</b>
              <small>{d.layerNotes[i]}</small>
            </li>
          ))}
        </ol>
        <p className="ihp-ft">Inbound + outbound · one trunk</p>
      </div>
    </Steel>
  );
}

/** Three short facts under the hero buttons. */
export function SipHeroFacts({ d }: { d: Product }) {
  return (
    <dl className="shf">
      {d.results.map(([l, v]) => (
        <div key={l}>
          <dt>{l}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
