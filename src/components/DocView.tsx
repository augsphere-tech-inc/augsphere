import Link from "next/link";
import type { Block } from "@/lib/content";

export function PageHero({
  kicker,
  title,
  lede,
  back,
}: {
  kicker: string;
  title: string;
  lede: string;
  back?: { href: string; label: string };
}) {
  return (
    <header className="page-hero">
      <div className="wrap">
        {back ? (
          <p>
            <Link className="back-link" href={back.href}>
              ← {back.label}
            </Link>
          </p>
        ) : null}
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        <p className="lede" style={{ marginTop: 16 }}>
          {lede}
        </p>
      </div>
    </header>
  );
}

export function DocBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="wrap doc">
      {blocks.map((block) => (
        <section className="doc-block" key={block.heading}>
          <h2>{block.heading}</h2>
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {block.bullets ? (
            <ul>
              {block.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
    </div>
  );
}

export function Related({ items }: { items: { href: string; title: string; summary: string }[] }) {
  if (!items.length) return null;
  return (
    <section className="section" style={{ paddingTop: 12 }}>
      <div className="wrap">
        <p className="kicker">Continue</p>
        <div className="grid-3">
          {items.map((item) => (
            <Link className="card" href={item.href} key={item.href}>
              <h2 className="card-title">{item.title}</h2>
              <p>{item.summary}</p>
              <span className="more">Read »</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <div>
          <p className="kicker">Next</p>
          <h2>Tell us the decision you want to change.</h2>
          <p className="lede" style={{ marginTop: 10 }}>
            A short note is enough. We reply with questions, not a canned deck.
          </p>
        </div>
        <div className="hero-actions" style={{ marginTop: 0 }}>
          <Link className="btn btn-primary" href="/contact">
            Start a conversation
          </Link>
          <a className="btn btn-ghost" href="mailto:info@augsphere.io">
            info@augsphere.io
          </a>
        </div>
      </div>
    </section>
  );
}
