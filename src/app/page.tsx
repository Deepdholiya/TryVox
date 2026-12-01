import "@/styles/home.css";
import { Icon, LogoMark } from "@/components";
import { BrandLogo } from "@/components/BrandLogo";
import { CallClock, CodeTabs, Cycle, Keycap, PixelField, XFaq } from "@/components/home-x";
import { CALL_CURL, CALL_NODE, CALL_PY, SIP_HEADERS } from "@/content/code";
import { APP, DOCS } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "TryVox: Telephony Infrastructure for AI Voice Agents in India",
  description:
    "Indian phone numbers, SIP trunking and a programmable Voice API for AI voice agents. Bind Vapi, Retell, ElevenLabs, LiveKit or Bolna in a few clicks. KYC, consent and DLT built in. Pay per minute.",
  path: "/",
});

const LOGOS = ["vapi", "retell", "livekit", "bolna", "elevenlabs", "deepgram", "amazon-polly", "whatsapp", "webhooks"];

const CALLS: [string, string, string, "live" | "ring" | "done"][] = [
  ["+91 98123 45678", "Vapi · Collections", "Live", "live"],
  ["+91 99001 22334", "Retell · Support", "Ringing", "ring"],
  ["+91 90080 77661", "LiveKit · Bookings", "02:14", "done"],
  ["+91 98450 11209", "Bolna · COD confirm", "00:58", "done"],
];

const PILLARS: { icon: string; h: string; p: string; href: string }[] = [
  { icon: "phone", h: "Phone numbers", p: "Local, national and toll-free Indian numbers, with business KYC handled during setup.", href: "/products/phone-numbers/" },
  { icon: "sip", h: "SIP trunking", p: "Trunks, credentials, IP ACLs and channel limits. Or bring your own carrier.", href: "/products/sip-trunking/" },
  { icon: "wave", h: "Voice API & VoxML", p: "Place calls, run conferences and build call flows with Say, Gather, Dial and Stream.", href: "/products/voice-api/" },
  { icon: "bot", h: "AI agent binding", p: "Bind a number to Vapi, Retell, ElevenLabs, LiveKit or Bolna. No SIP setup needed.", href: "/products/ai-agents/" },
];

const STEPS: [string, string, string][] = [
  ["01", "Get a number", "Search local, national or toll-free numbers and buy one in the dashboard."],
  ["02", "Pick your agent", "Choose Vapi, Retell, ElevenLabs, LiveKit, Bolna or your own SIP endpoint."],
  ["03", "Press Connect", "The agent answers calls on that number straight away. No SIP setup needed."],
  ["04", "Watch every call", "Real-time call events, recordings and webhooks for every call."],
];

const COMPARE: [string, string, string, string, string][] = [
  ["Infrastructure only, never competes with you", "y", "n", "y", "y"],
  ["Bring any agent platform", "y", "Varies", "y", "SIP only"],
  ["Indian numbers with KYC handled", "y", "y", "Limited", "y"],
  ["DLT-ready messaging", "y", "y", "Limited", "Varies"],
  ["Self-serve setup in minutes", "y", "Varies", "y", "n"],
  ["Voice, WhatsApp and SMS on one account", "y", "Varies", "y", "n"],
];
const cell = (v: string) =>
  v === "y" ? (
    <span className="x-yes" aria-label="Yes" />
  ) : v === "n" ? (
    <span className="x-no" aria-label="No" />
  ) : (
    <span className="x-var">{v}</span>
  );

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

const BARS = [8, 14, 22, 12, 30, 18, 26, 10, 20, 34, 16, 24, 12, 28, 18, 9, 22, 14, 30, 12, 18, 26, 10, 16];

