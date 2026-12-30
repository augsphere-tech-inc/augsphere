import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/DocView";
import { EntryList } from "@/components/EntryList";
import { insights } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description: "Notes from Augsphere on pilots, data contracts, and judging models that are already in use.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        kicker="Insights"
        title="Notes from the delivery side"
        lede="Short essays on how applied systems stall, and the unglamorous habits that keep them in use."
      />
      <section className="section">
        <div className="wrap">
          <EntryList
            items={insights.map((item) => ({ ...item, kicker: item.date }))}
            base="/insights"
          />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
