import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { APP, DOCS } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { HeroFlow } from "@/v3/home/HeroFlow";
import { Numbers } from "@/v3/home/Numbers";
import { SecHead } from "@/v3/ui";
import { type Chapter, Story } from "@/v3/home/Story";
import "@/v3/home/home.css";

export const metadata: Metadata = pageMeta({
  title: "TryVox: Telephony Infrastructure for Voice AI in India",
  description:
    "Give your AI voice agent a real Indian phone number. Numbers, SIP trunking, a Voice API, WebRTC, WhatsApp and SMS for Vapi, Retell, ElevenLabs, LiveKit, Bolna or your own code, with KYC and DLT handled.",
  path: "/",
});

const row = (k: string, v: ReactNode) => (
  <p className="sc-row" key={k}>
    <span>{k}</span>
    <span>{v}</span>
  </p>
);
const CHAPTERS: Chapter[] = [
  {
    k: "the number",
    t: "Pick a number, finish KYC once",
    p: "Search, buy and configure local, national or toll-free numbers. Business KYC is done online, and the number goes live when the check clears.",
    ui: (
      <div className="sc">
        <p className="sc-big">+91 80 4718 2290</p>
        {row("Type", "Local · Bengaluru")}
        {row("Rent", <span className="sc-tag">₹399/mo</span>)}
        {row("Business KYC", <span className="sc-tag ok">Verified</span>)}
        {row("Toll-free · National", "available")}
      </div>
    ),
  },
  {
    k: "the binding",
    t: "Bind it to your agent",
    p: "Connect the number to your Vapi, Retell, ElevenLabs, LiveKit or Bolna agent from the dashboard. No SIP setup needed, and you can switch agents without changing the number.",
    ui: (
      <div className="sc">
        <p className="sc-bind">
          <span>+91 80 •••• 2290</span>
          <i />
          <span className="us">Vapi</span>
        </p>
        {row("Agent", "support-agent")}
        {row("Binding", <span className="sc-tag ok">Live</span>)}
        <div className="sc-logos">
          {["vapi", "retell", "elevenlabs", "livekit", "bolna"].map((id) => (
            <BrandLogo key={id} id={id} size={16} onDark />
          ))}
        </div>
      </div>
    ),
  },
  {
    k: "the ring",
    t: "A caller dials, your agent answers",
    p: "The call comes in from the carrier, TryVox routes it to the agent bound to that number, and the agent picks up.",
    ui: (
      <div className="sc sc-trace">
        {[
          ["00:00.000", "INVITE", "+91 98•• ••418 → +91 80 4718 2290"],
          ["00:00.180", "180", "Ringing"],
          ["00:02.410", "200 OK", "Answered · bound to your agent"],
          ["00:02.430", "STREAM", "Audio open to your agent"],
        ].map(([t, k, v]) => (
          <p key={t}>
            <span className="t">{t}</span>
            <span className="k">{k}</span>
            <span>{v}</span>
          </p>
        ))}
      </div>
    ),
  },
  {
    k: "the conversation",
    t: "Audio flows both ways",
    p: "Live audio streams between the caller and your agent over SIP, WebRTC or WebSocket while it talks.",
    ui: (
      <div className="sc">
        <div className="sc-wave">
          {Array.from({ length: 32 }, (_, j) => (
            <b key={j} style={{ ["--j" as string]: j }} />
          ))}
        </div>
        <p className="sc-say a">Namaste! Calling from Kirana Box about your COD order. Shall we deliver tomorrow evening?</p>
        <p className="sc-say c">Haan, kal shaam ko bhej do.</p>
        <p className="sc-say a">Done. I&rsquo;ve sent the slot to your WhatsApp.</p>
      </div>
    ),
  },
  {
    k: "the follow-up",
    t: "Follow up on WhatsApp or SMS",
    p: "Send a confirmation, summary or payment link after the call from the same account, with DLT-ready SMS and one bill.",
    ui: (
      <div className="sc">
        <p className="sc-msg">
          <b>Kirana Box</b>
          Your order #48213 arrives tomorrow, 6–8 PM. Reply 1 to change the slot.
          <small>WhatsApp · delivered</small>
        </p>
        {row("Channel", "WhatsApp")}
        {row("Fallback", "DLT SMS")}
      </div>
    ),
  },
  {
    k: "the record",
    t: "See every call",
    p: "Ring, answer and hangup webhooks, recordings on request, and a clear reason when a call didn't connect.",
    ui: (
      <div className="sc sc-log">
        {[
          ["ring_url", "200"],
          ["answer_url", "VoxML"],
          ["status_callback", "200"],
          ["hangup_url", "200"],
        ].map(([k, v]) => (
          <p key={k}>
            <span>{k}</span>
            <b>{v}</b>
          </p>
        ))}
      </div>
    ),
  },
];

