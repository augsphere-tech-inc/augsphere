import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/DocView";
import { EntryList } from "@/components/EntryList";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Industries",
  description: "How Augsphere scopes applied AI and data work in finance, commerce, healthcare operations, logistics, product companies, and manufacturing.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        kicker="Industries"
        title="Context changes. The contract does not."
        lede="We use the industry to understand the queue, the record, and the mistake that matters. The engagement is still one decision and the system around it."
      />
      <section className="section">
        <div className="wrap">
          <EntryList items={industries} base="/industries" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
