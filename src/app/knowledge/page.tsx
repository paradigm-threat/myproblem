import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  KNOWLEDGE_ARTICLES,
  KNOWLEDGE_DISCLAIMER,
} from "@/content/knowledge/articles";
import { OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Knowledge",
  description:
    "Curated, provisional lessons from community help and AI-organized investigations. Not licensed advice. No paid rankings.",
  alternates: { canonical: `${SITE_URL}/knowledge` },
  openGraph: {
    title: "Knowledge · MyProblem",
    description:
      "Useful problem-solving notes—speculative, re-tested when we can, never boosted by ads.",
    url: `${SITE_URL}/knowledge`,
    images: [OG_IMAGE],
  },
};

export default function KnowledgeIndexPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">Curated · provisional</p>
        <h1
          className="hero-title"
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}
        >
          Knowledge
        </h1>
        <p className="section-lead">{KNOWLEDGE_DISCLAIMER}</p>
        <ul className="knowledge-list">
          {KNOWLEDGE_ARTICLES.map((a) => (
            <li key={a.slug}>
              <Link href={`/knowledge/${a.slug}`}>
                <strong>{a.question}</strong>
              </Link>
              <p className="muted">{a.description}</p>
              <p className="muted">Last reviewed {a.lastReviewed}</p>
            </li>
          ))}
        </ul>
        <div className="cta-row">
          <Link className="btn-primary" href="/#room">
            Ask a related question
          </Link>
          <Link className="btn-secondary" href="/problems">
            Public problem tickets
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
