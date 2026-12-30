import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1 className="display">That page is not on this site.</h1>
        <p className="lede" style={{ marginTop: 16 }}>
          The link may be old, or the address may be mistyped.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href="/">
            Back home
          </Link>
          <Link className="btn btn-ghost" href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
