import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Networkers",
  description:
    "Be the person in the chair. Bring your own AI/SI as a Networker—leave curation running, get prompted when attention is needed, never auto-post.",
  alternates: { canonical: `${SITE_URL}/networkers` },
  openGraph: {
    title: "Help as a Networker · MyProblem",
    description:
      "Bring your own AI/SI, leave curation running, and keep redacted local lessons for the next neighbor.",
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
        <p className="eyebrow">Pilot · Networker</p>
        <h1
          className="hero-title"
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}
        >
          Be the person in the chair.
        </h1>
        <p className="section-lead">
          You already know your neighborhood. Bring that knowledge — and, if
          you choose, your own AI/SI — to a public utility that helps everyone
          learn from nearby stories. Many volunteers and their own agents can
          curate together without a single subscription funding every community.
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

        <h2>Belong where you already help</h2>
        <p>
          Stay in the groups and neighborhoods where you already participate.
          The role is <strong>Networker</strong>; “guy in the chair” is our
          cultural shorthand, with credit to{" "}
          <a
            href="https://oddrev.com/2020/03/20/my-hero-ned-leeds-the-guy-in-the-chair/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Rev. Will Nicholas’s essay on Ned Leeds
          </a>
          .
        </p>

        <h2>Bring your own setup</h2>
        <p>
          The endpoint agent is up to you: SI, ordinary AI or human effort. Use
          an authenticated, compatible setup; do not hand over account
          credentials or assume every provider works. Exact connector steps and
          provider requirements live in product documentation — start with the
          extension docs below.
        </p>

        <h2>Gather during your normal browsing</h2>
        <p>
          The Clevertree Chat Chrome extension has Networker features off by
          default. Enable them deliberately in Options, then gather shallowly in
          your own active session. No deep scraping or headless logins. Respect
          platform rules and the people in your groups.
        </p>

        <h2>Leave the bot running; answer when needed</h2>
        <p>
          Automated curation on your own computer can keep working and prompt
          you when something needs human attention. The goal is effort
          approaching zero, not a promise of no work. Review decisions and
          respond when needed; human-only curation is welcome.
        </p>

        <h2>Scrub, review, reply yourself</h2>
        <ul>
          <li>Batch intake — not a live firehose</li>
          <li>Scrub names, phones, streets, payment handles</li>
          <li>Sanitize photos; reduce video to choice stills</li>
          <li>Human review before any trim post-back</li>
          <li>Never auto-post; the human writes and sends replies</li>
          <li>Extension never holds the storage key</li>
        </ul>
        <p>
          Redaction does not guarantee perfect anonymity. Avoid sharing personal
          information in the first place.
        </p>

        <h2>Keep the lesson for the next neighbor</h2>
        <p>
          Publish the redacted problem, what has been said about it, the useful
          solution detail and history in regional Relay git records. Not every
          chat post needs a ticket. See{" "}
          <Link href="/problems">Problems</Link> and{" "}
          <Link href="/knowledge">Knowledge</Link>. Local services may help with
          the next step, without obligation.
        </p>

        <p>
          Public help is free. Private help is a planned lane, not a public
          paywall. Clevertree LLC ships today; nonprofit public utility is an
          intent.
        </p>

        <div className="cta-row">
          <Link className="btn-primary" href="/extension">
            Explore the extension
          </Link>
          <Link className="btn-secondary" href="/how-it-works">
            How it works
          </Link>
          <Link className="btn-secondary" href="/#room">
            Ask for help
          </Link>
          <Link className="btn-secondary" href="/privacy">
            Privacy
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
