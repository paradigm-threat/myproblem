import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT_EMAIL, OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About",
  description:
    "Simple Max: minimal by default, full public capability without premium gates. Public help free; private help planned.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About · MyProblem",
    description: "How MyProblem runs: Simple Max, public vs private, posted rules.",
    url: `${SITE_URL}/about`,
    images: [OG_IMAGE],
  },
};

export default function AboutPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">About</p>
        <h1 className="hero-title" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}>
          Simple by default. Powerful when needed.
        </h1>
        <p className="section-lead" id="simple-max">
          <strong>Simple Max</strong> means the default experience stays
          uncomplicated. Advanced tools are available when you need them. Public
          help remains free—without advertising, paid rankings, or artificial
          feature gates.
        </p>

        <h2>Public vs private</h2>
        <ul>
          <li>
            <strong>Public help is free.</strong> Anyone can participate without
            an account or payment. Public conversations are not
            confidential—please do not share sensitive personal information.
          </li>
          <li>
            <strong>Private help is planned</strong> for people who need a
            confidential conversation. Charges will cover privacy,
            infrastructure, and processing—not a paywall on better AI.
          </li>
        </ul>

        <h2>How we run</h2>
        <ul>
          <li>No salaries, and no subscription for public help.</li>
          <li>
            Donations welcome for the public utility; people who cannot donate
            get the same public help.
          </li>
          <li>
            Thorough does not mean slow to notice—ops review batch signals and
            ship updates often the next day.
          </li>
          <li>Posted rules only. No hidden shadow censorship.</li>
        </ul>

        <h2>Pilot regions</h2>
        <p>
          Anyone can use the public room. Local businesses and regional knowledge
          are focused on Georgia (USA) and Israel during the pilot.
        </p>

        <p>
          <Link href="/funding">Funding</Link>
          {" · "}
          <Link href="/rules">Posted rules</Link>
          {" · "}
          <Link href="/privacy">Privacy</Link>
          {" · "}
          <Link href="/disclaimers">Disclaimers</Link>
          {" · "}
          <Link href="/dev">Dev</Link>
          {" · "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
