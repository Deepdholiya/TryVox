/* Product page sections, shared by every product: hero plate, how it works, five dark features,
   observability and built for voice AI. Per-product copy lives in src/content/pdp.tsx. */
import type { CSSProperties, ReactNode } from "react";
import type { Product } from "@/content/products";
import { Head, Steel, Tick, pad2 } from "./kit";

export type PdpFeature = { h: string; p: string; v: ReactNode };
export type PdpConfig = {
  plate: { label: string; foot: string };
  steps: { heading: ReactNode; sub: string; items: [string, ReactNode][] };
  features: { heading: ReactNode; items: [PdpFeature, PdpFeature, PdpFeature, PdpFeature, PdpFeature] };
  observe: { heading: ReactNode; sub: string; points: string[]; crumb: [string, string]; badge: string; log: [string, string, string][] };
  voice: { heading: ReactNode; sub: string; items: [string, string, string][] };
};

/* ---------- small visuals for the dark feature cards ---------- */

function Tabs({ tabs }: { tabs?: [string, string] }) {
  if (!tabs) return null;
  return (
    <div className="mk-h">
      <span className="pill">{tabs[0]}</span>
      <span className="sl">/</span>
      <span className="pill on">{tabs[1]}</span>
    </div>
  );
}

/** A small list panel. A row is [label, value] or [label, value, true] for a highlighted value. */
export function Mk({ tabs, rows, className = "" }: { tabs?: [string, string]; rows: [string, string, boolean?][]; className?: string }) {
  return (
    <div className={`mk ${className}`}>
      <Tabs tabs={tabs} />
      {rows.map(([l, v, ok]) => (
        <div className="mk-r" key={l}>
          <span>{l}</span>
          <b className={ok ? "ok" : undefined}>{v}</b>
        </div>
      ))}
    </div>
  );
}

/** A terminal window that types its lines in. */
export function Term({ lines }: { lines: string[] }) {
  return (
    <pre className="term">
      <span className="dots">
        <i />
        <i />
        <i />
      </span>
      {lines.map((l, i) => (
        <span className="tl" style={{ "--k": i } as CSSProperties} key={i}>
          {l}
        </span>
      ))}
      <span className="cur" />
    </pre>
  );
}

