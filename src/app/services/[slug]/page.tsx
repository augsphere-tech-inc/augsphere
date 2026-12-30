import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand, DocBody, PageHero, Related } from "@/components/DocView";
import { getBySlug, others, services } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getBySlug(services, slug);
  if (!item) return {};
  return { title: item.title, description: item.summary };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const item = getBySlug(services, slug);
  if (!item) notFound();
  return (
    <>
      <PageHero kicker={item.kicker} title={item.title} lede={item.lede} back={{ href: "/services", label: "All services" }} />
      <DocBody blocks={item.blocks} />
      <Related items={others(services, item.slug, "/services")} />
      <CtaBand />
    </>
  );
}
