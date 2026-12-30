import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/DocView";
import { EntryList } from "@/components/EntryList";
import { FaqList } from "@/components/FaqList";
import { engagements, faqs, focusAreas, industries, insights, principles, scenarios, services, steps } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="kicker">Augsphere Technology Inc.</p>
            <h1 className="display">Production AI, and the software that has to live around it.</h1>
            <p className="lede" style={{ marginTop: 18 }}>
              We design data systems, models, and product software for teams that need something sturdier than a demo.
              The work ends in a repository your people can run.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/contact">
                Start a conversation
              </Link>
              <Link className="btn btn-ghost" href="/approach">
                See how an engagement runs
              </Link>
            </div>
          </div>
          <aside className="hero-panel">
            <Image
              className="mark-float"
              src="/brand/mark.webp"
              alt="Orange keycap with two silver chevrons, the Augsphere mark"
              width={386}
              height={400}
              priority
            />
            <p className="panel-caption">The mark is two steps forward. The work is the same idea: ship, then keep going.</p>
            <ul className="chip-list">
              {focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="wrap scope">
          <article>
            <strong>A named decision</strong>
            Not a program called AI. One choice the business already makes.
          </article>
          <article>
            <strong>A refuse path</strong>
            When the system is unsure, the work goes to a person on purpose.
          </article>
          <article>
            <strong>Your repository</strong>
            Code, pipelines, and model artifacts stay in accounts you control.
          </article>
          <article>
            <strong>A baseline first</strong>
            We beat the way you work today, or we do not ship the clever version.
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Services</p>
              <h2>Where the work actually sits</h2>
            </div>
            <p className="lede">Eight practices. Most projects use two or three of them, in an order we write down.</p>
          </div>
          <EntryList items={services} base="/services" level={3} />
          <p style={{ marginTop: 18 }}>
            <Link href="/services">All services »</Link>
          </p>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Rhythm</p>
              <h2>Four moves, and a place to stop</h2>
            </div>
            <p>You can end after the first move. The later ones exist so a thin slice does not become a permanent prototype.</p>
          </div>
          <div className="steps">
            {steps.map((step) => (
              <article className="step" key={step.n}>
                <p className="step-n">{step.n}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Scenarios</p>
              <h2>Composite examples, not borrowed trophies</h2>
            </div>
            <p className="lede">
              These describe assignments of a kind we are built for. They are not case studies of named customers, and they do not recycle anyone else’s results.
            </p>
          </div>
          <EntryList items={scenarios} base="/scenarios" level={3} />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Ways to begin</p>
              <h2>Pick an edge, not a transformation</h2>
            </div>
          </div>
          <div className="grid-3">
            {engagements.map((item) => (
              <article className="card" key={item.title}>
                <h3 className="card-title">{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap split">
          <div>
            <p className="kicker">Principles</p>
            <h2>What we will not blur</h2>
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

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Industries</p>
              <h2>Familiar mess, specific scope</h2>
            </div>
            <p className="lede">The industry is context. The contract is still one decision and the system around it.</p>
          </div>
          <EntryList items={industries} base="/industries" level={3} />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Notes</p>
              <h2>Writing from the delivery side</h2>
            </div>
            <Link href="/insights">All notes »</Link>
          </div>
          <EntryList items={insights} base="/insights" level={3} />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="kicker">Questions</p>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: 12 }}>Before a project starts</h2>
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