/** Usage bars: [name, used, capacity]. */
export function Bars({ tabs, rows }: { tabs?: [string, string]; rows: [string, number, number][] }) {
  return (
    <div className="mk sch">
      <Tabs tabs={tabs} />
      {rows.map(([n, u, c]) => (
        <div className="mk-r col" key={n}>
          <span className="sch-l">
            <span>{n}</span>
            <b>
              {u} / {c}
            </b>
          </span>
          <span className="sch-b">
            <i style={{ width: `${(u / c) * 100}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

/** Sources on the left, TryVox in the middle, destinations on the right. */
export function Flow({ from, mid, to }: { from: string[]; mid: string; to: string[] }) {
  const col = (xs: string[], last: boolean) =>
    xs.length > 1 ? (
      <div className={`sbyoc-in${last ? " out" : ""}`}>
        {xs.map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
    ) : (
      <span className={last ? "sbyoc-out" : "sbyoc-in1"}>{xs[0]}</span>
    );
  return (
    <div className="sbyoc">
      {col(from, false)}
      <i className="sbyoc-ln" />
      <span className="sbyoc-mid">{mid}</span>
      <i className="sbyoc-ln" />
      {col(to, true)}
    </div>
  );
}

/** A WhatsApp chat, as on the home page. */
export function WaChat({ msg, link, reply, status }: { msg: string; link?: [string, string]; reply?: string; status: string }) {
  return (
    <div className="wa">
      <div className="wa-h">
        <span className="av" />
        <span>
          <b>Acme Finance</b>
          <small>Business account</small>
        </span>
      </div>
      <p className="wa-m">{msg}</p>
      {link && (
        <p className="wa-m link">
          <b>{link[0]}</b>
          <small>{link[1]}</small>
        </p>
      )}
      {reply && <p className="wa-m me">{reply}</p>}
      <span className="wa-s">{status}</span>
    </div>
  );
}

/** A call widget inside a web page, as on the home page. */
export function RtcWidget({ url, who }: { url: string; who: string }) {
  return (
    <div className="rtc">
      <div className="rtc-bar">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="url">{url}</span>
      </div>
      <div className="rtc-body">
        <div className="rtc-pg">
          <b />
          <i />
          <i />
          <i className="s" />
        </div>
        <div className="rtc-w">
          <div className="rtc-h">
            <span className="live">In call · browser</span>
            <span className="tm">00:42</span>
          </div>
          <div className="rtc-wave">
            {Array.from({ length: 28 }, (_, i) => (
              <i style={{ animationDelay: `${(i % 7) * -0.13}s` }} key={i} />
            ))}
          </div>
          <p>{who}</p>
          <div className="rtc-btn">
            <span>Mute</span>
            <span className="end">End call</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- sections ---------- */

/** Hero visual: the product's layers, on a steel plate. */
export function PdpHeroPlate({ d, c }: { d: Product; c: PdpConfig }) {
  return (
    <Steel className="shp">
      <div className="ihp-g">
        <div className="ihp-hd">
          <span>{c.plate.label}</span>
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
        <p className="ihp-ft">{c.plate.foot}</p>
      </div>
    </Steel>
  );
}

export function PdpSteps({ c }: { c: PdpConfig }) {
  const s = c.steps;
  return (
    <section className="wrap sipst">
      <Head tag="How it works" sub={s.sub}>
        {s.heading}
      </Head>
      <ol className="sipst-l" style={{ "--n": s.items.length } as CSSProperties}>
        {s.items.map(([t, b], i) => (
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

const SLOTS = ["tall c-num", "c-sip", "c-sms", "tall c-wa", "wide c-rtc"];

/** Five features on the dark bento used by the home platform section. Swipes on phones. */
export function PdpPlatform({ c }: { c: PdpConfig }) {
  return (
    <section className="ft4 sft" aria-labelledby="sft-h">
      <div className="wrap">
        <div className="ft4-hd">
          <p className="tag">
            <i />
            Features
          </p>
          <h2 className="hd h2" id="sft-h">
            {c.features.heading}
          </h2>
        </div>
        <div className="ft4-grid">
          {c.features.items.map((f, i) => (
            <div className={`ft4-c ${SLOTS[i]}`} key={f.h}>
              <div className="ft4-t">
                <h3>{f.h}</h3>
                <p>{f.p}</p>
              </div>
              <div className="ft4-v" aria-hidden="true">
                {f.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Observability: copy left, event log right. */
export function PdpObserve({ c }: { c: PdpConfig }) {
  const o = c.observe;
  return (
    <section className="wrap sob">
      <div className="sob-c">
        <Head tag="Observability" sub={o.sub}>
          {o.heading}
        </Head>
        <ul className="sipf-p sob-p">
          {o.points.map((x) => (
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
            <span>{o.crumb[0]}</span>
            <span className="sep">›</span>
            <span>{o.crumb[1]}</span>
          </span>
          <span className="pm-b">
            <span className="pill">{o.badge}</span>
          </span>
        </div>
        <ol className="sob-l">
          {o.log.map(([t, e, d]) => (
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

/** Built for voice AI: the home page figures in a row. */
export function PdpVoice({ c }: { c: PdpConfig }) {
  const v = c.voice;
  return (
    <section className="wrap svc">
      <Head tag="Built for voice AI" sub={v.sub}>
        {v.heading}
      </Head>
      <ul className="mx-row svc-row">
        {v.items.map(([n, l, d]) => (
          <li key={l}>
            <strong>{n}</strong>
            <b>{l}</b>
            <span>{d}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The same compact steel hero plate, from any list of rows. */
export function HeroPlate({ label, rows, foot }: { label: string; rows: [string, ReactNode][]; foot: ReactNode }) {
  return (
    <Steel className="shp">
      <div className="ihp-g">
        <div className="ihp-hd">
          <span>{label}</span>
          <small>
            <i /> Live
          </small>
        </div>
        <ol className="ihp-l">
          {rows.map(([b, s], i) => (
            <li key={b} style={{ "--i": i } as CSSProperties}>
              <span className="n">{pad2(i + 1)}</span>
              <b>{b}</b>
              <small>{s}</small>
            </li>
          ))}
        </ol>
        <p className="ihp-ft">{foot}</p>
      </div>
    </Steel>
  );
}
