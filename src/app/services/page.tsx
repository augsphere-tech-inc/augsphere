import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/DocView";
import { EntryList } from "@/components/EntryList";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Strategy, data science, machine learning, generative systems, data platforms, reporting, vision, and operations.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Practices you can hire in combination"
        lede="Most engagements cross two or three of these. We name which ones are in scope so the work does not swell into a program."
      />
      <section className="section">
        <div className="wrap">
          <EntryList items={services} base="/services" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
