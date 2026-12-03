/* Per-product copy for the shared product page layout (src/components/pdp.tsx).
   Only claims already on the site: product copy in products.tsx and the home page figures. */
import { RtcWidget, WaChat, type PdpConfig } from "@/components/pdp";
import { PwCallBtn, PwEvents, PwFallback, PwFlow, PwGate, PwInbox, PwMeter, PwProgress, PwRcs, PwRing, PwSearch, PwStack, PwTerm } from "@/components/pdp-widgets";

const VOICE_FIGS = (a: string, b: string, c: string): [string, string, string][] => [
  ["<200ms", "Response time", a],
  ["99.9%", "Platform uptime", b],
  ["24/7", "Always available", c],
];

const CALL_LOG: [string, string, string][] = [
  ["10:42:01", "ring", "+91 80 XXXX 2290"],
  ["10:42:03", "answer", "trunk-prod"],
  ["10:42:03", "status", "in-progress"],
  ["10:44:19", "hangup", "normal clearing"],
  ["10:44:20", "recording", "ready"],
];

export const PDP: Record<string, PdpConfig> = {
  "sip-trunking": {
    plate: { label: "trunk-prod", foot: "Inbound + outbound · one trunk" },
    steps: {
      heading: <>Four steps to <em>a live trunk.</em></>,
      sub: "No tickets and no email back and forth. Your first call over your own SIP stack takes minutes.",
      items: [
        ["Create the trunk", "Name it, choose inbound, outbound or both, and copy the SIP domain TryVox gives you."],
        ["Lock it down", "Add SIP credentials, an IP allow-list for your servers, or both."],
        ["Attach a number", "Buy a local, national or toll-free Indian number with online KYC and attach it to the trunk."],
        ["Point your stack", "Set LiveKit, Asterisk, FreeSWITCH or your PBX to the trunk domain and place the first call."],
      ],
    },
    features: {
      heading: <>Everything a production trunk needs, <em>in one place.</em></>,
      items: [
        {
          h: "Indian numbers on the trunk",
          p: "Attach local, national and toll-free numbers, verified with online business KYC, to any trunk.",
          v: <PwStack tabs={["trunk-prod", "Numbers"]} rows={[["+91 80 XXXX 2290", "Local", "Attached"], ["+91 XXXX 118 400", "National", "Attached"], ["1800 XXX 4410", "Toll-free", "Attached"], ["Business KYC", "Pending", "Complete"]]} />,
        },
        {
          h: "A trunk in one form",
          p: "Name it, pick inbound, outbound or both, and point your SIP client at the domain you get.",
          v: <PwTerm lines={["trunk.created    trunk-prod", "direction        inbound + outbound", "domain           trunk.tryvox.io", "test call        connected"]} />,
        },
        {
          h: "Access control",
          p: "SIP credentials, IP allow-lists, or both. Rotate credentials without dropping a call.",
          v: <PwGate rows={[["203.0.113.4 · agent-prod", true], ["198.51.100.23", false], ["203.0.113.9 · agent-prod", true], ["192.0.2.77", false], ["203.0.113.12 · agent-prod", true]]} />,
        },
        {
          h: "Channel limits",
          p: "Decide how many calls each trunk carries at once, so one campaign never starves another.",
          v: <PwMeter tabs={["Channels", "trunks"]} rows={[["trunk-prod", 18, 30], ["trunk-campaign", 9, 12], ["trunk-staging", 1, 4]]} />,
        },
        {
          h: "Bring your own carrier",
          p: "Keep the carrier contract and rates you already have, use TryVox routes, or run both. TryVox handles routing and sends the same call events either way.",
          v: <PwFlow from={["Your carrier", "TryVox routes"]} mid="TryVox routing" to={["Your agent or PBX"]} />,
        },
      ],
    },
    observe: {
      heading: <>See every call, <em>not just the bill.</em></>,
      sub: "Every call through the trunk reports what happened as it happens, so you can tell a carrier problem from an agent problem.",
      points: ["Webhooks for ring, answer, status and hangup, signed with your secret", "Recordings for every call", "Call records through the API"],
      crumb: ["Calls", "call_8f2a19"],
      badge: "Signed",
      log: CALL_LOG,
    },
    voice: {
      heading: <>Fast enough for <em>natural turn-taking.</em></>,
      sub: "A voice agent feels broken when callers talk over it. The trunk keeps audio moving so pauses sound human.",
      items: VOICE_FIGS("Audio reaches your agent fast enough for natural turn-taking.", "Calls keep connecting on sale days and campaign peaks.", "Lines answer at 1 AM as well as at 1 PM."),
    },
  },

  "phone-numbers": {
    plate: { label: "+91 numbers", foot: "Local · national · toll-free" },
    steps: {
      heading: <>From search to <em>a live line.</em></>,
      sub: "Search, verify and route a number in minutes once business KYC is complete. No carrier tickets.",
      items: [
        ["Search", "Look up numbers by city or type, local, national or toll-free, in the dashboard or the Numbers API."],
        ["Verify online", "Complete business KYC online, once, the way India's telecom rules require."],
        ["Buy the number", "Buy it from the dashboard or the API. It goes live as soon as you're verified."],
        ["Route it", "Send it to your AI agent, a SIP trunk or a VoxML call flow, and change that any time."],
      ],
    },
    features: {
      heading: <>Every Indian line your agent needs, <em>in one place.</em></>,
      items: [
        {
          h: "Local, national and toll-free",
          p: "Search by city or number type and buy instantly, for every kind of Indian voice line.",
          v: <PwSearch tabs={["Numbers", "Search"]} query="Mumbai · local" rows={[["+91 22 XXXX 4471", "Local"], ["+91 22 XXXX 5180", "Local"], ["+91 22 XXXX 7702", "Local"]]} />,
        },
        {
          h: "Dashboard or API",
          p: "Buy and list numbers from the dashboard, or script it with the Numbers API and HTTP Basic auth.",
          v: <PwTerm lines={["curl -u $AUTH_ID:$AUTH_TOKEN \\", "  api.tryvox.io/v1/account/", "  $AUTH_ID/numbers", "200 OK"]} />,
        },
        {
          h: "Business KYC, online",
          p: "Verify your business once and see the status in the dashboard. No documents over email.",
          v: <PwProgress tabs={["Compliance", "Business KYC"]} done="Verified" items={[["Business details", "Submitted"], ["Documents", "Uploaded"], ["Review", "Complete"], ["Numbers", "Live"]]} />,
        },
        {
          h: "A line for every campaign",
          p: "Give every region, brand or campaign its own number, and release the numbers you no longer need.",
          v: <PwStack tabs={["Numbers", "Lines"]} rows={[["Mumbai support", "Local"], ["North India sales", "National"], ["Helpline", "Toll-free"], ["Old campaign", "Active", "Released"]]} />,
        },
        {
          h: "Point any number anywhere",
          p: "Bind a number to Vapi, Retell, ElevenLabs, LiveKit or Bolna, route it to a SIP trunk, or run your own answer_url. Switch whenever you like, with no carrier ticket and no downtime.",
          v: <PwFlow from={["+91 number"]} mid="TryVox routing" to={["AI agent", "SIP trunk", "VoxML flow"]} />,
        },
      ],
    },
    observe: {
      heading: <>See every call <em>on every number.</em></>,
      sub: "Each call on your numbers reports ring, answer, status and hangup as it happens, with a recording and a call record next to it.",
      points: ["Webhooks for ring, answer, status and hangup, signed with your secret", "Recordings for every call", "Call records through the API"],
      crumb: ["Numbers", "+91 80 XXXX 2290"],
      badge: "Signed",
      log: [
        ["10:42:01", "ring", "+91 98XXX XX678"],
        ["10:42:02", "answer", "ai-agent"],
        ["10:42:02", "status", "in-progress"],
        ["10:44:19", "hangup", "normal clearing"],
        ["10:44:20", "recording", "ready"],
      ],
    },
    voice: {
      heading: <>A number your agent <em>can answer fast.</em></>,
      sub: "Callers hang up on an agent that lags. Calls on TryVox numbers reach your agent fast enough to sound human.",
      items: VOICE_FIGS("Audio reaches your agent fast enough for natural turn-taking.", "Your numbers keep answering on sale days and campaign peaks.", "Lines answer at 1 AM as well as at 1 PM."),
    },
  },

  "voice-api": {
    plate: { label: "api.tryvox.io", foot: "REST · webhooks · VoxML" },
    steps: {
      heading: <>Four steps to <em>your first call.</em></>,
      sub: "One REST API, HTTP Basic auth and a webhook at every stage. Nothing else to manage.",
      items: [
        ["Get your keys", "Copy your Auth ID and Auth Token from the dashboard. Every request uses HTTP Basic auth."],
        ["Place the call", "POST from, to and answer_url. TryVox replies 201 with status queued."],
        ["Answer with VoxML", "When the call is answered, return VoxML verbs from your answer_url and TryVox runs them."],
        ["Follow every stage", "Ring, answer, status and hangup callbacks reach your endpoint as they happen."],
      ],
    },
    features: {
      heading: <>Everything a programmable call needs, <em>in one API.</em></>,
      items: [
        {
          h: "One request starts the call",
          p: "POST from, to and answer_url, and set ring_timeout and time_limit per call. Place calls one by one or in bulk on the same endpoint.",
          v: <PwTerm lines={["POST /v1/voice/accounts/{id}/calls", "  from        +918047182290", "  to          +919812345678", "  answer_url  example.com/answer", "201 Created  status: queued"]} />,
        },
        {
          h: "Webhooks at every stage",
          p: "ring_url, answer_url, hangup_url and status_callback_url, signed with your webhook secret.",
          v: <PwEvents tabs={["Webhooks", "call_8f2a19"]} badge="Signed" items={[["10:42:01", "ring", "ring_url"], ["10:42:03", "answer", "answer_url"], ["10:42:03", "status", "status_callback_url"], ["10:44:19", "hangup", "hangup_url"]]} />,
        },
        {
          h: "HTTP Basic auth",
          p: "Your Auth ID is the username and your Auth Token is the password. Both are in the dashboard.",
          v: <PwProgress tabs={["Auth", "HTTP Basic"]} done="201 Created" items={[["Username", "Auth ID"], ["Password", "Auth Token"], ["POST /calls", "Authorized"]]} />,
        },
        {
          h: "Call flows in VoxML",
          p: "Say, Play and Gather for menus, Dial and Conference to bring people in, Record to keep the call.",
          v: <PwStack tabs={["answer_url", "VoxML"]} rows={[["<Say>", "Greeting"], ["<Gather>", "Menu input"], ["<Dial>", "Bring people in"], ["<Conference>", "Many callers"], ["<Record>", "Keep the call"]]} />,
        },
        {
          h: "Stream audio to your agent",
          p: "The Stream verb sends live call audio to your agent, so your own code decides what happens next on the call.",
          v: <PwFlow from={["Phone network"]} mid="VoxML <Stream>" to={["Your agent"]} />,
        },
      ],
    },
    observe: {
      heading: <>Every stage, <em>in your system.</em></>,
      sub: "Callbacks reach your endpoint as the call moves, signed with your webhook secret. Recordings and call records are one request away.",
      points: ["Ring, answer, status and hangup callbacks", "Signed with your webhook_secret", "Record calls and fetch recordings through the API"],
      crumb: ["Calls", "request_uuid"],
      badge: "Signed",
      log: [
        ["10:42:00", "queued", "201 Created"],
        ["10:42:01", "ring", "ring_url"],
        ["10:42:03", "answer", "answer_url → VoxML"],
        ["10:44:19", "hangup", "hangup_url"],
        ["10:44:20", "recording", "ready"],
      ],
    },
    voice: {
      heading: <>Built for agents <em>that talk back.</em></>,
      sub: "Stream live audio to your agent and keep the conversation moving, so pauses sound human.",
      items: VOICE_FIGS("Audio reaches your agent fast enough for natural turn-taking.", "Your API calls keep connecting on sale days and campaign peaks.", "Place and take calls at 1 AM as well as at 1 PM."),
    },
  },

  webrtc: {
    plate: { label: "browser call", foot: "Web · app · phone · one routing layer" },
    steps: {
      heading: <>From a web page <em>to your agent.</em></>,
      sub: "Browser calls use the same routing, agents and call events as your phone numbers, so there is nothing new to manage.",
      items: [
        ["Add a call button", "Put calling on a web page or inside your app. Customers need no phone or softphone."],
        ["Pick the route", "Send browser calls to an AI agent, a SIP trunk or a call flow, the same as a phone number."],
        ["Customers talk", "They call your agent or your team from the browser or the app."],
        ["Track the call", "Call events for every stage reach your system, on the same account and bill as your numbers."],
      ],
    },
    features: {
      heading: <>Voice on the web, <em>on the same platform.</em></>,
      items: [
        {
          h: "Calls from a web page",
          p: "Let people call your agent or your team straight from your website.",
          v: <PwCallBtn url="acme.example/support" />,
        },
        {
          h: "Calls from your app",
          p: "Put the same calling inside your app, so customers talk without leaving it.",
          v: <PwRing name="Acme support" sub="In your app" label="Calling from the app" />,
        },
        {
          h: "No softphone to install",
          p: "Customers don't need a phone, a phone number or a softphone. A browser is enough.",
          v: <PwProgress tabs={["Browser", "Call"]} done="Talking" items={[["Open the page", "Done"], ["Press call", "Done"], ["Allow microphone", "Allowed"], ["Install a softphone", "Not needed"]]} />,
        },
        {
          h: "Same routing as your numbers",
          p: "Browser calls reach the same agents, SIP trunks and call flows as your phone lines, with call events for every call.",
          v: <PwFlow from={["Browser", "App"]} mid="TryVox routing" to={["AI agent", "SIP trunk"]} />,
        },
        {
          h: "Your agent behind a call button",
          p: "Customers talk from the browser, and voice on web, app and phone stays on one account and one bill.",
          v: <RtcWidget url="acme.example/support" who="Riya, Acme support agent" />,
        },
      ],
    },
    observe: {
      heading: <>Every browser call, <em>in your system.</em></>,
      sub: "Browser calls send the same call events as your phone numbers, so web and phone calls show up in one place.",
      points: ["Call events for every call", "Same events as your phone numbers", "One account and one bill"],
      crumb: ["Calls", "browser"],
      badge: "Live",
      log: [
        ["10:42:01", "ring", "acme.example/support"],
        ["10:42:02", "answer", "ai-agent"],
        ["10:42:02", "status", "in-progress"],
        ["10:44:19", "hangup", "normal clearing"],
      ],
    },
    voice: {
      heading: <>Natural conversations, <em>from the browser.</em></>,
      sub: "Browser calls run on the same voice platform as your phone lines, so your agent sounds the same on both.",
      items: VOICE_FIGS("Audio reaches your agent fast enough for natural turn-taking.", "Browser calls keep connecting on sale days and campaign peaks.", "Customers can call at 1 AM as well as at 1 PM."),
    },
  },

  "sms-rcs": {
    plate: { label: "messaging", foot: "SMS + RCS · same account as your numbers" },
    steps: {
      heading: <>Four steps to <em>your first message.</em></>,
      sub: "Messaging runs on the same account as your numbers, so there is no second account to open.",
      items: [
        ["Link your DLT entity", "Connect the DLT entity India requires for commercial SMS."],
        ["Add your templates", "Manage the templates your campaigns use and see which are approved."],
        ["Send SMS or RCS", "Send OTPs, reminders and alerts, or rich RCS messages with buttons."],
        ["Follow up after calls", "Confirm, remind and share links the moment a call ends."],
      ],
    },
    features: {
      heading: <>Messages that follow every call, <em>in one place.</em></>,
      items: [
        {
          h: "SMS that follows DLT rules",
          p: "Send with your DLT entity and templates linked, so messages are delivered rather than blocked.",
          v: <PwProgress tabs={["SMS", "DLT"]} done="Ready to send" items={[["DLT entity", "Linked"], ["OTP template", "Approved"], ["Reminder template", "Approved"], ["First message", "Sent"]]} />,
        },
        {
          h: "OTPs, alerts and reminders",
          p: "Send the messages customers wait for, from the same account as your numbers.",
          v: <PwInbox items={[["ACME", "Your login code is 4821. It expires in 10 minutes."], ["ACME", "Reminder: your EMI of ₹4,250 is due on 5 Dec."], ["ACME", "Your order has shipped. Track it here: acme.example/t"]]} />,
        },
        {
          h: "Rich RCS messages",
          p: "Images, cards, suggested replies and buttons on phones that support RCS.",
          v: <PwRcs title="Your EMI is due" body="₹4,250 due on 5 Dec. Pay now or pick a time to talk." button="Pay now" replies={["Call me later", "Remind me tomorrow"]} />,
        },
        {
          h: "SMS as the fallback",
          p: "When a phone doesn't support RCS, the message can fall back to SMS.",
          v: <PwFallback />,
        },
        {
          h: "Follow up the moment a call ends",
          p: "Voice and messaging share one account and one bill, so your agent's call and the message after it live in the same place.",
          v: <PwFlow from={["AI call ends"]} mid="TryVox messaging" to={["SMS", "RCS"]} />,
        },
      ],
    },
    observe: {
      heading: <>Know what's approved <em>before you send.</em></>,
      sub: "See which templates are approved at a glance, and reuse them across campaigns.",
      points: ["Approval status at a glance", "Reuse templates across campaigns", "Same account as your numbers"],
      crumb: ["Messaging", "Templates"],
      badge: "DLT",
      log: [
        ["OTP", "approved", "Login code"],
        ["REMINDER", "approved", "EMI due reminder"],
        ["FOLLOWUP", "approved", "After-call summary"],
        ["PROMO", "pending", "Festive offer"],
      ],
    },
    voice: {
      heading: <>The follow-up to <em>a voice AI call.</em></>,
      sub: "Messages go out from the same platform your voice agent calls on, so the follow-up lands while the call is still fresh.",
      items: VOICE_FIGS("The calls these messages follow reach your agent fast enough for natural turn-taking.", "The platform stays up on sale days and campaign peaks.", "Calls and follow-ups run at 1 AM as well as at 1 PM."),
    },
  },

  whatsapp: {
    plate: { label: "whatsapp", foot: "Messages + calls · same account as your numbers" },
    steps: {
      heading: <>WhatsApp next to <em>your numbers.</em></>,
      sub: "WhatsApp runs on the same account as your numbers, so there is no second account to open.",
      items: [
        ["Use your account", "WhatsApp sits on the same TryVox account and bill as your phone numbers."],
        ["Add your templates", "Manage the templates your campaigns use and see which are approved."],
        ["Message or call", "Send and receive WhatsApp messages, and take WhatsApp calls."],
        ["Follow up after calls", "Confirm, remind and share links the moment an AI call ends."],
      ],
    },
    features: {
      heading: <>WhatsApp for every conversation, <em>in one place.</em></>,
      items: [
        {
          h: "WhatsApp messaging",
          p: "Send and receive WhatsApp messages alongside your phone numbers, from one account.",
          v: <WaChat msg="Hi Rahul, thanks for your time on the call. Here is the payment link for your EMI of ₹4,250." link={["Pay ₹4,250", "pay.acme.example"]} reply="Paid. Thank you!" status="Sent after the call · Delivered · Read" />,
        },
        {
          h: "WhatsApp calling",
          p: "Take WhatsApp calls alongside your phone numbers.",
          v: <PwRing name="Acme Finance" sub="WhatsApp call" label="WhatsApp voice call" />,
        },
        {
          h: "Approved templates",
          p: "Manage the templates your campaigns use and see which are approved before you send.",
          v: <PwStack tabs={["WhatsApp", "Templates"]} rows={[["payment_link", "Approved"], ["call_summary", "Approved"], ["festive_offer", "Pending", "Approved"]]} />,
        },
        {
          h: "Delivered and read",
          p: "Know when a message lands and when it's read, so your team or agent knows what to do next.",
          v: <PwEvents tabs={["Message", "payment_link"]} items={[["10:44:21", "sent", "+91 98XXX XX678"], ["10:44:22", "delivered", "+91 98XXX XX678"], ["10:45:07", "read", "+91 98XXX XX678"]]} />,
        },
        {
          h: "Follow up the moment a call ends",
          p: "Send a summary, a confirmation or a payment link after every AI call, with voice and messaging on one bill.",
          v: <PwFlow from={["AI call ends"]} mid="TryVox WhatsApp" to={["Summary", "Payment link"]} />,
        },
      ],
    },
    observe: {
      heading: <>Know when <em>a message lands.</em></>,
      sub: "Delivered and read events tell you which follow-ups reached the customer, next to the calls they followed.",
      points: ["Delivered and read events", "Template approval status", "Same account as your voice calls"],
      crumb: ["WhatsApp", "msg_41c7"],
      badge: "Events",
      log: [
        ["10:44:19", "call end", "ai-agent"],
        ["10:44:21", "sent", "payment_link"],
        ["10:44:22", "delivered", "+91 98XXX XX678"],
        ["10:45:07", "read", "+91 98XXX XX678"],
      ],
    },
    voice: {
      heading: <>The follow-up to <em>a voice AI call.</em></>,
      sub: "WhatsApp runs on the same platform your voice agent calls on, so the follow-up lands while the call is still fresh.",
      items: VOICE_FIGS("The calls these messages follow reach your agent fast enough for natural turn-taking.", "The platform stays up on sale days and campaign peaks.", "Calls and follow-ups run at 1 AM as well as at 1 PM."),
    },
  },
};
