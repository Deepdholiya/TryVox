import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { ICONS } from "@/content/icons";
import { APP, DOCS } from "@/content/site";
import { pageMeta } from "@/lib/seo";
import { Keypad3D } from "@/v3/home/Keypad3D";
import "@/v3/home/home.css";

export const metadata: Metadata = pageMeta({
  title: "TryVox: Telephony Infrastructure for Voice AI in India",
  description:
    "Give your AI voice agent a real Indian phone number. Numbers, SIP trunking, a Voice API, WebRTC, WhatsApp and SMS for Vapi, Retell, ElevenLabs, LiveKit, Bolna or your own code, with KYC and DLT handled.",
  path: "/",
});

const AGENT_LOGOS = ["vapi", "retell", "elevenlabs", "livekit", "bolna", "deepgram"];

const WAYS: { k: string; t: string; p: string; href: string; icon: string }[] = [
  { k: "No SIP setup", t: "Agent binding", p: "Connect a number to Vapi, Retell, ElevenLabs, LiveKit or Bolna from the dashboard.", href: "/products/ai-agents/", icon: "bot" },
  { k: "Any SIP stack", t: "SIP trunk", p: "Point LiveKit, a PBX or your own SIP client at a TryVox trunk.", href: "/products/sip-trunking/", icon: "sip" },
  { k: "Your own code", t: "Voice API", p: "Place and control calls with REST, VoxML and webhooks.", href: "/products/voice-api/", icon: "code" },
];

const FEATS: { k: string; t: string; p: string; href: string; icon: string }[] = [
  { k: "Media path", t: "A short, direct audio path", p: "Calls go from the carrier through TryVox straight to your agent over SIP, WebRTC or WebSocket.", href: "/products/sip-trunking/", icon: "route" },
  { k: "Agent binding", t: "Any agent, a few clicks", p: "Bind a number to Vapi, Retell, ElevenLabs, LiveKit or Bolna, and switch without changing the number.", href: "/products/ai-agents/", icon: "bot" },
  { k: "Answer rates", t: "Calls people actually pick up", p: "Your verified business name on caller ID, health tracked per number, and tired numbers rested before they lose answers.", href: "/products/number-reputation/", icon: "eye" },
  { k: "Compliance", t: "Compliance that's built in", p: "Business KYC during number setup, DLT-ready SMS and consent kept with every campaign, with a record of each.", href: "/products/compliance/", icon: "shield" },
  { k: "Visibility", t: "A reason for every call", p: "Ring, answer and hangup webhooks, recordings on request, and a clear reason when a call didn't connect.", href: "/products/voice-api/", icon: "hook" },
  { k: "One account", t: "Voice and messaging together", p: "Follow a call with WhatsApp or SMS from the same account, with one balance and one bill.", href: "/products/whatsapp/", icon: "chat" },
];

const STEPS: [string, string, string][] = [
  ["Number", "Pick a number, finish KYC once", "Search, buy and configure numbers with KYC done online."],
  ["Connect", "Bind it to your agent", "Bind the number to your Vapi, Retell, LiveKit or Bolna agent in the dashboard."],
  ["Stream", "Audio flows both ways", "Live audio flows both ways while your agent talks."],
  ["Observe", "See every call", "Webhooks, recordings and call records for every call."],
];

const RULES: [string, string, string, string][] = [
  ["Onboarding", "Business KYC, done online", "Upload your documents once. Numbers go live when the check clears.", "id"],
  ["Outbound", "Consent kept with every campaign", "Record where each contact's consent came from, next to the calls you make.", "users"],
  ["Messaging", "DLT registration for SMS", "Entity, header and template IDs on file, so messages are delivered.", "mail"],
  ["Every call", "Verified caller ID and signed webhooks", "Your business name on the screen, and events your server can trust.", "shield"],
];

