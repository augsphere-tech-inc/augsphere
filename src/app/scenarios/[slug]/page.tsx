import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, DocBody, PageHero, Related } from "@/components/DocView";
import { getBySlug, others, scenarios } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return scenarios.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getBySlug(scenarios, slug);
  if (!item) return {};
  return { title: item.title, description: item.summary };
}

export default async function ScenarioPage({ params }: Props) {
  const { slug } = await params;
  const item = getBySlug(scenarios, slug);
  if (!item) notFound();
  return (
    <>
      <PageHero
        kicker={item.kicker}
        title={item.title}
        lede={item.lede}
        back={{ href: "/scenarios", label: "All scenarios" }}
      />
      <DocBody blocks={item.blocks} />
      <Related items={others(scenarios, item.slug, "/scenarios")} />
      <CtaBand />
    </>
  );
}
