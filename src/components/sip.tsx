/* Extra sections for the SIP Trunking product page: setup steps, how each stack connects, related products. */
import { BrandLogo } from "./BrandLogo";
import { Head, Steel, SteelCards } from "./kit";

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
      <SteelCards items={STEPS} />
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
