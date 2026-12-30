import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/DocView";
import { principles } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Augsphere Technology Inc. builds applied AI and data systems and leaves the repository with the client.",
};

const disciplines = [
  { title: "Data engineering", text: "Pipelines, contracts, and the tables other work stands on." },
  { title: "Modeling", text: "Baselines, trained models, and the rule for when they defer." },
  { title: "Product engineering", text: "The screen, the API, and the path a reviewer actually uses." },
  { title: "Delivery", text: "Scope, risk, and a handover that does not depend on one author." },
];

export default function AboutPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <p className="kicker">About</p>
          <h1>A technology company that stays through deployment.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            {site.name} designs applied AI, data platforms, and the software around them. We work with operators who need a system in daily use, then we leave them able to change it.
          </p>
        </div>
      </header>
      <div className="wrap">
        <div className="banner-frame">
          <Image
            src="/brand/banner.jpg"
            alt="Augsphere Inc. wordmark beside the orange keycap mark, on a dark keyboard-inspired background"
            width={1280}
            height={212}
            priority
          />
        </div>
      </div>
      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">Company</p>
            <h2>Built for the week after the demo</h2>
          </div>
          <div className="prose">
            <p>
              The interesting failure in this field is not a model that never trains. It is a model that impresses a room and never meets the queue it was meant to change. We organize the company around that failure.
            </p>
            <p>
              Engagements are staffed with people who write production code and people who can tell a stakeholder the baseline won. We do not keep a private platform you would have to rent in order to keep the lights on.
            </p>
            <p>
              We work with teams across regions. The front door is <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="kicker">Disciplines</p>
          <div className="grid-4" style={{ marginTop: 16 }}>
            {disciplines.map((item) => (
              <article className="card" key={item.title}>
                <h2 className="card-title">{item.title}</h2>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <p className="kicker">Principles</p>
            <h2>How we behave when it is inconvenient</h2>
          </div>
          <div>
            {principles.map((item) => (
              <article className="principle" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
