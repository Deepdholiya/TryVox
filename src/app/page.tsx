import { Faq, HeroFx } from "@/components";
import { LogoMark } from "@/components/ui";
import { BrandLogo } from "@/components/BrandLogo";
import { HeroRig } from "@/components/home";
import { HowItWorks } from "@/components/how";
import { UseCases } from "@/components/usecases";
import { PhoneNumbers } from "@/components/numbers";
import { Features } from "@/components/features";
import type { CSSProperties } from "react";
import { APP, type QA } from "@/content/site";
import { IntegrationHub } from "@/components/hub";
import { Steel } from "@/components/kit";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "TryVox: Telephony Infrastructure for AI Voice Agents in India",
  description:
    "Indian phone numbers, SIP trunking and a programmable Voice API for AI voice agents. Bind Vapi, Retell, ElevenLabs, LiveKit or Bolna in a few clicks. KYC, consent and DLT built in. Pay per minute.",
  path: "/",
});

const HERO_LINES = ["Indian numbers for any voice agent.", "Give your agent a phone line."];

const METRICS: [string, string, string][] = [
  ["<200ms", "Response time", "Audio reaches your agent fast enough for natural turn-taking."],
  ["99.9%", "Platform uptime", "Calls keep connecting on sale days and campaign peaks."],
  ["24/7", "Always available", "Lines answer at 1 AM as well as at 1 PM."],
  ["5", "Agent platforms", "Vapi, Retell, ElevenLabs, LiveKit and Bolna, bound in one click."],
];

const MQ = ["vapi", "retell", "livekit", "bolna", "elevenlabs", "deepgram", "amazon-polly", "whatsapp", "webhooks"];

const COMPARE: [string, string, string, string, string][] = [
  ["Infrastructure only, never competes with you", "y", "n", "y", "y"],
  ["Bring any agent platform", "y", "Varies", "y", "SIP only"],
  ["Indian numbers with KYC handled", "y", "y", "Limited", "y"],
  ["DLT-ready messaging", "y", "y", "Limited", "Varies"],
  ["Self-serve setup in minutes", "y", "Varies", "y", "n"],
  ["Voice, WhatsApp and SMS on one account", "y", "Varies", "y", "n"],
];
const COLS: [string, string][] = [
  ["TryVox", "Phone layer only"],
  ["Telephony + own AI agents", "Sells agents too"],
  ["Global CPaaS", "Built for everywhere"],
  ["Local telcos", "Lines, not software"],
];
const cellOf = (v: string) => (v === "y" ? <span className="cy"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" /></svg>Yes</span> : v === "n" ? <span className="cx"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 5l6 6M11 5l-6 6" /></svg>No</span> : <span className="cp">{v}</span>);

const FAQ: QA[] = [
  ["What is TryVox?", "TryVox is telephony infrastructure for voice AI. We provide phone numbers, SIP trunking, programmable voice APIs, call routing and real-time call events that connect any AI voice agent to the phone network."],
  ["Do you provide an AI voice agent?", "No. You bring your own agent, built on Vapi, Retell, ElevenLabs, LiveKit, Bolna or your own code, and we connect it to real phone calls."],
  ["Can I get Indian phone numbers for my AI agent?", "Yes. Local, national and toll-free numbers, with business KYC and India's telecom requirements handled during setup."],
  ["How do I connect TryVox to Vapi or Retell?", "Open AI Agents in the dashboard, pick your provider and click Connect number. Choose a TryVox number and an agent, confirm, and the agent answers calls on that number straight away. No SIP setup needed."],
  ["Is TryVox only for voice AI?", "No. The same account covers SIP, programmable voice, WhatsApp, SMS and alerts."],
  ["How is TryVox priced?", "A one-time ₹100 setup fee, ₹399 monthly rent and calls billed per minute, with no lock-in. The pricing page has an estimator, and you can ask for a rate card for your volume."],
  ["Is TryVox an alternative to Exotel, Plivo or Twilio for voice AI?", "Yes, for teams running AI voice agents in India. TryVox puts Indian numbers, SIP trunking, a Voice API, agent bindings and DLT-ready messaging on one account, and never sells its own agents."],
];

export default function Home() {
  return (
    <main id="top">
      {/* ---------- hero ---------- */}
      <div className="th hsky hv" id="hsky">
        <HeroFx variant="globe" three={false} />
        <section className="hero wrap" aria-labelledby="hero-h">
          <p className="tag hv-tag">
            <i />
            Telephony infrastructure for Voice AI
          </p>
          <h1 className="hd h1 hv-h" id="hero-h">
            {HERO_LINES.map((l, i) => (
              <span className={`ln${i < HERO_LINES.length - 1 ? " dim" : ""}`} style={{ "--i": i } as CSSProperties} key={l}>
                {l}
              </span>
            ))}
          </h1>
          <div className="hv-cta">
            <a className="hvb w" href={APP}>Start free</a>
            <a className="hvb g" href="/contact/">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
              </svg>
              Book a demo
            </a>
          </div>
          <HeroRig />
        </section>
      </div>

      {/* ---------- partners ---------- */}
      <section className="logos wrap" id="works" aria-label="Works with the voice stack you already trust">
        <div className="row">
          <div className="marquee">
            <div className="mq">
              {[0, 1].map((r) =>
                MQ.map((id) => (
                  <span className="it" aria-hidden={r ? true : undefined} key={`${r}${id}`}>
                    <BrandLogo id={id} size={24} />
                  </span>
                )),
              )}
            </div>
          </div>
        </div>
      </section>

      <PhoneNumbers />
      <Features />

      {/* ---------- key metrics ---------- */}
      <section className="mx wrap" aria-label="TryVox in numbers">
        <ul className="mx-row">
          {METRICS.map(([v, l, d]) => (
            <li key={l}>
              <strong>{v}</strong>
              <b>{l}</b>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      <UseCases />
      <HowItWorks />

      {/* ---------- comparison ---------- */}
      <section className="wrap cmp2" id="compare" aria-labelledby="cmp-h">
        <div className="cmp2-hd">
          <p className="tag">
            <i />
            How we compare
          </p>
          <h2 className="hd h2" id="cmp-h">
            Only the phone layer, <em>never your competitor.</em>
          </h2>
          <p className="sub">Some telephony providers now sell their own AI agents. TryVox only connects yours, so you keep the voice stack you trust, with no lock-in.</p>
        </div>
        <Steel className="cmp3">
          <div className="cmp3-in" role="table" aria-label="TryVox compared with telephony providers that sell their own AI agents, global CPaaS and local telcos">
            <div className="c3r c3h" role="row">
              <span className="c3l" role="columnheader">
                <span className="sr-only">Capability</span>
              </span>
              {COLS.map(([h, d], i) => (
                <span className={`c3v${i === 0 ? " us" : ""}`} role="columnheader" key={h}>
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
                  <span className={`c3v${i === 0 ? " us" : ""}`} role="cell" data-h={COLS[i][0]} key={i}>
                    {cellOf(x)}
                  </span>
                ))}
              </div>
            ))}
            <div className="c3r c3f" role="row">
              <span className="c3l" role="rowheader">Score</span>
              {COLS.map(([h], i) => {
                const n = COMPARE.filter((r) => r[i + 1] === "y").length;
                return (
                  <span className={`c3v${i === 0 ? " us" : ""}`} role="cell" key={h}>
                    <b>
                      {n}
                      <small>/{COMPARE.length}</small>
                    </b>
                  </span>
                );
              })}
            </div>
          </div>
        </Steel>
      </section>

      <IntegrationHub />

      <Faq items={FAQ} />
    </main>
  );
}
