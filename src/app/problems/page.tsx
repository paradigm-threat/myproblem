import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { OG_IMAGE, SITE_URL } from "@/lib/contact";

const CURATED = [
  {
    slug: "garage-ring-power",
    title: "Garage lights kill outdoor / Ring power",
    region: "Georgia, USA",
    blurb:
      "Outdoor / Ring feed loses power when garage lights switch off. Pilot ticket with scrubbed photos and approach paths.",
  },
] as const;

export const metadata: Metadata = {
  title: "Public problems",
  description:
    "Curated public problem tickets on MyProblem—real examples of community help with AI-organized approaches.",
  alternates: { canonical: `${SITE_URL}/problems` },
  openGraph: {
    title: "Public problems · MyProblem",
    description: "Browse curated public problem tickets.",
    url: `${SITE_URL}/problems`,
    images: [OG_IMAGE],
  },
};

export default function ProblemsIndexPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">Curated pilots</p>
        <h1
          className="hero-title"
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}
        >
          Public problems
        </h1>
        <p className="section-lead">
          Selected tickets that are safe to index. Live Intake tickets may stay
          private or noindex. Ask your own question in the public room anytime.
        </p>
        <ul className="knowledge-list">
          {CURATED.map((p) => (
            <li key={p.slug}>
              <Link href={`/t/${p.slug}`}>
                <strong>{p.title}</strong>
              </Link>
              <p className="muted">
                {p.region} · /t/{p.slug}
              </p>
              <p>{p.blurb}</p>
            </li>
          ))}
        </ul>
        <div className="cta-row">
          <Link className="btn-primary" href="/#room">
            Ask for help
          </Link>
          <Link className="btn-secondary" href="/knowledge">
            Knowledge articles
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
