import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import {
  BUSINESS_PDF_PATH,
  CONTACT_EMAIL,
  OG_IMAGE,
  SITE_URL,
} from "@/lib/contact";

export const metadata: Metadata = {
  title: "For businesses",
  description:
    "Answer community questions for free. Build trust. Optional paid work stays optional—no purchased leads.",
  alternates: { canonical: `${SITE_URL}/businesses` },
  openGraph: {
    title: "For businesses · MyProblem",
    description:
      "Good businesses are good neighbors. Public participation is free.",
    url: `${SITE_URL}/businesses`,
    images: [OG_IMAGE],
  },
};

export default function BusinessesPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">Local shops · public free</p>
        <h1 className="hero-title" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}>
          Good businesses are good neighbors.
        </h1>
        <p className="section-lead">
          Share your expertise with your community. Answer questions when you
          want to, build trust by being helpful, and connect with people who may
          need your services.
        </p>
        <figure className="section-graphic">
          <ThemeArt
            base="/businesses"
            alt="Local business answering community questions"
            width={1024}
            height={512}
          />
        </figure>
        <ul>
          <li>No subscription for public participation</li>
          <li>No purchased leads or paid rankings</li>
          <li>No obligation to respond</li>
          <li>Helpful conversations may become paid work—never required</li>
        </ul>
        <p>
          Someone asks why their car makes an unfamiliar sound. A mechanic
          offers useful guidance in the public room. The person may thank them,
          leave an optional tip when available, or bring the car in. No hiring
          obligation.
        </p>
        <div className="cta-row">
          <Link className="btn-primary" href="/#room">
            Join the conversation
          </Link>
          <a
            className="btn-secondary"
            href={BUSINESS_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
          >
            Business PDF
          </a>
          <a
            className="btn-secondary"
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Business interest — MyProblem")}`}
          >
            Contact {CONTACT_EMAIL}
          </a>
        </div>
        <p className="disclaimer">
          Examples are illustrations, not prices or forecasts. See{" "}
          <Link href="/disclaimers">disclaimers</Link>.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
