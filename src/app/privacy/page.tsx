import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Augsphere Technology Inc. handles information submitted through this website.",
};

export default function PrivacyPage() {
  return (
    <article className="page-hero" style={{ paddingBottom: 80 }}>
      <div className="wrap prose">
        <p className="kicker">Legal</p>
        <h1>Privacy</h1>
        <p>
          This notice covers {site.url}, operated by {site.name}. It is a plain description of this website, not a substitute for advice from your counsel.
        </p>
        <h2>What we collect</h2>
        <p>
          If you email us or use the contact form, we receive the fields you submit: name, email, company, topic, and message. Form submissions are processed by Formspree, a third-party form service, and delivered to our team so we can reply.
        </p>
        <p>
          This site is hosted on GitHub Pages. GitHub may log visitor IP addresses for security purposes.
        </p>
        <h2>What we do not do</h2>
        <ul>
          <li>We do not sell the notes you send.</li>
          <li>We do not run a third-party advertising network on this site.</li>
          <li>We do not ask for account passwords or payment card numbers through the form.</li>
        </ul>
        <h2>How long we keep it</h2>
        <p>
          Contact notes stay until the conversation is finished and a short while after, unless we must keep them longer to meet a legal duty. You can ask us to delete a note by emailing {site.email}.
        </p>
        <h2>Contact</h2>
        <p>
          Privacy questions go to <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </article>
  );
}