const i = (n: number) => ({ ["--i" as string]: n }) as CSSProperties;

/* client logos: placeholder slots until real customer logos are approved for use */
const CLIENT_SLOTS = 8;

const OUTCOMES: [string, string, string, string][] = [
  ["Same day", "Your agent takes its first call today", "Pick a number, finish KYC online and bind it to your agent. Most teams go live the same day.", "day one"],
  ["Answer rates", "More of your calls get picked up", "Your verified business name shows on caller ID, and tired numbers are rested before they lose answers.", "caller ID"],
  ["No telecom project", "Rules handled with the number", "KYC, consent and DLT are part of setting up a number, so there is nothing to run on the side.", "KYC · DLT"],
  ["One account", "Voice and messaging on one bill", "Follow a call with WhatsApp or SMS from the same account, with one balance and one invoice.", "one bill"],
];

const INTEGRATIONS: [string, string][] = [
  ["vapi", "Agent platform"],
  ["retell", "Agent platform"],
  ["elevenlabs", "Agent platform"],
  ["livekit", "Agent platform"],
  ["bolna", "Agent platform"],
  ["deepgram", "Speech"],
  ["amazon-polly", "Speech"],
  ["asterisk", "SIP / PBX"],
  ["freeswitch", "SIP / PBX"],
  ["whatsapp", "Messaging"],
  ["webhooks", "Events"],
  ["rest-api", "Your code"],
];

