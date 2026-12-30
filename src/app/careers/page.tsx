import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Augsphere hires engineers and scientists when the work needs them. Send a note.",
};

const crafts = [
  { title: "Data engineer", text: "You have put a contract and a test in front of a pipeline, and you have been paged when it failed." },
  { title: "Machine learning engineer", text: "You have shipped a model with a baseline, a slice analysis, and a way to turn it off." },
  { title: "Product engineer", text: "You are comfortable in an existing codebase and you care how a reviewer spends their afternoon." },
  { title: "Delivery lead", text: "You can keep a slice small, write the risk down, and end a project that should end." },
];

export default function CareersPage() {
  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <p className="kicker">Careers</p>
          <h1>We hire when the work needs a craft.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            There is no standing list of openings with invented locations. If the description below is the work you already do well, send a note. We read them.
          </p>
        </div>
      </header>
      <section className="section">
        <div className="wrap grid-2">
          {crafts.map((craft) => (
            <article className="card" key={craft.title}>
              <h2 className="card-title">{craft.title}</h2>
              <p>{craft.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <p className="kicker">Apply</p>
            <h2>A note is enough</h2>
            <p className="lede" style={{ marginTop: 12 }}>
              Tell us what you have shipped and what you want next. You can also write straight to {site.email}.
            </p>
          </div>
          <ContactForm defaultInterest="Careers" />
        </div>
      </section>
    </>
  );
}
