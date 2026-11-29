import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  allKnowledgeSlugs,
  getKnowledgeArticle,
  KNOWLEDGE_DISCLAIMER,
} from "@/content/knowledge/articles";
import { OG_IMAGE, SITE_URL } from "@/lib/contact";

type Ctx = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allKnowledgeSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Ctx): Promise<Metadata> {
  const { slug } = await params;
  const article = getKnowledgeArticle(slug);
  if (!article) {
    return { title: "Not found", robots: { index: false, follow: false } };
  }
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `${SITE_URL}/knowledge/${article.slug}` },
    openGraph: {
      title: `${article.title} · MyProblem`,
      description: article.description,
      url: `${SITE_URL}/knowledge/${article.slug}`,
      type: "article",
      images: [OG_IMAGE],
    },
  };
}

export default async function KnowledgeArticlePage({ params }: Ctx) {
  const { slug } = await params;
  const article = getKnowledgeArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    dateModified: article.lastReviewed,
    author: {
      "@type": "Organization",
      name: "MyProblem",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "MyProblem",
      url: SITE_URL,
      logo: `${SITE_URL}/icons/icon-512.png`,
    },
    mainEntityOfPage: `${SITE_URL}/knowledge/${article.slug}`,
    inLanguage: "en-US",
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing knowledge-article">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <p className="eyebrow">
          Knowledge · last reviewed {article.lastReviewed}
        </p>
        <h1
          className="hero-title"
          style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)" }}
        >
          {article.question}
        </h1>
        <p className="section-lead">{article.explanation}</p>

        <h2>Possible approaches</h2>
        <ol className="steps">
          {article.approaches.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <h2>Safety</h2>
        <p>{article.safety}</p>

        <h2>Uncertainty</h2>
        <p>{article.uncertainty}</p>

        <p className="disclaimer">{KNOWLEDGE_DISCLAIMER}</p>

        <div className="cta-row">
          <Link className="btn-primary" href="/#room">
            Ask a related question
          </Link>
          {article.relatedTicket ? (
            <Link className="btn-secondary" href={article.relatedTicket}>
              See related problem ticket
            </Link>
          ) : null}
          <Link className="btn-secondary" href="/knowledge">
            All knowledge
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
