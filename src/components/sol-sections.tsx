/* Server sections for solution pages. */
import Link from "next/link";
import { Fragment } from "react";
import type { Solution } from "@/content/solutions";
import { PRODUCT_PAGES } from "@/content/products";
import { SOLUTIONS } from "@/content/site";
import { Head, pad2 } from "./kit";
import { SolWalkthrough } from "./sol";

/** The challenge: three problems this industry has today. */
export function SolChallenge({ d }: { d: Solution }) {
  return (
    <section className="wrap sl-ch">
      <Head tag="The challenge" sub="What gets in the way today, before every call runs on TryVox.">
        {d.challenge}
      </Head>
      <ol className="sl-ch-l">
        {d.pains.map(([t, b], i) => (
          <li key={t}>
            <span className="sl-ch-n">{pad2(i + 1)}</span>
            <h3>{t}</h3>
            <p>{b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** One call end to end. */
export function SolCall({ d }: { d: Solution }) {
  return (
    <section className="wrap sl-call">
      <Head tag="One call, end to end" sub="A real call from this industry, with each thing TryVox did as it happened.">
        From the first ring <em>to the follow-up.</em>
      </Head>
      <SolWalkthrough call={d.call} did={d.did.map((x, i) => <Fragment key={i}>{x}</Fragment>)} result={d.result} />
    </section>
  );
}

/** The TryVox products this solution runs on. */
export function SolProducts({ d }: { d: Solution }) {
  const items = d.products.map((s) => [s, PRODUCT_PAGES[s]] as const).filter(([, p]) => p);
  return (
    <section className="wrap sl-pr">
      <Head tag="Built on" sub="The TryVox products this setup uses. One account and one bill.">
        What runs <em>under the hood.</em>
      </Head>
      <div className="sl-pr-g">
        {items.map(([s, p], i) => (
          <Link className="sl-pr-c" href={`/products/${s}/`} key={s}>
            <span className="sl-pr-n">{pad2(i + 1)}</span>
            <b>{p.name}</b>
            <span className="sl-pr-d">{p.sub}</span>
            <span className="sl-pr-go">
              Explore {p.name} <em>→</em>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Links to the other industries. */
export function SolOthers({ current }: { current: string }) {
  const others = SOLUTIONS.filter((s) => s.name !== current);
  return (
    <section className="wrap sl-ot">
      <Head tag="Other industries" sub="The same platform, set up for other kinds of calls.">
        See it in <em>other industries.</em>
      </Head>
      <div className="sl-ot-g">
        {others.map((s) => (
          <Link className="sl-ot-c" href={`/solutions/${s.slug}/`} key={s.slug}>
            <b>{s.name}</b>
            <span>{s.desc}</span>
            <em>→</em>
          </Link>
        ))}
      </div>
    </section>
  );
}
