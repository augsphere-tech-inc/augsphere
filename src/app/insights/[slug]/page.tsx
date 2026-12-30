import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, DocBody, PageHero, Related } from "@/components/DocView";
import { getBySlug, insights, others } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getBySlug(insights, slug);
  if (!item) return {};
  return { title: item.title, description: item.summary };
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const item = getBySlug(insights, slug);
  if (!item) notFound();
  return (
    <>
      <PageHero
        kicker={item.date}
        title={item.title}
        lede={item.lede}
        back={{ href: "/insights", label: "All notes" }}
      />
      <DocBody blocks={item.blocks} />
      <Related items={others(insights, item.slug, "/insights", 2)} />
      <CtaBand />
    </>
  );
}
