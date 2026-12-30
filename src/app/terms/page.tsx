import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Augsphere Technology Inc. website.",
};

export default function TermsPage() {
  return (
    <article className="page-hero" style={{ paddingBottom: 80 }}>
      <div className="wrap prose">
        <p className="kicker">Legal</p>
        <h1>Terms</h1>
        <p>
          These terms cover use of {site.url}. A paid engagement is governed by its own statement of work, which wins if it conflicts with this page. Have counsel review anything you plan to rely on.
        </p>
        <h2>The site</h2>
        <p>
          Content is provided by {site.name} for general information. Scenarios on this site are composites. They are not testimonials, not results of a named client, and not a promise that your project will look the same.
        </p>
        <h2>No professional reliance</h2>
        <p>
          Nothing here is legal, medical, financial, or compliance advice. Do not make a regulated decision from a page on this website.
        </p>
        <h2>Acceptable use</h2>
        <p>
          Do not misuse the form, probe the site, or attempt to disrupt it. We may ignore or delete submissions that look automated or abusive.
        </p>
        <h2>Liability</h2>
        <p>
          The site is provided as available. To the extent the law allows, {site.name} is not liable for damages arising from your use of the public website. Project liability, if any, is set in the contract for that project.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
    </article>
  );
}
