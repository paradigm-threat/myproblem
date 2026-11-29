import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { CONTACT_EMAIL, OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Networkers",
  description:
    "Be the person who connects people with help. Gather problems from communities you already visit—batch scrubbed, never auto-posted.",
  alternates: { canonical: `${SITE_URL}/networkers` },
  openGraph: {
    title: "Networkers · MyProblem",
    description:
      "Connect people with help from the communities you already visit.",
    url: `${SITE_URL}/networkers`,
    images: [OG_IMAGE],
  },
};

export default function NetworkersPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">Pilot · Connect</p>
        <h1 className="hero-title" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}>
          Be the person who connects people with help.
        </h1>
        <p className="section-lead">
          Already helping people in neighborhood groups or online communities?
          Become a <strong>Networker</strong>. Gather problems, organize useful
          information, and help people find their next step—without asking them
          to leave the communities they already use.
        </p>
        <figure className="section-graphic">
          <ThemeArt
            base="/networkers-guy-in-chair"
            ext="jpg"
            alt="Networker at a desk coordinating community help"
            width={1024}
            height={576}
          />
        </figure>
        <h2>How Networkers work</h2>
        <ol className="steps">
          <li>
            <strong>Belong</strong>
            <p>Help in communities you already visit—no new audience to build.</p>
          </li>
          <li>
            <strong>Gather</strong>
            <p>
              Use the Clevertree Chat extension (developer preview) to capture
              what is already visible in your session as ticket candidates.
            </p>
          </li>
          <li>
            <strong>Batch</strong>
            <p>
              Captures land in a private queue. The server scrubs personal
              details and files topics—not raw feed dumps.
            </p>
          </li>
          <li>
            <strong>Human replies</strong>
            <p>
              After review, clean status updates can return to origin networks.
              People reply where they already scroll. Never auto-posted.
            </p>
          </li>
        </ol>
        <h2>Safety</h2>
        <ul>
          <li>Batch intake — not a live firehose</li>
          <li>Scrub names, phones, streets, payment handles</li>
          <li>Sanitize photos; reduce video to choice stills</li>
          <li>Human or AI review before any trim post-back</li>
          <li>Extension never holds the storage key</li>
        </ul>
        <div className="cta-row">
          <Link className="btn-primary" href="/extension">
            Extension (developer preview)
          </Link>
          <a
            className="btn-secondary"
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Networker — want to help")}`}
          >
            Email to help
          </a>
          <Link className="btn-secondary" href="/#room">
            Just asking for help?
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
