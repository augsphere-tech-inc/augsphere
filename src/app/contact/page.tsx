import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation with Augsphere Technology Inc.",
};

export default function ContactPage() {
  return (
    <header className="page-hero" style={{ paddingBottom: 72 }}>
      <div className="wrap split">
        <div>
          <p className="kicker">Contact</p>
          <h1>Tell us the decision.</h1>
          <p className="lede" style={{ marginTop: 16 }}>
            Describe the choice your team makes today, how often, and what a wrong or late answer costs. We will say whether a slice makes sense.
          </p>
          <p className="lede" style={{ marginTop: 16 }}>
            Email <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            {site.url.replace("https://", "")}
          </p>
        </div>
        <ContactForm />
      </div>
    </header>
  );
}
