/* Builds the shared product-page layout config for a solution page from its existing copy. */
import type { Solution } from "@/content/solutions";
import type { PdpConfig } from "@/components/pdp";
import { PwChat, PwEvents, PwProgress } from "@/components/pdp-widgets";

const TIMES = ["10:42:01", "10:42:03", "10:44:19", "10:44:21"];

export function solutionConfig(d: Solution): PdpConfig {
  const [u0, u1, u2] = d.uses;
  const evText = d.call.find((l) => l[0] === "ev")?.[1] ?? "Call";
  return {
    plate: { label: `${d.name} voice agent`, foot: "" },
    steps: {
      heading: <>From first call <em>to follow-up.</em></>,
      sub: "One call, from the trigger to the follow-up, with every step reported back to your system.",
      items: d.flow.map(([k, v]) => [k, `${v}.`]),
    },
    features: {
      heading: <>Where your agent <em>does the work.</em></>,
      items: [
        { h: u0.tag, p: u0.body, v: <PwChat title={u0.tag} lines={u0.lines} /> },
        { h: u1.tag, p: u1.body, v: <PwChat title={u1.tag} lines={u1.lines} /> },
        { h: u2.tag, p: u2.body, v: <PwChat title={u2.tag} lines={u2.lines} /> },
        {
          h: "Every call on record",
          p: "Every call is logged with events, records and optional recordings, so your team sees what the agent did.",
          v: <PwEvents tabs={["Call", d.name]} items={d.flow.map(([k, v], i) => [TIMES[i], k.toLowerCase(), v])} />,
        },
        {
          h: "Compliance built in",
          p: "Business KYC, consent records and DLT-ready SMS, so every call and every follow-up starts on the right side of the rules.",
          v: <PwProgress tabs={["Compliance", "Before dialling"]} done="Ready to call" items={[["Business KYC", "Verified"], ["Consent record", "On file"], ["DLT-ready SMS", "Linked"], ["Call", "Placed"]]} />,
        },
      ],
    },
    observe: {
      heading: <>See every call, <em>not just the outcome.</em></>,
      sub: "Each call reports ring, answer, status and hangup as it happens, with the outcome and the follow-up next to it.",
      points: ["Webhooks for ring, answer, status and hangup, signed with your secret", "Recordings for every call", "Call records through the API"],
      crumb: [d.name, "call_8f2a19"],
      badge: "Signed",
      log: [
        ["10:42:01", "ring", evText],
        ["10:42:03", "answer", "ai-agent"],
        ["10:44:19", "hangup", "normal clearing"],
        ["10:44:20", "outcome", d.flow[2][1]],
        ["10:44:21", "follow-up", d.flow[3][1]],
      ],
    },
    voice: {
      heading: <>Fast enough for <em>natural turn-taking.</em></>,
      sub: "Callers hang up on an agent that lags. TryVox keeps audio moving, so every call sounds human.",
      items: [
        ["<200ms", "Response time", "Audio reaches your agent fast enough for natural turn-taking."],
        ["99.9%", "Platform uptime", "Calls keep connecting on sale days and campaign peaks."],
        ["24/7", "Always available", "Your agent answers at 1 AM as well as at 1 PM."],
      ],
    },
  };
}
