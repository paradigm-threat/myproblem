import type { Metadata } from "next";
import Link from "next/link";
import { PublicChatShell } from "@/components/chat/PublicChatShell";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { resolveChannel } from "@/lib/chat/channels";
import {
  BUSINESS_PDF_PATH,
  CONTACT_EMAIL,
  OG_IMAGE,
  SITE_URL,
} from "@/lib/contact";

const HOME_CHANNEL = resolveChannel("mp-general");

const EXAMPLES = [
  "Why does my garage outlet lose power when the lights turn off?",
  "How do I organize a neighborhood search for a lost pet?",
  "What should I check before calling a plumber about a slow drain?",
  "How can I prepare useful info before contacting a repair pro?",
] as const;

export const metadata: Metadata = {
  title: { absolute: "MyProblem | Free Community Help & AI Problem Solving" },
  description:
    "Get free help with everyday problems. Ask a public community, share advice, and discover AI-organized solutions. No account required.",
  alternates: {
    canonical: SITE_URL,
    languages: { en: SITE_URL, "he-IL": `${SITE_URL}/il`, "x-default": SITE_URL },
  },
  openGraph: {
    title: "MyProblem | Free Community Help & AI Problem Solving",
    description:
      "Ask for help, share what you know, and work through everyday problems together.",
    url: SITE_URL,
    images: [OG_IMAGE],
  },
};

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <SiteHeader variant="home" />

      <main id="main">
        <section
          className="hero hero-chat"
          aria-labelledby="hero-heading"
          id="room"
        >
          <div className="hero-bar">
            <div className="site hero-bar-inner">
              <p className="eyebrow">
                Georgia &amp; Israel pilots · Free public help
              </p>
              <h1 id="hero-heading" className="hero-title">
                Help belongs to everyone.
              </h1>
              <p className="hero-lead">
                Ask for help, share what you know, and work through everyday
                problems together. People contribute advice while AI organizes
                the findings and possible solutions.
              </p>
              <p className="hero-trust">
                Free public help. No account required. No paid rankings.
              </p>
              <div className="cta-row hero-ctas">
                <a className="btn-primary" href="#room-composer">
                  Ask for help
                </a>
                <a className="btn-secondary" href="#networkers">
                  Help someone
                </a>
              </div>
            </div>
          </div>
          <div className="site hero-chat-room" id="room-composer">
            <PublicChatShell channel={HOME_CHANNEL} compact />
          </div>
        </section>

        <div className="site marketing">
          <section id="explore" aria-labelledby="explore-heading">
            <h2 id="explore-heading">Examples you can ask about</h2>
            <p className="section-lead">
              Everyday problems work best—home, neighborhood, pets, and practical
              next steps.
            </p>
            <ul className="example-chips">
              {EXAMPLES.map((q) => (
                <li key={q}>
                  <a className="chip example-chip" href="#room-composer">
                    {q}
                  </a>
                </li>
              ))}
            </ul>
            <p>
              <Link href="/problems">Public problems</Link>
              {" · "}
              <Link href="/knowledge">Knowledge</Link>
              {" · "}
              <Link href="/how-it-works">How it works</Link>
            </p>
          </section>

          <section id="how-it-works" aria-labelledby="how-heading">
            <h2 id="how-heading">How it works</h2>
            <ol className="steps">
              <li>
                <strong>Ask</strong>
                <p>
                  Describe your problem in the public help room. No account
                  needed.
                </p>
              </li>
              <li>
                <strong>People advise</strong>
                <p>
                  Neighbors, helpers, and local businesses share what they know.
                </p>
              </li>
              <li>
                <strong>AI organizes</strong>
                <p>
                  AI groups related information, summarizes findings, and flags
                  open questions—without deciding who is right.
                </p>
              </li>
            </ol>
            <p>
              <Link href="/how-it-works">Read more</Link>
            </p>
          </section>

          <section id="businesses" aria-labelledby="businesses-heading">
            <h2 id="businesses-heading">Good businesses are good neighbors.</h2>
            <p className="section-lead">
              Share your expertise with your community. Answer questions when you
              want to, build trust by being helpful, and connect with people who
              may need your services.
            </p>
            <p>
              No subscription. No purchased leads. No obligation to respond.
            </p>
            <figure className="section-graphic">
              <ThemeArt
                base="/businesses"
                alt="Local business answering community questions"
                width={1024}
                height={512}
              />
            </figure>
            <div className="cta-row">
              <Link className="btn-primary" href="/businesses">
                For businesses
              </Link>
              <a className="btn-secondary" href="#room-composer">
                Join the conversation
              </a>
              <a
                className="btn-secondary"
                href={BUSINESS_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
              >
                Business PDF
              </a>
            </div>
          </section>

          <section
            className="relay-promo"
            id="networkers"
            aria-labelledby="networkers-heading"
          >
            <h2 id="networkers-heading">
              Be the person who connects people with help.
            </h2>
            <p className="section-lead">
              Already helping people in neighborhood groups or online
              communities? Become a <strong>Networker</strong>. Gather problems,
              organize useful information, and help people find their next
              step—without asking them to leave the communities they already
              use.
            </p>
            <p>
              In <em>Spider-Man: Homecoming</em>, Ned Leeds stays out of sight
              at his desk and keeps the hero informed until the job is done.
              Rev. Will Nicholas calls that role “the guy in the chair” in his
              2020 essay on helping people move online.{" "}
              <a
                href="https://oddrev.com/2020/03/20/my-hero-ned-leeds-the-guy-in-the-chair/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Be the guy in the chair!
              </a>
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
            <div className="cta-row">
              <Link className="btn-primary" href="/networkers">
                Learn about Networkers
              </Link>
              <Link className="btn-secondary" href="/extension">
                Extension (developer preview)
              </Link>
            </div>
          </section>

          <section id="about" aria-labelledby="about-heading">
            <h2 id="about-heading">Simple by default. Powerful when needed.</h2>
            <p className="section-lead" id="simple-max">
              Start with an uncomplicated experience. Advanced tools are
              available when you need them. Public help remains free, without
              advertising, paid rankings, or artificial feature gates.
            </p>
            <h3>Public vs private</h3>
            <ul>
              <li>
                <strong>Public help is free.</strong> Anyone can participate
                without an account or payment. Public conversations are not
                confidential—do not share sensitive personal information.
              </li>
              <li>
                <strong>Private help is planned</strong> for people who need a
                confidential conversation. Charges will cover privacy,
                infrastructure, and processing—not a paywall on better AI.
              </li>
            </ul>
            <p>
              AI organizes help, not opinions. It can make mistakes; its
              organization is not a guarantee of neutrality or accuracy.
            </p>
            <p>
              <Link href="/about">About MyProblem</Link>
              {" · "}
              <Link href="/funding">Funding</Link>
              {" · "}
              <Link href="/rules">Posted rules</Link>
              {" · "}
              <Link href="/privacy">Privacy</Link>
            </p>
          </section>

          <section id="regions" aria-labelledby="regions-heading">
            <h2 id="regions-heading">Pilot regions</h2>
            <p className="section-lead">
              Anyone can use the public room. Local businesses and regional
              knowledge are focused on Georgia (USA) and Israel during the pilot.
            </p>
            <ul className="regions">
              <li className="chip">
                <span className="chip-dot" aria-hidden="true" />
                <Link href="/regions/georgia">Georgia, USA</Link>
              </li>
              <li className="chip">
                <span className="chip-dot" aria-hidden="true" />
                <Link href="/regions/israel">Israel</Link>
              </li>
            </ul>
            <p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Region interest — MyProblem")}`}
              >
                Email region interest
              </a>
              {" · "}
              <Link href="/dev">Developer docs</Link>
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
