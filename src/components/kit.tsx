/* Shared building blocks for internal pages, in the home page's design language:
   dark hero with the globe, a two-line heading, square buttons, and brushed-steel plates with a bolt in each corner. */
import type { CSSProperties, ReactNode } from "react";
import { APP } from "@/content/site";
import { HeroFx } from "./interactive";

const BOLTS = ["tl", "tr", "bl", "br"];
export const pad2 = (n: number) => String(n).padStart(2, "0");

export function Bolts() {
  return (
    <>
      {BOLTS.map((c) => (
        <i className={`bolt ${c}`} aria-hidden="true" key={c} />
      ))}
    </>
  );
}

/** Brushed-steel plate with four bolts. */
export function Steel({ className = "", children, style }: { className?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className={`stl ${className}`} style={style}>
      <Bolts />
      {children}
    </div>
  );
}

export const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);

const PhoneIc = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
  </svg>
);

/** Home-style hero (pass `aside` for a split layout: copy left, visual right): globe backdrop, tag, two-tone heading (the <em> part is the bright second line), sub, square buttons. */
export function PageHero({
  tag,
  h1,
  sub,
  children,
  cta = [["Start free", APP], ["Talk to sales", "/contact/"]],
  className = "",
  aside,
}: {
  aside?: ReactNode;
  tag: string;
  h1: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
  cta?: [string, string][] | null;
  className?: string;
}) {
  const copy = (
    <>
      <p className="tag hv-tag">
        <i />
        {tag}
      </p>
      <h1 className="hd h1 hv-h" id="ihv-h">
        {h1}
      </h1>
      {sub && <p className="ihv-sub">{sub}</p>}
      {cta && (
        <div className="hv-cta">
          {cta.map(([label, href], i) => (
            <a className={`hvb ${i ? "g" : "w"}`} href={href} key={label}>
              {i > 0 && <PhoneIc />}
              {label}
            </a>
          ))}
        </div>
      )}
    </>
  );
  return (
    <div className={`th hsky hv ihv${aside ? " ihv-sp" : ""} ${className}`}>
      <HeroFx variant="globe" three={false} />
      <section className={`hero wrap${aside ? " hsp" : ""}`} aria-labelledby="ihv-h">
        {aside ? (
          <>
            <div className="hsp-c">
              {copy}
              {children}
            </div>
            <div className="hsp-v">{aside}</div>
          </>
        ) : (
          <>
            {copy}
            {children}
          </>
        )}
      </section>
    </div>
  );
}

/** Section heading in the home rhythm. */
export function Head({ tag, children, sub, center, id }: { tag: string; children: ReactNode; sub?: ReactNode; center?: boolean; id?: string }) {
  return (
    <div className={`khd${center ? " c" : ""}`}>
      <p className="tag">
        <i />
        {tag}
      </p>
      <h2 className="hd h2" id={id}>
        {children}
      </h2>
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

export type Row = { tag: string; heading: ReactNode; body: ReactNode; points?: string[]; visual: ReactNode };

/** Alternating copy + steel-framed visual rows. */
export function FeatureRows({ rows, tag, heading, sub }: { rows: Row[]; tag?: string; heading?: ReactNode; sub?: ReactNode }) {
  return (
    <section className="frs wrap">
      {tag && heading && <Head tag={tag} sub={sub}>{heading}</Head>}
      <div className="frs-l">
        {rows.map((r, i) => (
          <article className={`fr${i % 2 ? " rev" : ""}`} key={i}>
            <div className="fr-c">
              <p className="tag">
                <i />
                {r.tag}
              </p>
              <h3 className="hd">{r.heading}</h3>
              <p className="fr-b">{r.body}</p>
              {r.points && r.points.length > 0 && (
                <ul className="fr-p">
                  {r.points.map((x) => (
                    <li key={x}>
                      <Tick />
                      {x}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <Steel className="fr-v">{r.visual}</Steel>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Row of big numbers, as on home. */
export function Metrics({ items, label }: { items: [string, string, string][]; label: string }) {
  return (
    <section className="mx wrap" aria-label={label}>
      <ul className="mx-row" style={{ "--n": items.length } as CSSProperties}>
        {items.map(([l, v, d]) => (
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

/** Steel cards in a grid: icon-free, numbered, with title and text. */
export function SteelCards({ items, className = "" }: { items: [ReactNode, ReactNode][]; className?: string }) {
  return (
    <div className={`stcs ${className}`} style={{ "--n": items.length } as CSSProperties}>
      {items.map(([t, b], i) => (
        <Steel className="stc" key={i}>
          <div className="stc-in">
            <span className="stc-n">{pad2(i + 1)}</span>
            <h3>{t}</h3>
            <p>{b}</p>
          </div>
        </Steel>
      ))}
    </div>
  );
}
