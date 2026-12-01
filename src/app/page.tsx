import "@/styles/home.css";
import type { ReactNode } from "react";
import { Icon, LogoMark } from "@/components";
import { BrandLogo } from "@/components/BrandLogo";
import { CallClock, CodeTabs, XFaq } from "@/components/home-x";
import { CALL_CURL, CALL_NODE, CALL_PY, SIP_HEADERS } from "@/content/code";
import { APP, DOCS } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "TryVox: Telephony Infrastructure for AI Voice Agents in India",
  description:
    "Indian phone numbers, SIP trunking and a programmable Voice API for AI voice agents. Bind Vapi, Retell, ElevenLabs, LiveKit or Bolna in a few clicks. KYC, consent and DLT built in. Pay per minute.",
  path: "/",
});

const LOGOS = ["vapi", "retell", "livekit", "bolna", "elevenlabs", "deepgram"];

const CALLS: [string, string, string, boolean][] = [
  ["+91 98123 45678", "Vapi · Collections", "", true],
  ["+91 99001 22334", "Retell · Support", "Ringing", false],
  ["+91 90080 77661", "LiveKit · Bookings", "02:14", false],
  ["+91 98450 11209", "Bolna · COD confirm", "00:58", false],
];

const PRODUCTS: { icon: string; h: string; p: string; href: string }[] = [
  { icon: "phone", h: "Phone numbers", p: "Local, national and toll-free Indian numbers, with business KYC handled during setup.", href: "/products/phone-numbers/" },
  { icon: "sip", h: "SIP trunking", p: "Trunks, credentials, IP ACLs and channel limits. Or bring your own carrier.", href: "/products/sip-trunking/" },
  { icon: "wave", h: "Voice API & VoxML", p: "Place calls, run conferences and build call flows with Say, Gather, Dial and Stream.", href: "/products/voice-api/" },
  { icon: "bot", h: "AI agents", p: "Bind a number to Vapi, Retell, ElevenLabs, LiveKit or Bolna. No SIP setup needed.", href: "/products/ai-agents/" },
  { icon: "chat", h: "WhatsApp and SMS", p: "Follow up every AI call with a confirmation, summary or payment link.", href: "/products/messaging/" },
  { icon: "shield", h: "Compliance", p: "Consent records, DLT registration and verified caller IDs, built in.", href: "/products/compliance/" },
];

const STEPS: [string, string][] = [
  ["Get a number", "Search local, national or toll-free numbers and buy one in the dashboard."],
  ["Pick your agent", "Vapi, Retell, ElevenLabs, LiveKit, Bolna or your own SIP endpoint."],
  ["Connect", "The agent answers calls on that number straight away. No SIP setup."],
  ["Watch every call", "Real-time call events, recordings and webhooks for every call."],
];

const COMPARE: [string, string, string, string, string][] = [
  ["Infrastructure only, never competes with you", "y", "n", "y", "y"],
  ["Bring any agent platform", "y", "Varies", "y", "SIP only"],
  ["Indian numbers with KYC handled", "y", "y", "Limited", "y"],
  ["DLT-ready messaging", "y", "y", "Limited", "Varies"],
  ["Self-serve setup in minutes", "y", "Varies", "y", "n"],
  ["Voice, WhatsApp and SMS on one account", "y", "Varies", "y", "n"],
];
const cell = (v: string) => (v === "y" ? <span className="x-yes" aria-label="Yes" /> : v === "n" ? <span className="x-no" aria-label="No" /> : <span className="x-var">{v}</span>);

const TRUST: { icon: string; h: string; p: string }[] = [
  { icon: "id", h: "Business KYC", p: "Verification handled while you set up, so numbers go live without the back and forth." },
  { icon: "doc", h: "Consent records", p: "Keep a record of consent for every campaign your agent runs." },
  { icon: "mail", h: "DLT registration", p: "DLT-ready SMS and templates for follow-ups after every AI call." },
  { icon: "phone", h: "Verified caller IDs", p: "Caller IDs people recognise and pick up, per campaign." },
];

