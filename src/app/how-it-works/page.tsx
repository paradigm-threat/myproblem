import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Ask for help in the public room. People advise. AI organizes findings—without deciding who is right.",
  alternates: { canonical: `${SITE_URL}/how-it-works` },
  openGraph: {
    title: "How it works · MyProblem",
    description:
      "Ask → people advise → AI organizes. Free public help, no account required.",
    url: `${SITE_URL}/how-it-works`,
    images: [OG_IMAGE],
  },
};

export default function HowItWorksPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">Explore</p>
        <h1 className="hero-title" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}>
          How it works
        </h1>
        <p className="section-lead">
          MyProblem is a public help room first. You ask, people share advice,
          and AI organizes the findings so the next reader can catch up faster.
        </p>
        <ol className="steps">
          <li>
            <strong>Ask</strong>
            <p>
              Describe your problem in the public help room. No account needed.
              Keep addresses, phone numbers, and payment details out of public
              posts.
            </p>
          </li>
          <li>
            <strong>People advise</strong>
            <p>
              Neighbors, helpers, and local businesses share what they know.
              Silence is allowed—no response timers or paid rankings.
            </p>
          </li>
          <li>
            <strong>AI organizes</strong>
            <p>
              AI groups related information, summarizes findings, and tracks open
              questions. It does not vote, pick winners, or replace licensed
              advice.
            </p>
          </li>
        </ol>
        <div className="cta-row">
          <Link className="btn-primary" href="/#room">
            Ask for help
          </Link>
          <Link className="btn-secondary" href="/t/garage-ring-power">
            See an example ticket
          </Link>
        </div>
        <p>
          <Link href="/about">About</Link>
          {" · "}
          <Link href="/networkers">Networkers</Link>
          {" · "}
          <Link href="/businesses">Businesses</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
