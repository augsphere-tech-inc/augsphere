import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/DocView";
import { FaqList } from "@/components/FaqList";
import { engagements, faqs, steps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Approach",
  description: "How an Augsphere engagement moves from a named decision to a system your team can run.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        kicker="Approach"
        title="A rhythm with a stop in it"
        lede="We would rather end a direction-setting piece than stretch a vague idea into a build. The sequence below is the default. Dates are set per engagement, after the decision is clear."
      />
      <section className="section paper">
        <div className="wrap steps">
          {steps.map((step) => (
            <article className="step" key={step.n}>
              <p className="step-n">{step.n}</p>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="kicker">Shapes</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: 18 }}>Ways to begin</h2>
          <div className="grid-3">
            {engagements.map((item) => (
              <article className="card" key={item.title}>
                <h3 className="card-title">{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            <Link href="/contact">Tell us which edge you have »</Link>
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="kicker">Questions</p>
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