export default function Home() {
  return (
    <main id="top" className="hx">
      {/* ---------- hero ---------- */}
      <section className="x-hero" aria-labelledby="x-hero-h">
        <div className="x-beam" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="x-wrap x-hero-in">
          <a className="x-chip" href="/products/ai-agents/">
            <span className="x-chip-dot" />
            Telephony infrastructure for voice AI
            <span aria-hidden="true">→</span>
          </a>
          <h1 className="x-h1" id="x-hero-h">
            Give your agent
            <br />a phone line.
          </h1>
          <p className="x-lead">
            Indian phone numbers, SIP trunking and carrier-grade calling APIs that connect any AI voice agent to real phone networks. We don&rsquo;t build agents, so we never compete with yours.
          </p>
          <div className="x-cta">
            <a className="x-btn-glow" href={APP}>
              Start free <span aria-hidden="true">→</span>
            </a>
            <a className="x-btn-ghost" href="/contact/">Book a demo</a>
          </div>
          <ul className="x-micro" aria-label="Highlights">
            <li>No lock-in</li>
            <li>Pay per minute</li>
            <li>Live in minutes</li>
          </ul>
        </div>

        {/* console mock */}
        <div className="x-wrap">
          <div className="x-console" role="img" aria-label="TryVox dashboard showing live calls routed to AI agents">
            <aside className="x-c-side" aria-hidden="true">
              <span className="x-c-logo">
                <LogoMark />
              </span>
              {["phone", "sip", "bot", "wave", "chat", "shield"].map((n, k) => (
                <span className={`x-c-ic${k === 2 ? " on" : ""}`} key={n}>
                  <Icon name={n} bare />
                </span>
              ))}
            </aside>
            <div className="x-c-main" aria-hidden="true">
              <div className="x-c-top">
                <span className="x-c-crumb">
                  Workspace <b>/</b> AI Agents <b>/</b> <em>Live calls</em>
                </span>
                <span className="x-c-pill">
                  <i />4 channels active
                </span>
              </div>
              <div className="x-c-grid">
                <div className="x-c-list">
                  <p className="x-c-h">Calls</p>
                  {CALLS.map(([n, a, s, k]) => (
                    <div className={`x-c-row ${k}`} key={n}>
                      <span className="x-c-st" />
                      <span className="x-c-num">{n}</span>
                      <span className="x-c-ag">{a}</span>
                      <span className="x-c-t">{k === "live" ? <CallClock /> : s}</span>
                    </div>
                  ))}
                </div>
                <div className="x-c-call">
                  <div className="x-c-callhd">
                    <span>
                      <small>Inbound · +91 80 4718 2290</small>
                      Vapi agent · Collections
                    </span>
                    <span className="x-c-live">
                      <i />
                      Live <CallClock />
                    </span>
                  </div>
                  <div className="x-wave">
                    {BARS.map((h, k) => (
                      <i style={{ height: h * 2, animationDelay: `${k * 60}ms` }} key={k} />
                    ))}
                  </div>
                  <div className="x-c-events">
                    {[
                      ["call.initiated", "00:00.000"],
                      ["call.answered", "00:00.412"],
                      ["agent.connected · vapi", "00:00.561"],
                      ["stream.started", "00:00.604"],
                    ].map(([e, t]) => (
                      <span key={e}>
                        <b>{e}</b>
                        <em>{t}</em>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* logos */}
        <div className="x-wrap x-logos">
          <p>Works with the voice stack you already trust</p>
          <div className="x-marquee">
            <div className="x-mq">
              {[0, 1].map((r) =>
                LOGOS.map((id) => (
                  <span className="x-lg" aria-hidden={r ? true : undefined} key={`${r}${id}`}>
                    <BrandLogo id={id} size={22} onDark />
                  </span>
                )),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- four pillars ---------- */}
      <section className="x-sec x-wrap" aria-labelledby="x-pil-h">
        <div className="x-head rv">
          <p className="x-label">
            <i />
            The stack
          </p>
          <h2 className="x-h2" id="x-pil-h">
            Everything your agent needs to <span className="x-grad">reach a phone.</span>
          </h2>
          <p className="x-lead">Numbers, trunks, APIs and agent bindings on one account and one bill.</p>
        </div>
        <div className="x-pillars">
          {PILLARS.map((p, k) => (
            <a className="x-pill rv" href={p.href} key={p.h} style={{ transitionDelay: `${k * 70}ms` }}>
              <span className="x-ic">
                <Icon name={p.icon} bare />
              </span>
              <h3>{p.h}</h3>
              <p>{p.p}</p>
              <div className={`x-mini x-mini-${k}`} aria-hidden="true">
                {k === 0 && (
                  <>
                    <span className="x-mn-search">Search +91 80…</span>
                    <span className="x-mn-num on">
                      +91 80 4718 2290<em>Local</em>
                    </span>
                    <span className="x-mn-num">
                      1800 309 7700<em>Toll-free</em>
                    </span>
                  </>
                )}
                {k === 1 && (
                  <>
                    <span className="x-mn-big">
                      24<small>/30 channels</small>
                    </span>
                    <span className="x-mn-meter">
                      <i style={{ width: "80%" }} />
                    </span>
                    <span className="x-mn-row">
                      <em>IP ACL</em>
                      <b>3 rules</b>
                    </span>
                  </>
                )}
                {k === 2 && (
                  <code className="x-mn-code">
                    {"<Response>\n  <Say>Namaste!</Say>\n  <Stream url=\"wss://…\"/>\n</Response>"}
                  </code>
                )}
                {k === 3 && (
                  <span className="x-mn-bind">
                    <span className="x-mn-node">
                      <Icon name="phone" bare />
                    </span>
                    <span className="x-mn-line" />
                    <span className="x-mn-node ag">
                      <BrandLogo id="vapi" size={14} onDark />
                    </span>
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- statement band (pixel field) ---------- */}
      <section className="x-band" aria-labelledby="x-band-h">
        <PixelField className="x-pixels" />
        <div className="x-band-in x-wrap">
          <p className="x-label">
            <i />
            Built for production voice AI
          </p>
          <h2 className="x-band-h" id="x-band-h">
            <span>Live in minutes.</span>
            <span>
              <Cycle words={["Route every call.", "Stream every word.", "Scale every campaign."]} />
            </span>
          </h2>
          <div className="x-stats">
            <div>
              <strong>&lt;200ms</strong>
              <span>Response time</span>
            </div>
            <div>
              <strong>99.9%</strong>
              <span>Platform uptime</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Always available</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="x-sec x-wrap" id="how" aria-labelledby="x-how-h">
        <div className="x-head rv">
          <p className="x-label">
            <i />
            How it works
          </p>
          <h2 className="x-h2" id="x-how-h">
            Buy. Bind. <span className="x-grad">Call.</span>
          </h2>
          <p className="x-lead">From an empty account to an agent answering real phone calls, without touching a SIP config.</p>
        </div>
        <div className="x-bento x-bento-how">
          <div className="x-card x-steps rv">
            {STEPS.map(([n, h, p]) => (
              <div className="x-step" key={n}>
                <span className="x-step-n">{n}</span>
                <div>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="x-card x-keycard rv">
            <p className="x-card-k">One-click binding</p>
            <Keycap label="Connect" done="Agent live on +91 80 4718 2290" />
          </div>
        </div>
      </section>

      {/* ---------- developers ---------- */}
      <section className="x-sec x-wrap" id="developers" aria-labelledby="x-dev-h">
        <div className="x-dev">
          <div className="rv">
            <p className="x-label">
              <i />
              Developers
            </p>
            <h2 className="x-h2" id="x-dev-h">
              Your first call is a <span className="x-grad">few lines</span> away.
            </h2>
            <p className="x-lead">A REST API at api.tryvox.io with Auth ID and Auth Token, VoxML for call flows, and webhooks for every call event.</p>
            <div className="x-links">
              {[
                ["Quickstart", "/getting-started/quickstart"],
                ["Make a call", "/voice/make-call"],
                ["VoxML reference", "/voxml"],
                ["SIP trunking", "/sip-trunking"],
                ["AI agents", "/ai-agents"],
                ["Webhooks", "/getting-started/webhooks"],
              ].map(([t, h]) => (
                <a href={DOCS + h} key={h}>
                  {t} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className="rv x-dev-code">
            <CodeTabs
              tabs={[
                ["cURL", CALL_CURL],
                ["Node", CALL_NODE],
                ["Python", CALL_PY],
                ["Agent SIP headers", SIP_HEADERS],
              ]}
              foot={
                <>
                  Based on <a href={`${DOCS}/voice/make-call`}>Make a call</a> and <a href={`${DOCS}/ai-agents/connect-number`}>Connect a number</a> in the TryVox docs.
                </>
              }
            />
          </div>
        </div>
      </section>

      {/* ---------- big statement ---------- */}
      <section className="x-big" aria-labelledby="x-big-h">
        <span className="x-orb o1" aria-hidden="true" />
        <span className="x-orb o2" aria-hidden="true" />
        <span className="x-orb o3" aria-hidden="true" />
        <div className="x-wrap">
          <h2 className="x-big-h rv" id="x-big-h">
            <span>Your agent.</span>
            <span>Your stack.</span>
            <span>Your numbers.</span>
          </h2>
          <p className="x-lead rv">
            Some telephony providers now sell their own AI agents. TryVox is only the phone layer, so agent platforms and builders can run on us without feeding a competitor. Keep the voice stack you already trust, with no lock-in.
          </p>
        </div>
      </section>

      {/* ---------- comparison ---------- */}
      <section className="x-sec x-wrap" id="compare" aria-labelledby="x-cmp-h">
        <div className="x-head x-center rv">
          <p className="x-label">
            <i />
            How we compare
          </p>
          <h2 className="x-h2" id="x-cmp-h">
            Only the <span className="x-grad">phone layer.</span>
          </h2>
        </div>
        <div className="x-card x-cmpw rv">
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
                <th scope="col">Telephony + own AI agents</th>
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
      </section>

      {/* ---------- compliance ---------- */}
      <section className="x-sec x-wrap" id="compliance" aria-labelledby="x-tr-h">
        <div className="x-head x-center rv">
          <p className="x-label">
            <i />
            Compliance
          </p>
          <h2 className="x-h2" id="x-tr-h">
            Built for India&rsquo;s rules.
            <br />
            <span className="x-grad">At every step.</span>
          </h2>
        </div>
        <div className="x-trust">
          <div className="x-shield rv" aria-hidden="true">
            <span className="x-shield-ring" />
            <span className="x-shield-ring r2" />
            <span className="x-shield-core">
              <Icon name="shield" bare />
            </span>
          </div>
          {TRUST.map((t, k) => (
            <div className={`x-card x-tr x-tr-${k} rv`} key={t.h}>
              <span className="x-ic">
                <Icon name={t.icon} bare />
              </span>
              <h3>{t.h}</h3>
              <p>{t.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="x-sec x-wrap" id="faq" aria-labelledby="x-faq-h">
        <div className="x-faqw">
          <div className="x-head rv">
            <p className="x-label">
              <i />
              FAQ
            </p>
            <h2 className="x-h2" id="x-faq-h">
              Questions, <span className="x-grad">answered.</span>
            </h2>
            <p className="x-lead">
              Anything else? <a href="/contact/">Talk to us</a>.
            </p>
          </div>
          <XFaq items={FAQ} />
        </div>
      </section>

      {/* ---------- final CTA ---------- */}
      <section className="x-final" aria-labelledby="x-final-h">
        <div className="x-final-glow" aria-hidden="true" />
        <div className="x-wrap x-final-in">
          <div className="x-ring rv" aria-hidden="true">
            <span className="x-ring-arc" />
            <span className="x-ring-core">
              <LogoMark />
            </span>
          </div>
          <div className="rv">
            <h2 className="x-h2 x-final-h" id="x-final-h">
              Your agent is ready.
              <br />
              <span className="x-grad">Give it a line.</span>
            </h2>
            <p className="x-lead">Get a number, connect your agent and take your first call today. Live in minutes, no lock-in.</p>
            <div className="x-cta">
              <a className="x-btn-glow" href={APP}>
                Start free <span aria-hidden="true">→</span>
              </a>
              <a className="x-btn-ghost" href="/contact/">Talk to us</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
