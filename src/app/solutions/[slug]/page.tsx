import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, Faq, JsonLd } from "@/components";
import { IntegrationHub } from "@/components/hub";
import { PageHero } from "@/components/kit";
import { HeroPlate, PdpObserve, PdpPlatform, PdpSteps, PdpVoice } from "@/components/pdp";
import { PdpStack } from "@/components/pdp-stack";
import { solutionConfig } from "@/content/sol-pdp";
import { SOLUTION_PAGES } from "@/content/solutions";
import { pageMeta, serviceLd } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(SOLUTION_PAGES).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = SOLUTION_PAGES[slug];
  return d ? pageMeta({ title: d.title, description: d.description, path: `/solutions/${slug}/` }) : {};
}

export default async function SolutionPage({ params }: Params) {
  const { slug } = await params;
  const d = SOLUTION_PAGES[slug];
  if (!d) notFound();
  const path = `/solutions/${slug}/`;
  const c = solutionConfig(d);
  return (
    <main id="top">
      <Breadcrumb items={[["Solutions", null], [d.name, null]]} path={path} />
      <PageHero tag={d.name} h1={d.h1} sub={d.sub} aside={<HeroPlate label={`${d.name} voice agent`} rows={d.flow} foot="Trigger · call · outcome · follow-up" />} />
      <PdpStack>
        <PdpSteps c={c} />
        <PdpPlatform c={c} />
      </PdpStack>
      <PdpObserve c={c} />
      <PdpVoice c={c} />
      <IntegrationHub />
      <Faq items={d.faq} />
      <JsonLd data={serviceLd({ name: `AI voice calling for ${d.name.toLowerCase()}`, description: d.description, path, category: "AI voice calling infrastructure" })} />
    </main>
  );
}