const FAQ: [string, string][] = [
  ["What is TryVox?", "TryVox is telephony infrastructure for voice AI. It gives your AI agent Indian phone numbers, SIP trunks, a Voice API, WebRTC and messaging, with KYC, consent and DLT handled on one account."],
  ["Do you build AI voice agents?", "No. You bring the agent you already run on Vapi, Retell, ElevenLabs, LiveKit, Bolna or your own code. TryVox connects it to the phone network and never competes with you."],
  ["How do I connect a number to Vapi or Retell?", "Open AI Agents in the dashboard, pick your provider, choose a TryVox number and an agent, and confirm. The agent answers calls on that number straight away. No SIP setup is needed."],
  ["Can my agent make outbound calls?", "Inbound calls through agent bindings work today. Outbound calls placed by agents through bindings are in progress. You can already place outbound calls with the Voice API or a SIP trunk."],
  ["How is TryVox priced?", "A one-time ₹100 setup fee, ₹399 a month for each number and calls billed per minute, with no lock-in. For larger volumes, ask for a rate card."],
  ["Is TryVox an alternative to Exotel, Plivo or Twilio?", "For teams running AI voice agents in India, yes. TryVox puts Indian numbers, SIP trunking, a Voice API, agent bindings and DLT-ready messaging on one account."],
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

const i = (n: number) => ({ ["--i" as string]: n }) as CSSProperties;

/** A heading whose words rise in one after another. Screen readers get the plain text. */
function Words({ children, hot }: { children: string; hot?: string }) {
  const words = children.split(" ");
  const hotWords = hot ? hot.split(" ") : [];
  return (
    <>
      <span className="sr-only">
        {children}
        {hot ? ` ${hot}` : ""}
      </span>
      <span aria-hidden="true">
        {words.map((w, n) => (
          <span className="w" style={i(n)} key={n}>
            {w}{" "}
          </span>
        ))}
        {hotWords.map((w, n) => (
          <span className="w hgr" style={i(words.length + n)} key={`h${n}`}>
            {w}
            {n < hotWords.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </>
  );
}

function Head({ n, k, id, children, hot, lead }: { n: string; k: string; id: string; children: string; hot?: string; lead?: ReactNode }) {
  return (
    <header className="hh" data-rv>
      <p className="hh-k">
        <span className="hh-n">{n}</span> · {k.toLowerCase()}
      </p>
      <h2 className="hh-t" id={id}>
        <Words hot={hot}>{children}</Words>
      </h2>
      {lead && <p className="hh-l">{lead}</p>}
    </header>
  );
}

export default function Home() {
  return (
    <main id="top" className="h3d">

      {/* ---------- hero ---------- */}
      <section className="hx" aria-labelledby="hero-h">
        <div className="hx-copy" data-rv>
          <p className="pill">
            <i aria-hidden="true" /> Telephony infrastructure for voice AI <span>India</span>
          </p>
          <h1 className="hx-t" id="hero-h">
            <Words hot="real phone number.">Give your voice agent a</Words>
          </h1>
          <p className="hx-l">
            Numbers, SIP trunks and a Voice API for the AI agent you already built. KYC, consent and DLT are handled, so your agent can take its first call today.
          </p>
          <div className="hx-cta">
            <a className="b3 pri" href={APP}>
              Start free <kbd aria-hidden="true">↵</kbd>
            </a>
            <a className="b3" href="/contact/">
              Talk to sales
            </a>
          </div>
        </div>
        <Keypad3D />
      </section>

      {/* ---------- works with ---------- */}
      <section className="lg" aria-label="Works with" data-rv>
        <p>Works with the agent platform you already use</p>
        <ul>
          {AGENT_LOGOS.map((id, n) => (
            <li key={id} style={i(n)}>
              <BrandLogo id={id} size={22} onDark />
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- bring your agent ---------- */}
      <section className="sx" aria-labelledby="ways-h">
        <Head n="01" k="Bring your agent" id="ways-h" hot="One phone line." lead="Keep the agent you already built. Bind it to a number in a few clicks, point a SIP trunk at your stack, or place calls from your own code.">
          Any agent, any stack.
        </Head>
        <ul className="hway" data-rv>
          {WAYS.map((w, n) => (
            <li key={w.t} style={i(n)}>
              <a className="spot hway-c" href={w.href}>
                <span className="hway-i" aria-hidden="true">
                  {ICONS[w.icon]}
                </span>
                <span className="hway-k">{w.k}</span>
                <span className="hway-t">{w.t}</span>
                <span className="hway-p">{w.p}</span>
                <span className="hway-go" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- why: six keycaps ---------- */}
      <section className="sx" aria-labelledby="why-h">
        <Head n="02" k="Why TryVox" id="why-h" hot="AI agent needs." lead="The six things a phone line for an AI agent needs, built into one account.">
          What a phone line for an
        </Head>
        <ul className="caps" data-rv>
          {FEATS.map((f, n) => (
            <li key={f.k} style={i(n)}>
              <a className="cap3d" href={f.href}>
                <span className="cap-face">
                  <span className="cap-top">
                    <span className="cap-i" aria-hidden="true">
                      {ICONS[f.icon]}
                    </span>
                    <span className="cap-n">0{n + 1}</span>
                  </span>
                  <span className="cap-k">{f.k}</span>
                  <span className="cap-t">{f.t}</span>
                  <span className="cap-p">{f.p}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- numbers ---------- */}
      <section className="nums" aria-label="Platform figures" data-rv>
        <dl>
          <div style={i(0)}>
            <dt>Response time</dt>
            <dd>
              &lt;<span data-count="200">200</span>
              <small>ms</small>
            </dd>
          </div>
          <div style={i(1)}>
            <dt>Platform uptime</dt>
            <dd>
              <span data-count="99.9">99.9</span>
              <small>%</small>
            </dd>
          </div>
          <div style={i(2)}>
            <dt>Support</dt>
            <dd>
              <span data-count="24">24</span>/7
            </dd>
          </div>
        </dl>
      </section>

      {/* ---------- how it works ---------- */}
      <section className="sx" aria-labelledby="how-h">
        <Head n="03" k="How it works" id="how-h" hot="phone line." lead="Most teams go live the same day.">
          Turn any agent into a
        </Head>
        <ol className="hstep" data-rv>
          {STEPS.map(([k, t, p], n) => (
            <li key={k} style={i(n)}>
              <span className="st-key" aria-hidden="true">
                {n + 1}
              </span>
              <span className="st-k">{k}</span>
              <h3 className="st-t">{t}</h3>
              <p className="st-p">{p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- compliance ---------- */}
      <section className="sx" aria-labelledby="rules-h">
        <Head n="04" k="Compliance" id="rules-h" hot="handled for you." lead="KYC, consent and DLT are part of setting up a number, not a project you run on the side. Every record stays on your account if anyone asks.">
          Indian telecom rules,
        </Head>
        <ul className="rules" data-rv>
          {RULES.map(([k, t, p, icon], n) => (
            <li key={t} style={i(n)}>
              <a className="spot rule" href="/products/compliance/">
                <span className="rule-top">
                  <span className="rule-i" aria-hidden="true">
                    {ICONS[icon]}
                  </span>
                  <span className="rule-ok">
                    <i aria-hidden="true" /> {k}
                  </span>
                </span>
                <span className="rule-t">{t}</span>
                <span className="rule-p">{p}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="px-more" data-rv>
          <a className="tlk" href="/security/">
            Security at TryVox <span aria-hidden="true">→</span>
          </a>
        </p>
      </section>

      {/* ---------- lead band ---------- */}
      <section className="lead3" aria-labelledby="lead-h">
        <div className="lead3-in spot" data-rv>
          <div>
            <h2 className="lead3-t" id="lead-h">
              See what TryVox would connect for your agent.
            </h2>
            <p className="lead3-l">Tell us where your agent runs and how many minutes you expect. We&rsquo;ll come back with numbers, a trunk plan and a rate card.</p>
          </div>
          <div className="lead3-f">
            <a className="b3 pri" href="mailto:team@tryvox.io?subject=Rate%20card%20request">
              Get a rate card <kbd aria-hidden="true">↵</kbd>
            </a>
            <a className="b3" href="mailto:team@tryvox.io?subject=Demo%20request">
              Book a demo
            </a>
          </div>
        </div>
      </section>

      {/* ---------- pricing ---------- */}
      <section className="sx" aria-labelledby="price-h">
        <Head n="05" k="Pricing" id="price-h" hot="pay per minute." lead="Simple to start, with rate cards for volume. Voice and messaging land on the same bill.">
          Pay for the line, then
        </Head>
        <div className="px" data-rv>
          {[
            ["Setup", "₹100", "one time", "Business KYC and your first number."],
            ["Number rent", "₹399", "/ month", "Local, national or toll-free."],
            ["Calls", "Per min", "on one bill", "Rate cards for volume."],
          ].map(([k, v, u, p], n) => (
            <div className="spot px-c" key={k} style={i(n)}>
              <span className="px-k">{k}</span>
              <span className="px-v">
                {v}
                <small>{u}</small>
              </span>
              <span className="px-p">{p}</span>
            </div>
          ))}
        </div>
        <p className="px-more" data-rv>
          <a className="tlk" href="/pricing/">
            See full pricing <span aria-hidden="true">→</span>
          </a>
          <span>No lock-in</span>
        </p>
      </section>

      {/* ---------- faq ---------- */}
      <section className="sx fq" aria-labelledby="faq-h">
        <Head n="06" k="FAQ" id="faq-h">
          Questions teams ask before they switch.
        </Head>
        <div className="fq-l" data-rv>
          {FAQ.map(([q, a], n) => (
            <details key={q} style={i(n)}>
              <summary>
                {q}
                <i aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
          <p className="fq-m">
            Something else? Write to <a href="mailto:team@tryvox.io">team@tryvox.io</a>
          </p>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD).replace(/</g, "\\u003c") }} />
      </section>

      {/* ---------- closing ---------- */}
      <section className="end" aria-labelledby="end-h">
        <div className="end-glow" aria-hidden="true" />
        <h2 className="end-t" id="end-h" data-rv>
          <Words hot="phone line today.">Put your agent on a real</Words>
        </h2>
        <p className="end-l" data-rv>
          Pick a number, finish KYC online and bind it to your agent. Most teams take their first call the same day.
        </p>
        <div className="end-cta" data-rv>
          <a className="bigkey" href={APP}>
            <span className="bigkey-face">
              <span className="bigkey-k">Start free</span>
              <kbd aria-hidden="true">↵</kbd>
            </span>
          </a>
          <div className="end-links">
            <a className="tlk" href="/contact/">
              Talk to sales <span aria-hidden="true">→</span>
            </a>
            <a className="tlk" href={`${DOCS}/getting-started/quickstart`}>
              Read the quickstart <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <ul className="end-ticks" data-rv>
          <li>₹100 one-time setup</li>
          <li>₹399 a month per number</li>
          <li>No lock-in</li>
        </ul>
      </section>
    </main>
  );
}
