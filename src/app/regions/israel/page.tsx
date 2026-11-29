import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT_EMAIL, OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Israel pilot",
  description:
    "MyProblem Israel pilot: public help room worldwide; local business and knowledge focus in Israel.",
  alternates: { canonical: `${SITE_URL}/regions/israel` },
  openGraph: {
    title: "Israel pilot · MyProblem",
    description: "Pilot region for local businesses and regional knowledge.",
    url: `${SITE_URL}/regions/israel`,
    images: [OG_IMAGE],
  },
};

export default function IsraelRegionPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">Pilot region</p>
        <h1
          className="hero-title"
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}
        >
          Israel
        </h1>
        <p className="section-lead">
          Anyone can use the public help room. During the pilot, local business
          participation and regional knowledge are focused on Israel (and
          Georgia, USA). The Hebrew page{" "}
          <Link href="/il" hrefLang="he">
            myproblem.app/il
          </Link>{" "}
          opens the Israel channel <code>#il-general</code>, which has its own
          repo and SI panel, separate from Georgia.
        </p>
        <ul>
          <li>Public help stays free and open</li>
          <li>No paid rankings for local shops</li>
          <li>Businesses may answer when they want—silence is allowed</li>
        </ul>
        <div className="cta-row">
          <Link className="btn-primary" href="/il#room" hrefLang="he">
            עברית · Ask in Hebrew
          </Link>
          <Link className="btn-secondary" href="/#room">
            Ask for help
          </Link>
          <Link className="btn-secondary" href="/businesses">
            For businesses
          </Link>
          <Link className="btn-secondary" href="/knowledge">
            Knowledge
          </Link>
        </div>
        <p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Israel region — MyProblem")}`}
          >
            Email region interest
          </a>
          {" · "}
          <Link href="/regions/georgia">Georgia pilot</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
