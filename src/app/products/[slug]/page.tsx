import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, Faq, JsonLd } from "@/components";
import { IntegrationHub } from "@/components/hub";
import { FeatureRows, PageHero } from "@/components/kit";
import { DevPlate, ProductPlate } from "@/components/product";
import { PdpHeroPlate, PdpObserve, PdpPlatform, PdpSteps, PdpVoice } from "@/components/pdp";
import { PDP } from "@/content/pdp";
import { PdpStack } from "@/components/pdp-stack";
import { PRODUCT_PAGES } from "@/content/products";
import { pageMeta, serviceLd } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PRODUCT_PAGES).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const d = PRODUCT_PAGES[(await params).slug];
  return d ? pageMeta({ title: d.title, description: d.description, path: `/products/${(await params).slug}/` }) : {};
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const d = PRODUCT_PAGES[slug];
  if (!d) notFound();
  const path = `/products/${slug}/`;
  const rows = d.panels.filter((p) => p.tag !== "Results");
  const c = PDP[slug];
  return (
    <main id="top">
      <Breadcrumb items={[["Products", null], [d.name, null]]} path={path} />
      {c ? (
        <>
          <PageHero tag={d.name} h1={d.h1} sub={d.sub} aside={<PdpHeroPlate d={d} c={c} />} />
          <PdpStack>
            <PdpSteps c={c} />
            <PdpPlatform c={c} />
          </PdpStack>
          <PdpObserve c={c} />
          <PdpVoice c={c} />
        </>
      ) : (
        <>
          <PageHero tag={d.name} h1={d.h1} sub={d.sub}>
            <ProductPlate d={d} />
          </PageHero>
          <FeatureRows rows={rows} />
          {d.code && <DevPlate code={d.code} note={d.note} />}
        </>
      )}
      <IntegrationHub />
      <Faq items={d.faq} />
      <JsonLd data={serviceLd({ name: `TryVox ${d.name}`, description: d.description, path, category: "Telephony infrastructure for AI voice agents" })} />
    </main>
  );
}
