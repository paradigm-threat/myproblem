import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  CONTACT_EMAIL,
  OG_IMAGE,
  SITE_URL,
  TICKET_TRAINING_NOTICE,
} from "@/lib/contact";

const DESCRIPTION =
  "How MyProblem handles personal information for public help rooms and curated tickets. Public posts are public.";

export const metadata: Metadata = {
  title: "Privacy",
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: {
    title: "MyProblem — Privacy",
    description: DESCRIPTION,
    url: `${SITE_URL}/privacy`,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyProblem — Privacy",
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const EFFECTIVE = "November 29, 2026";

export default function PrivacyPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main" className="site legal-page">
        <p className="eyebrow">Clevertree LLC · Georgia</p>
        <h1 className="legal-title">Privacy</h1>
        <p className="section-lead legal-banner">
          Product privacy defaults for MyProblem. This page is informational and
          is <strong className="emph">not legal advice</strong>. Effective{" "}
          {EFFECTIVE}. Full service rules live in the{" "}
          <Link href="/terms">Terms</Link>. Feature availability:{" "}
          <Link href="/dev">feature status</Link> /{" "}
          <code>docs/feature-status.md</code>.
        </p>

        <section className="legal-section" aria-labelledby="rule-heading">
          <h2 id="rule-heading">1. One-sentence rule</h2>
          <p>
            <strong>
              The public help room is public. Do not share addresses, phone
              numbers, payment details, or other sensitive information there.
            </strong>{" "}
            When a problem is filed as a durable ticket, personal identifiers that
            are not needed for shared context should be converted or withheld
            (city / coarse location only when place matters).
          </p>
        </section>

        <section className="legal-section" aria-labelledby="intake-heading">
          <h2 id="intake-heading">2. Channel-first intake</h2>
          <p>
            Primary intake is the <Link href="/#room">public help room</Link>.
            Anyone can ask or advise without an account. Messages, media markers,
            and related artifacts may be queued for batch organization. Tips /
            tracked problems mint only when batch needs lasting tracking—not on
            every public post.
          </p>
          <ul>
            <li>
              <strong>Temporary processing</strong> — media and speech may be
              transcribed or reviewed so helpers and AI can organize the thread.
              Ephemeral processing is not the same as a durable public record.
            </li>
            <li>
              <strong>Durable records</strong> — when a tip or board entry is
              filed, the design target is anonymized problem context, not an
              identity file.
            </li>
            <li>
              <strong>Contact email</strong> — if you email us, we see what you
              send. Public asks use the homepage room.
            </li>
          </ul>
        </section>

        <section className="legal-section" aria-labelledby="pii-heading">
          <h2 id="pii-heading">3. Personal identifiers</h2>
          <p>
            Prefer keeping names, street addresses, phones, and emails off shared
            tickets and public posts. Client-side care is preferred; server-side
            scrubbing is a safety net for Networker gather and ticket packaging.
            A helper may ask for contact details privately when needed—approve
            only through a channel you trust, not by publishing them into the
            public room.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="train-heading">
          <h2 id="train-heading">4. How anonymized records improve help</h2>
          <p>{TICKET_TRAINING_NOTICE}</p>
          <p>
            In practice this means using scrubbed problem descriptions to
            organize knowledge, evaluate which approaches helped, and improve
            how AI summarizes findings—not selling your identity, and not
            publishing raw PII into a training dump. Waitlist or outreach email
            is separate from ticket learning data.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="android-heading">
          <h2 id="android-heading">5. Mobile apps</h2>
          <p>
            The standalone MyProblem Android APK is{" "}
            <strong>not available</strong> (retired). Phone chat lives in
            Clevertree Chat where offered. Older Play Store copy about camera /
            microphone for tickets does not describe a current MyProblem APK.
          </p>
        </section>

        <section className="legal-section" aria-labelledby="limits-heading">
          <h2 id="limits-heading">6. Limits</h2>
          <p>
            No system is perfect. Do not put secrets in public posts or tickets
            you would not want mishandled. Logs, backups, and ephemeral media
            processing may briefly touch bytes; our design target is that durable
            shared tips stay free of raw PII. Contact{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> if you believe
            personal information was retained incorrectly.
          </p>
        </section>

        <p className="legal-footer-note">
          Operated by Clevertree LLC · <Link href="/terms">Terms</Link> ·{" "}
          <Link href="/">{SITE_URL.replace("https://", "")}</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