const FAQ: [string, string][] = [
  ["What is TryVox?", "TryVox is telephony infrastructure for voice AI. We provide phone numbers, SIP trunking, programmable voice APIs, call routing and real-time call events that connect any AI voice agent to the phone network."],
  ["Do you provide an AI voice agent?", "No. You bring your own agent, built on Vapi, Retell, ElevenLabs, LiveKit, Bolna or your own code, and we connect it to real phone calls."],
  ["Can I get Indian phone numbers for my AI agent?", "Yes. Local, national and toll-free numbers, with business KYC and India's telecom requirements handled during setup."],
  ["How do I connect TryVox to Vapi or Retell?", "Open AI Agents in the dashboard, pick your provider and click Connect number. Choose a TryVox number and an agent, confirm, and the agent answers calls on that number straight away. No SIP setup needed."],
  ["Is TryVox only for voice AI?", "No. The same account covers SIP, programmable voice, WhatsApp, SMS and alerts."],
  ["How is TryVox priced?", "A one-time ₹100 setup fee, ₹399 monthly rent and calls billed per minute, with no lock-in. See the pricing page and ask for a rate card for your volume."],
];

/** Every section opens the same way: label, heading, optional lead. */
function Head({ id, label, children, lead }: { id: string; label: string; children: ReactNode; lead?: ReactNode }) {
  return (
    <div className="x-head">
      <p className="x-label">{label}</p>
      <h2 className="x-h2" id={id}>
        {children}
      </h2>
      {lead ? <p className="x-lead">{lead}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main id="top" className="hx">
      {/* hero */}
      <section className="x-hero" aria-labelledby="x-hero-h">
        <div className="x-glow" aria-hidden="true" />
        <div className="x-wrap">
          <a className="x-chip" href="/products/ai-agents/">
            <i />
            Telephony infrastructure for voice AI
          </a>
          <h1 className="x-h1" id="x-hero-h">
            Give your agent a phone line.
          </h1>
          <p className="x-lead">Indian phone numbers, SIP trunking and calling APIs that connect any AI voice agent to real phone networks. We don&rsquo;t build agents, so we never compete with yours.</p>
          <div className="x-cta">
            <a className="x-btn" href={APP}>
              Start free
            </a>
            <a className="x-btn x-btn-2" href="/contact/">
              Book a demo
            </a>
          </div>

          <div className="x-shot" role="img" aria-label="TryVox dashboard showing live calls routed to AI agents">
            <div className="x-shot-bar" aria-hidden="true">
              <span className="x-shot-logo">
                <LogoMark />
              </span>
              <span className="x-shot-crumb">
                AI Agents <b>/</b> Live calls
              </span>
              <span className="x-tagp">4 channels active</span>
            </div>
            <div className="x-shot-body" aria-hidden="true">
              <div className="x-shot-list">
                {CALLS.map(([n, a, s, live]) => (
                  <div className={`x-row${live ? " on" : ""}`} key={n}>
                    <span className="x-dot" />
                    <span className="x-row-t">
                      {n}
                      <small>{a}</small>
                    </span>
                    <span className="x-row-s">{live ? <CallClock /> : s}</span>
                  </div>
                ))}
              </div>
              <div className="x-shot-detail">
                <div className="x-kv">
                  <span>Number</span>
                  <b>+91 80 4718 2290</b>
                </div>
                <div className="x-kv">
                  <span>Agent</span>
                  <b>Vapi · Collections</b>
                </div>
                <div className="x-kv">
                  <span>Duration</span>
                  <b>
                    <CallClock />
                  </b>
                </div>
                <div className="x-events">
                  {[
                    ["call.initiated", "0.000s"],
                    ["call.answered", "0.412s"],
                    ["agent.connected", "0.561s"],
                    ["stream.started", "0.604s"],
                  ].map(([e, t]) => (
                    <span key={e}>
                      {e}
                      <em>{t}</em>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="x-logos">
            <p>Works with the voice stack you already use</p>
            <div className="x-logo-row">
              {LOGOS.map((id) => (
                <BrandLogo id={id} size={20} onDark key={id} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* products */}
      <section className="x-sec" aria-labelledby="x-prod-h">
        <div className="x-wrap">
          <Head id="x-prod-h" label="Products" lead="Six building blocks on one account and one bill.">
            Everything your agent needs to reach a phone.
          </Head>
          <div className="x-grid x-grid-3">
            {PRODUCTS.map((p) => (
              <a className="x-card x-card-link rv" href={p.href} key={p.h}>
                <span className="x-ic">
                  <Icon name={p.icon} bare />
                </span>
                <h3>{p.h}</h3>
                <p>{p.p}</p>
                <span className="x-more">
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="x-sec" aria-labelledby="x-how-h">
        <div className="x-wrap">
          <Head id="x-how-h" label="How it works" lead="From an empty account to an agent answering real phone calls, without touching a SIP config.">
            Live in four steps.
          </Head>
          <ol className="x-grid x-grid-4 x-steps">
            {STEPS.map(([h, p], k) => (
              <li className="x-card rv" key={h}>
                <span className="x-num">0{k + 1}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* developers */}
      <section className="x-sec" id="developers" aria-labelledby="x-dev-h">
        <div className="x-wrap x-split">
          <div>
            <Head id="x-dev-h" label="Developers" lead="A REST API at api.tryvox.io with Auth ID and Auth Token, VoxML for call flows, and webhooks for every call event.">
              Your first call is a few lines away.
            </Head>
            <ul className="x-list">
              {[
                ["Quickstart", "/getting-started/quickstart"],
                ["Make a call", "/voice/make-call"],
                ["VoxML reference", "/voxml"],
                ["Webhooks", "/getting-started/webhooks"],
              ].map(([t, h]) => (
                <li key={h}>
                  <a href={DOCS + h}>
                    {t} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rv" style={{ minWidth: 0 }}>
            <CodeTabs
              tabs={[
                ["cURL", CALL_CURL],
                ["Node", CALL_NODE],
                ["Python", CALL_PY],
                ["SIP headers", SIP_HEADERS],
              ]}
              foot={
                <>
                  From <a href={`${DOCS}/voice/make-call`}>Make a call</a> and <a href={`${DOCS}/ai-agents/connect-number`}>Connect a number</a> in the docs.
                </>
              }
            />
          </div>
        </div>
      </section>

      {/* infrastructure only */}
      <section className="x-sec" aria-labelledby="x-why-h">
        <div className="x-wrap">
          <Head
            id="x-why-h"
            label="Infrastructure only"
            lead="Some telephony providers now sell their own AI agents. TryVox is only the phone layer, so agent platforms and builders can run on us without feeding a competitor."
          >
            We don&rsquo;t build agents. We connect them.
          </Head>
          <div className="x-grid x-grid-3">
            {[
              ["<200ms", "Response time"],
              ["99.9%", "Platform uptime"],
              ["24/7", "Always available"],
            ].map(([v, l]) => (
              <div className="x-card x-stat rv" key={l}>
                <strong>{v}</strong>
                <span>{l}</span>
              </div>
            ))}
          </div>
          <div className="x-card x-table rv">
            <table className="x-cmp">
              <caption className="sr-only">TryVox compared with telephony providers that sell their own AI agents, global CPaaS and local telcos</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Capability</span>
                  </th>
                  <th scope="col" className="us">
                    TryVox
                  </th>
                  <th scope="col">Telephony + own agents</th>
                  <th scope="col">Global CPaaS</th>
                  <th scope="col">Local telcos</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([label, ...v]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    <td className="us">{cell(v[0])}</td>
                    <td>{cell(v[1])}</td>
                    <td>{cell(v[2])}</td>
                    <td>{cell(v[3])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* compliance */}
      <section className="x-sec" aria-labelledby="x-tr-h">
        <div className="x-wrap">
          <Head id="x-tr-h" label="Compliance" lead="KYC, consent and DLT are handled during setup, so you can focus on your agent.">
            Built for India&rsquo;s telecom rules.
          </Head>
          <div className="x-grid x-grid-4">
            {TRUST.map((t) => (
              <div className="x-card rv" key={t.h}>
                <span className="x-ic">
                  <Icon name={t.icon} bare />
                </span>
                <h3>{t.h}</h3>
                <p>{t.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="x-sec" aria-labelledby="x-faq-h">
        <div className="x-wrap x-split x-split-top">
          <Head
            id="x-faq-h"
            label="FAQ"
            lead={
              <>
                Anything else? <a href="/contact/">Talk to us</a>.
              </>
            }
          >
            Questions, answered.
          </Head>
          <XFaq items={FAQ} />
        </div>
      </section>

      {/* CTA */}
      <section className="x-sec" aria-labelledby="x-end-h">
        <div className="x-wrap">
          <div className="x-card x-end rv">
            <div className="x-glow" aria-hidden="true" />
            <h2 className="x-h2" id="x-end-h">
              Your agent is ready. Give it a line.
            </h2>
            <p className="x-lead">Get a number, connect your agent and take your first call today. No lock-in, pay per minute.</p>
            <div className="x-cta">
              <a className="x-btn" href={APP}>
                Start free
              </a>
              <a className="x-btn x-btn-2" href="/contact/">
                Talk to us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