export default function Home() {
  return (
    <main id="top" className="home">
      {/* ---------- hero ---------- */}
      <section className="hx" aria-labelledby="hero-h">
        <div className="wrap">
          <div className="hx-copy" data-rv>
            <p className="hx-pill">
              <i aria-hidden="true" /> Telephony infrastructure for voice AI in India
            </p>
            <h1 className="h1 hx-t" id="hero-h">
              Give your voice agent <span className="hl">a real phone number.</span>
            </h1>
            <p className="lead hx-l">Numbers, SIP trunks and a Voice API for the AI agent you already built. KYC, consent and DLT are handled, so your agent can take its first call today.</p>
            <div className="btns hx-cta">
              <a className="btn" href={APP}>
                Start free
              </a>
              <a className="btn line" href="/contact/">
                Talk to sales
              </a>
            </div>
          </div>
          <div className="hx-vis" data-rv>
            <HeroFlow />
            <p className="hx-cap">One call, from the carrier through TryVox to the agent you already run</p>
          </div>
        </div>
      </section>

      {/* ---------- client ticker ---------- */}
      <section className="tk" aria-label="Customers">
        <div className="wrap tk-in">
          <p className="tk-cap">Trusted by teams building voice AI in India</p>
          <div className="tk-m">
            {/* Placeholder marks. Swap each slot for a customer's logo once it is approved for use. */}
            <ul className="tk-l">
              {[0, 1].map((r) =>
                Array.from({ length: CLIENT_SLOTS }, (_, n) => (
                  <li key={`${r}-${n}`} aria-hidden={r === 1 || undefined}>
                    <span className="tk-mk" aria-hidden="true" />
                    Client logo
                  </li>
                )),
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- 4 features ---------- */}
      <section className="sec" aria-labelledby="feat-h">
        <div className="wrap">
          <SecHead n="01" label="features" id="feat-h" lead="Four things a phone line for an AI agent needs, built into one account. Each one is set up from the dashboard.">
            Everything between the caller <span className="hl">and your agent.</span>
          </SecHead>
          <ul className="ft4" data-rv>
            <li style={i(0)}>
              <a href="/products/ai-agents/" className="ft4-c">
                <div className="ft4-w w-bind" aria-hidden="true">
                  <p className="wb-num">
                    <span className="wb-d" />
                    +91 80 4718 2290
                  </p>
                  <span className="wb-line" />
                  <ul className="wb-list">
                    {["vapi", "retell", "elevenlabs", "livekit", "bolna"].map((id, n) => (
                      <li key={id} style={i(n)}>
                        <BrandLogo id={id} size={15} />
                        <span className="wb-on">Live</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="ft4-k">Agent binding</p>
                <h3 className="ft4-t">Any agent, a few clicks</h3>
                <p className="ft4-p">Bind a number to Vapi, Retell, ElevenLabs, LiveKit or Bolna, and switch agents without changing the number.</p>
              </a>
            </li>
            <li style={i(1)}>
              <a href="/products/sip-trunking/" className="ft4-c">
                <div className="ft4-w w-sip" aria-hidden="true">
                  {[
                    ["INVITE", "sip:+918047182290@trunk.tryvox"],
                    ["100", "Trying"],
                    ["180", "Ringing"],
                    ["200", "OK · media to your stack"],
                    ["ACK", "Call up · RTP open"],
                  ].map(([k, v], n) => (
                    <p key={k} style={i(n)}>
                      <b>{k}</b>
                      <span>{v}</span>
                    </p>
                  ))}
                </div>
                <p className="ft4-k">SIP trunking</p>
                <h3 className="ft4-t">A short, direct audio path</h3>
                <p className="ft4-p">Point LiveKit, a PBX or your own SIP client at a TryVox trunk. Calls go from the carrier straight to your stack.</p>
              </a>
            </li>
            <li style={i(2)}>
              <a href="/products/number-reputation/" className="ft4-c">
                <div className="ft4-w w-cid" aria-hidden="true">
                  <div className="wc-phone">
                    <span className="wc-ring" />
                    <p className="wc-k">Incoming call</p>
                    <p className="wc-n">Kirana Box</p>
                    <p className="wc-v">
                      <i /> Verified business
                    </p>
                    <p className="wc-btns">
                      <span className="no" />
                      <span className="yes" />
                    </p>
                  </div>
                  <ul className="wc-health">
                    {[
                      ["2290", 92],
                      ["4405", 86],
                      ["8836", 61],
                    ].map(([n, v], k) => (
                      <li key={n as string} style={{ ...i(k), ["--v" as string]: `${v}%` }}>
                        <span>•• {n}</span>
                        <b />
                        <em>{(v as number) < 70 ? "resting" : "healthy"}</em>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="ft4-k">Answer rates</p>
                <h3 className="ft4-t">Calls people actually pick up</h3>
                <p className="ft4-p">Your verified business name on caller ID, health tracked per number, and tired numbers rested before they lose answers.</p>
              </a>
            </li>
            <li style={i(3)}>
              <a href="/products/compliance/" className="ft4-c">
                <div className="ft4-w w-kyc" aria-hidden="true">
                  {["Business KYC verified", "Consent recorded for campaign", "DLT template approved", "Webhook signature checked"].map((t, n) => (
                    <p key={t} style={i(n)}>
                      <i />
                      <span>{t}</span>
                      <em>{["id", "csv", "sms", "sha256"][n]}</em>
                    </p>
                  ))}
                </div>
                <p className="ft4-k">Compliance</p>
                <h3 className="ft4-t">Compliance that&rsquo;s built in</h3>
                <p className="ft4-p">Business KYC during number setup, DLT-ready SMS and consent kept with every campaign, with a record of each.</p>
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ---------- phone numbers ---------- */}
      <section className="sec" aria-labelledby="num-h">
        <div className="wrap">
          <SecHead n="02" label="phone numbers" id="num-h" lead="Search, buy and configure numbers from the dashboard. Business KYC is done online, and each number goes live when the check clears.">
            Indian numbers <span className="hl">for every kind of call.</span>
          </SecHead>
          <div data-rv>
            <Numbers />
          </div>
        </div>
      </section>

      {/* ---------- numbers ---------- */}
      <section className="sec st4" aria-label="Platform figures">
        <div className="wrap">
          <dl className="st4-g" data-rv>
            <div className="st4-px" aria-hidden="true">
              {Array.from({ length: 24 }, (_, n) => (
                <i key={n} style={i(n)} />
              ))}
            </div>
            <div>
              <dd>
                &lt;<span data-count="200">200</span>ms
              </dd>
              <dt>Response time</dt>
            </div>
            <div>
              <dd>
                <span data-count="99.9">99.9</span>%
              </dd>
              <dt>Platform uptime</dt>
            </div>
            <div>
              <dd>
                <span data-count="24">24</span>/7
              </dd>
              <dt>Support</dt>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- how it works (dark) ---------- */}
      <section className="sec dark hw2" aria-labelledby="how-h">
        <div className="wrap">
          <SecHead n="03" label="how it works" id="how-h" lead="Most teams go live the same day. Scroll through one call, from the number to the record it leaves behind.">
            Turn any agent <span className="hl">into a phone line.</span>
          </SecHead>
          <Story chapters={CHAPTERS} />
        </div>
      </section>

      {/* ---------- outcomes ---------- */}
      <section className="sec" aria-labelledby="out-h">
        <div className="wrap">
          <SecHead n="04" label="outcomes" id="out-h" lead="What changes for your team once the agent is on a real line, without a telecom project.">
            What you get <span className="hl">on day one.</span>
          </SecHead>
          <ul className="oc" data-rv>
            {OUTCOMES.map(([k, t, p, m], n) => (
              <li key={t} style={i(n)}>
                <p className="oc-k">
                  <span>0{n + 1}</span>
                  {k}
                </p>
                <h3 className="oc-t">{t}</h3>
                <p className="oc-p">{p}</p>
                <p className="oc-m">→ {m}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- integrations ---------- */}
      <section className="sec" aria-labelledby="int-h">
        <div className="wrap">
          <SecHead n="05" label="integrations" id="int-h" lead="Keep the agent platform, speech engine and SIP stack you already run. TryVox connects them to the phone network.">
            Works with <span className="hl">what you already use.</span>
          </SecHead>
          <ul className="ig" data-rv>
            {INTEGRATIONS.map(([id, k], n) => (
              <li key={id} style={i(n)}>
                <BrandLogo id={id} size={22} />
                <span>{k}</span>
              </li>
            ))}
          </ul>
          <p className="ig-more">
            <a className="tl" href="/integrations/">
              See all integrations →
            </a>
          </p>
        </div>
      </section>

      {/* ---------- CTA (dark) ---------- */}
      <section className="sec dark cta2" aria-labelledby="cta-h">
        <div className="wrap" data-rv>
          <p className="cta2-k">
            <i aria-hidden="true" /> Start free · no lock-in
          </p>
          <h2 className="h2 cta2-t" id="cta-h">
            Put your agent on a real phone line today.
          </h2>
          <p className="lead cta2-l">Pick a number, finish KYC online and bind it to your agent. Most teams take their first call the same day.</p>
          <div className="btns cta2-b">
            <a className="btn" href={APP}>
              Start free
            </a>
            <a className="btn line" href="/contact/">
              Talk to sales
            </a>
            <a className="tl" href={`${DOCS}/getting-started/quickstart`}>
              Read the quickstart ↗
            </a>
          </div>
          <ul className="cta2-ticks">
            <li>₹100 one-time setup</li>
            <li>₹399 a month per number</li>
            <li>Calls billed per minute</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
