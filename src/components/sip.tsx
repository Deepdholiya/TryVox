/* Sections for the SIP Trunking product page: hero plate, how it works, platform features, observability, voice AI. */
import type { CSSProperties } from "react";
import type { Product } from "@/content/products";
import { Head, Steel, Tick, pad2 } from "./kit";

const STEPS: [string, string][] = [
  ["Create the trunk", "Name it, choose inbound, outbound or both, and copy the SIP domain TryVox gives you."],
  ["Lock it down", "Add SIP credentials, an IP allow-list for your servers, or both."],
  ["Attach a number", "Buy a local, national or toll-free Indian number with online KYC and attach it to the trunk."],
  ["Point your stack", "Set LiveKit, Asterisk, FreeSWITCH or your PBX to the trunk domain and place the first call."],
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


/** Five trunk features on the dark bento used by the home platform section. */
export function SipPlatform() {
  return (
    <section className="ft4 sft" aria-labelledby="sft-h">
      <div className="wrap">
        <div className="ft4-hd">
          <p className="tag">
            <i />
            Features
          </p>
          <h2 className="hd h2" id="sft-h">
            Everything a production trunk needs, <em>in one place.</em>
          </h2>
        </div>
        <div className="ft4-grid">
          <div className="ft4-c tall c-num">
            <div className="ft4-t">
              <h3>Indian numbers on the trunk</h3>
              <p>Attach local, national and toll-free numbers, verified with online business KYC, to any trunk.</p>
            </div>
            <div className="ft4-v" aria-hidden="true">
              <div className="mk">
                <div className="mk-h">
                  <span className="pill">trunk-prod</span>
                  <span className="sl">/</span>
                  <span className="pill on">Numbers</span>
                </div>
                <div className="mk-r">
                  <span>+91 80 XXXX 2290</span>
                  <b>Local</b>
                </div>
                <div className="mk-r">
                  <span>+91 XXXX 118 400</span>
                  <b>National</b>
                </div>
                <div className="mk-r">
                  <span>1800 XXX 4410</span>
                  <b>Toll-free</b>
                </div>
                <div className="mk-r">
                  <span>Business KYC</span>
                  <b className="ok">Complete</b>
                </div>
              </div>
            </div>
          </div>

          <div className="ft4-c c-sip">
            <div className="ft4-t">
              <h3>A trunk in one form</h3>
              <p>Name it, pick inbound, outbound or both, and point your SIP client at the domain you get.</p>
            </div>
            <div className="ft4-v" aria-hidden="true">
              <pre className="term">
                <span className="dots">
                  <i />
                  <i />
                  <i />
                </span>
                {["trunk.created    trunk-prod", "direction        inbound + outbound", "domain           trunk.tryvox.io", " ", "test call        connected"].map((l, i) => (
                  <span className="tl" style={{ "--k": i } as CSSProperties} key={i}>
                    {l}
                  </span>
                ))}
                <span className="cur" />
              </pre>
            </div>
          </div>

          <div className="ft4-c c-sms">
            <div className="ft4-t">
              <h3>Access control</h3>
              <p>SIP credentials, IP allow-lists, or both. Rotate credentials without dropping a call.</p>
            </div>
            <div className="ft4-v" aria-hidden="true">
              <div className="mk">
                <div className="mk-r">
                  <span>agent-prod</span>
                  <b>Credential</b>
                </div>
                <div className="mk-r">
                  <span>203.0.113.0/28</span>
                  <b className="ok">Allowed</b>
                </div>
                <div className="mk-r">
                  <span>Everything else</span>
                  <b>Denied</b>
                </div>
              </div>
            </div>
          </div>

          <div className="ft4-c tall c-wa">
            <div className="ft4-t">
              <h3>Channel limits</h3>
              <p>Decide how many calls each trunk carries at once, so one campaign never starves another.</p>
            </div>
            <div className="ft4-v" aria-hidden="true">
              <div className="mk sch">
                <div className="mk-h">
                  <span className="pill">Channels</span>
                  <span className="sl">/</span>
                  <span className="pill on">Live</span>
                </div>
                {[["trunk-prod", 18, 30], ["trunk-campaign", 9, 12], ["trunk-staging", 1, 4]].map(([n, u, c]) => (
                  <div className="mk-r col" key={n as string}>
                    <span className="sch-l">
                      <span>{n}</span>
                      <b>
                        {u} / {c}
                      </b>
                    </span>
                    <span className="sch-b">
                      <i style={{ width: `${((u as number) / (c as number)) * 100}%` }} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ft4-c wide c-rtc">
            <div className="ft4-t">
              <h3>Bring your own carrier</h3>
              <p>Keep the carrier contract and rates you already have, use TryVox routes, or run both. TryVox handles routing and sends the same call events either way.</p>
            </div>
            <div className="ft4-v" aria-hidden="true">
              <div className="sbyoc">
                <div className="sbyoc-in">
                  <span>Your carrier</span>
                  <span>TryVox routes</span>
                </div>
                <i className="sbyoc-ln" />
                <span className="sbyoc-mid">TryVox routing + call events</span>
                <i className="sbyoc-ln" />
                <span className="sbyoc-out">Your agent or PBX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const OBS_POINTS = ["Webhooks for ring, answer, status and hangup, signed with your secret", "Recordings for every call", "Call records through the API"];
const OBS_LOG: [string, string, string][] = [
  ["10:42:01", "ring", "+91 80 XXXX 2290"],
  ["10:42:03", "answer", "trunk-prod"],
  ["10:42:03", "status", "in-progress"],
  ["10:44:19", "hangup", "normal clearing"],
  ["10:44:20", "recording", "ready"],
];

/** Observability: copy left, call event log right. */
export function SipObserve() {
  return (
    <section className="wrap sob">
      <div className="sob-c">
        <Head tag="Observability" sub="Every call through the trunk reports what happened as it happens, so you can tell a carrier problem from an agent problem.">
          See every call, <em>not just the bill.</em>
        </Head>
        <ul className="sipf-p sob-p">
          {OBS_POINTS.map((x) => (
            <li key={x}>
              <Tick />
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div className="pm sob-v" aria-hidden="true">
        <div className="pm-h">
          <span className="pm-c">
            <span>Calls</span>
            <span className="sep">›</span>
            <span>call_8f2a19</span>
          </span>
          <span className="pm-b">
            <span className="pill">Signed</span>
          </span>
        </div>
        <ol className="sob-l">
          {OBS_LOG.map(([t, e, d]) => (
            <li key={t + e}>
              <span className="t">{t}</span>
              <b>{e}</b>
              <span className="d">{d}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const VOICE: [string, string, string][] = [
  ["<200ms", "Response time", "Audio reaches your agent fast enough for natural turn-taking."],
  ["99.9%", "Platform uptime", "Calls keep connecting on sale days and campaign peaks."],
  ["24/7", "Always available", "Lines answer at 1 AM as well as at 1 PM."],
];

/** Built for voice AI: the home page figures in a row. */
export function SipVoice() {
  return (
    <section className="wrap svc">
      <Head tag="Built for voice AI" sub="A voice agent feels broken when callers talk over it. The trunk keeps audio moving so pauses sound human.">
        Fast enough for <em>natural turn-taking.</em>
      </Head>
      <ul className="mx-row svc-row">
        {VOICE.map(([v, l, d]) => (
          <li key={l}>
            <strong>{v}</strong>
            <b>{l}</b>
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
