import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { CONTACT_EMAIL, OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Funding",
  description:
    "Help build public help infrastructure. Fund capacity or operate a compatible Relay node under posted rules. No promised return.",
  alternates: { canonical: `${SITE_URL}/funding` },
  openGraph: {
    title: "Funding · MyProblem",
    description: "Infrastructure for free public help. No promised return.",
    url: `${SITE_URL}/funding`,
    images: [OG_IMAGE],
  },
};

export default function FundingPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">Infrastructure · posted rules</p>
        <h1 className="hero-title" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}>
          Help build the network.
        </h1>
        <p className="section-lead">
          Free public help needs real infrastructure. Fund capacity or operate a
          compatible Relay node under publicly posted rules. No promised return.
        </p>
        <figure className="section-graphic">
          <ThemeArt
            base="/investors"
            alt="Regional infrastructure on a Relay-compatible mesh"
            width={1024}
            height={576}
          />
        </figure>
        <p>
          Fund capacity without operating it yourself, or host hardware and
          connect to the wider network. Operators must keep cross-network
          compatibility—incompatible isolation is not acceptable.
        </p>
        <div className="cta-row">
          <a
            className="btn-primary"
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Infrastructure participation — MyProblem")}`}
          >
            Discuss infrastructure participation
          </a>
          <Link className="btn-secondary" href="/rules">
            Posted rules
          </Link>
          <Link className="btn-secondary" href="/about">
            About
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
