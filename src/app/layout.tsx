import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/v3/v3.css";
import "@/v3/light.css";
import { JsonLd, LogoDefs } from "@/components/ui";
import { ONE_LINER, SITE_NAME, SITE_URL } from "@/content/site";
import { ORG_LD } from "@/lib/seo";
import { GeistMono } from "geist/font/mono";
import { GeistPixelLine } from "geist/font/pixel/line";
import { GeistSans } from "geist/font/sans";
import { Footer } from "@/v3/Footer";
import { Header } from "@/v3/Header";
import { SiteFx } from "@/v3/home/fx";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "TryVox: Telephony Infrastructure for Voice AI", template: "%s | TryVox" },
  description: ONE_LINER,
  applicationName: SITE_NAME,
  icons: { icon: "/favicon.svg" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  alternates: { types: { "text/plain": [{ url: "/llms.txt", title: "LLM summary" }] } },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#FFFFFF", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${GeistSans.variable} ${GeistMono.variable} ${GeistPixelLine.variable}`}>
      <head>
        <JsonLd data={ORG_LD} />
        {/* hide reveal targets before first paint, only when scripts run */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('fx')" }} />
      </head>
      <body>
        <a className="skip" href="#top">
          Skip to content
        </a>
        <LogoDefs />
        <p className="annc">
          <span className="tg">Agent Connect</span>
          <span className="tx">Bind a TryVox number to Vapi, Retell, ElevenLabs, LiveKit or Bolna, with no SIP setup.</span>
          <a href="/products/ai-agents/">
            Learn more <span aria-hidden="true">→</span>
          </a>
        </p>
        <Header />
        {children}
        <Footer />
        <SiteFx />
      </body>
    </html>
  );
}
