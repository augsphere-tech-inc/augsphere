import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/DocView";
import { EntryList } from "@/components/EntryList";
import { scenarios } from "@/lib/content";

export const metadata: Metadata = {
  title: "Scenarios",
  description: "Composite examples of the assignments Augsphere is built for. These are not case studies of named customers.",
};

export default function ScenariosPage() {
  return (
    <>
      <PageHero
        kicker="Scenarios"
        title="What the work tends to look like"
        lede="Composites, written so you can see the shape of an assignment. They are not client logos, testimonials, or measured results borrowed from another firm."
      />
      <section className="section">
        <div className="wrap">
          <EntryList items={scenarios} base="/scenarios" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
