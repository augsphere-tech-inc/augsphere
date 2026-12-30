import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <Logo />
          <p style={{ marginTop: 16 }}>
            {site.name} designs applied AI, data platforms, and the software around them. The repository stays with you.
          </p>
        </div>
        <div>
          <h2>Work</h2>
          <Link href="/services">Services</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/scenarios">Scenarios</Link>
          <Link href="/insights">Insights</Link>
        </div>
        <div>
          <h2>Company</h2>
          <Link href="/approach">Approach</Link>
          <Link href="/about">About</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h2>Contact</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.url}>{site.url.replace("https://", "")}</a>
        </div>
      </div>
      <div className="wrap legal-row">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <nav aria-label="Legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
