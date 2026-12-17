import type { Metadata } from "next";
import Link from "next/link";
import { PublicChatShell } from "@/components/chat/PublicChatShell";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { resolveChannel } from "@/lib/chat/channels";
import { BUSINESS_PDF_PATH, OG_IMAGE, SITE_URL } from "@/lib/contact";

const HOME_CHANNEL = resolveChannel("ga-general");

const EXAMPLES = [
  "Why does my garage outlet lose power when the lights turn off?",
  "How do I organize a neighborhood search for a lost pet?",
  "What should I check before calling a plumber about a slow drain?",
  "How can I prepare useful info before contacting a repair pro?",
] as const;

const FAQ = [
  {
    q: "Is public help free?",
    a: "Yes. Public chat and channel AI/SI are free, with no account needed to ask. No ads or paid rankings. Private help is a planned separate paid lane.",
  },
  {
    q: "What does bring your own AI/SI mean?",
    a: "Networkers may run their own compatible endpoint agent with authenticated access, rather than depending on one central subscription. The endpoint agent is up to you: SI, ordinary AI, or human curation. Exact setup and compatibility must be confirmed in product documentation.",
  },
  {
    q: "Do I have to watch my bot all day?",
    a: "The intended loop is to leave automated curation running on your computer and receive prompts when attention is needed. Routine effort can approach zero, but review and human decisions remain necessary.",
  },
  {
    q: "Can I see what was published?",
    a: "The public knowledge and problem history are intended to be inspectable through published tips and regional Relay git records. See the redacted facts and useful problem and solution details, not hidden private chat context.",
  },
  {
    q: "What happens to personal information?",
    a: "The batch path removes personal identifiers, scrubs photos and converts video to stills. Public server tips exclude names, streets, phone numbers and email addresses. Avoid sharing identifiers in the public room; redaction is not an absolute anonymity guarantee.",
  },
  {
    q: "Does the extension scrape or post for me?",
    a: "No deep scraping, headless logins or automatic origin-network posting. Gathering is shallow, session-bound and based on your own browsing. Review trimmed material and reply yourself.",
  },
  {
    q: "Does every message become a ticket?",
    a: "No. A ticket is created when batch SI determines that traffic needs tracking, not for every chat post.",
  },
  {
    q: "Do businesses pay for leads?",
    a: "No purchased leads or paid rankings. The preference is $0 to join; businesses can ignore requests, and neighbors are not obliged to buy anything.",
  },
  {
    q: "What is SI?",
    a: "We introduce AI/SI and use SI as a shorter preferred term for system intelligence or superintelligence. This is a naming choice, not a claim of AGI or a requirement to use an automated agent.",
  },
] as const;

export const metadata: Metadata = {
  title: { absolute: "MyProblem | Free public help for all, with Networkers" },
  description:
    "Ask for free public help or bring your own AI/SI as a Networker. Learn from nearby stories, redacted problem histories and local recommendations.",
  alternates: {
    canonical: SITE_URL,
    languages: { en: SITE_URL, "he-IL": `${SITE_URL}/il`, "x-default": SITE_URL },
  },
  openGraph: {
    title: "Help belongs to everyone — MyProblem Networkers",
    description:
      "Ask for free public help or bring your own AI/SI as a Networker. Share local knowledge and learn from redacted problem histories.",
    url: SITE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Help belongs to everyone — MyProblem Networkers",
    description:
      "Ask for free public help or bring your own AI/SI as a Networker. Share local knowledge and learn from redacted problem histories.",
    images: [OG_IMAGE.url],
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
        <section className="hero hero-chat" aria-labelledby="hero-heading">
          <div className="hero-bar">
            <div className="site hero-bar-inner kit-hero-grid">
              <div>
                <p className="eyebrow">Public help · Community powered</p>
                <h1 id="hero-heading" className="hero-title">
                  Help belongs to everyone.
                </h1>
                <p className="hero-lead">
                  Ask your neighbors for help. Or bring your own AI/SI to help a
                  whole community learn from its problems and solutions.
                </p>
                <div className="cta-row hero-ctas">
                  <a className="btn-primary" href="#room">
                    Ask for help
                  </a>
                  <a className="btn-secondary" href="#networkers">
                    Help as a Networker
                  </a>
                </div>
                <p className="hero-trust">
                  Free public help. No account required. No ads. No paid
                  rankings.
                </p>
              </div>
              <figure className="kit-hero-art">
                <img
                  src="/nearby-stories.svg"
                  width={560}
                  height={360}
                  alt="Neighbors share useful local knowledge"
                  decoding="async"
                />
                <figcaption>
                  Concept illustration · not a product screenshot
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <div className="site marketing">
          <section id="ask" aria-labelledby="ask-heading">
            <p className="eyebrow">01 / Ask for help</p>
            <h2 id="ask-heading">Start with a conversation.</h2>
            <p className="section-lead">
              Ask in the public room. Share the problem, not personal
              identifiers. Neighbors can offer advice; AI/SI helps organize the
              findings, not decide who is right. The next person facing
              something similar can learn from them.
            </p>
          </section>
        </div>

        <section
          className="site hero-chat-room kit-room"
          id="room"
          aria-label="Public help room"
        >
          <div className="kit-room-label">
            <strong>Ask for help</strong>
            <span>#ga-general</span>
          </div>
          <div id="room-composer">
            <PublicChatShell channel={HOME_CHANNEL} compact />
          </div>
          <p className="hero-trust kit-room-note">
            A public room is public: leave out names, exact addresses, phone
            numbers and email addresses.
          </p>
        </section>

        <div className="site marketing">
          <section id="explore" aria-labelledby="explore-heading">
            <h2 id="explore-heading">Examples you can ask about</h2>
            <p className="section-lead">
              Everyday problems work best—home, neighborhood, pets, and
              practical next steps.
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
              <Link href="/problems">Browse problems</Link>
              {" · "}
              <Link href="/knowledge">Explore knowledge</Link>
              {" · "}
              <Link href="/how-it-works">How it works</Link>
            </p>
          </section>

          <section
            className="relay-promo"
            id="networkers"
            aria-labelledby="networkers-heading"
          >
            <p className="eyebrow">02 / The people behind the help</p>
            <h2 id="networkers-heading">Be the person in the chair.</h2>
            <p className="section-lead">
              A <strong>Networker</strong> is someone who helps a community make
              sense of its problems. Bring your own AI/SI to the endpoint with
              an authenticated setup, or start with human effort alone. Many
              volunteers can do high-level curation together, without one
              central subscription having to fund every neighborhood.
            </p>
            <h3>A little attention can go a long way.</h3>
            <p>
              Leave automated curation running on your own computer. It can
              prompt you when something needs human attention, so routine effort
              approaches zero. You stay responsible for review and any replies.
            </p>
            <p>
              “Guy in the chair” is a cultural shorthand, not the product role.
              Credit:{" "}
              <a
                href="https://oddrev.com/2020/03/20/my-hero-ned-leeds-the-guy-in-the-chair/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Rev. Will Nicholas, My Hero: Ned Leeds, the Guy in the Chair
              </a>
              .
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
            <h3>How Networkers help</h3>
            <ol className="steps kit-steps">
              <li>
                <strong>Belong</strong>
                <p>
                  Help in the groups and neighborhoods where you already
                  participate.
                </p>
              </li>
              <li>
                <strong>Bring your own setup</strong>
                <p>
                  Use a compatible AI/SI agent through the authenticated
                  endpoint, or work by hand. The endpoint agent is up to you.
                </p>
              </li>
              <li>
                <strong>Gather shallowly</strong>
                <p>
                  Enable Networker features in the extension when ready. Gather
                  only through your own active browsing session; no deep
                  scraping or headless login.
                </p>
              </li>
              <li>
                <strong>Leave it running</strong>
                <p>
                  On your computer, automated curation can keep working and
                  prompt you when attention is needed. The goal is effort
                  approaching zero, not zero responsibility.
                </p>
              </li>
              <li>
                <strong>Review and reply yourself</strong>
                <p>
                  Batch scrubbing removes identifiers, scrubs photos and turns
                  video into stills; only stills are published. Review any
                  trimmed material before returning it to the origin network.
                  Never auto-post; human replies only.
                </p>
              </li>
              <li>
                <strong>Keep the lesson</strong>
                <p>
                  Publish redacted, useful problem and solution details to the
                  public record. Not every chat post becomes a ticket.
                </p>
              </li>
            </ol>
            <div className="cta-row">
              <Link className="btn-primary" href="/networkers">
                Help as a Networker
              </Link>
              <Link className="btn-secondary" href="/extension">
                Explore the extension
              </Link>
            </div>
          </section>

          <section id="transparency" aria-labelledby="transparency-heading">
            <p className="eyebrow">03 / Shared knowledge</p>
            <h2 id="transparency-heading">Know what the community knows.</h2>
            <p className="section-lead">
              Learn from nearby stories, not just answers hidden inside a
              private chat. Know exactly which facts are published by inspecting
              the regional Relay git record: the facts, what has been said about
              a problem, its history, and the useful details of possible
              solutions. The public path is designed to show redacted records,
              without personal identifiers, so the lesson can remain useful
              without exposing the people involved.
            </p>
            <p>
              Public record: problem · redacted facts · solution detail ·
              history. No raw PII on public server tips. The pipeline is
              designed to remove identifiers; it is not a promise of perfect
              anonymity.
            </p>
            <figure className="section-graphic kit-concept-art">
              <img
                src="/dossier.svg"
                width={560}
                height={360}
                alt="Illustrative redacted public problem record"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Concept illustration · not a product screenshot
              </figcaption>
            </figure>
            <p>
              <Link href="/knowledge">Explore knowledge</Link>
              {" · "}
              <Link href="/problems">Browse problems</Link>
            </p>
          </section>

          <section id="businesses" aria-labelledby="businesses-heading">
            <p className="eyebrow">04 / Good neighbors</p>
            <h2 id="businesses-heading">Sometimes the next step is local.</h2>
            <p className="section-lead">
              A nearby story can point to a local recommendation or service that
              may provide the end help. Businesses are welcome as good
              neighbors, not purchased leads. Joining at $0 is the preference,
              and businesses may ignore any request. There is no obligation to
              buy, respond or participate.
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
                For local businesses
              </Link>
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

          <section id="safety" aria-labelledby="safety-heading">
            <p className="eyebrow">05 / Simple Max</p>
            <h2 id="safety-heading">Keep public help free.</h2>
            <p className="section-lead" id="simple-max">
              Public chat and channel AI/SI are free. Useful community knowledge
              should not depend on a paid subscription or live only in isolated
              private contexts. No ads, paid rankings, tip pressure or
              artificial feature gates on the public path. Private help is a
              planned paid lane for privacy and infrastructure, not a way to buy
              better public intelligence.
            </p>
            <p>
              <Link href="/how-it-works">How it works</Link>
              {" · "}
              <Link href="/about">About</Link>
              {" · "}
              <Link href="/privacy">Privacy</Link>
            </p>
          </section>

          <section id="vision" aria-labelledby="vision-heading">
            <p className="eyebrow">06 / A shared utility</p>
            <h2 id="vision-heading">A community-scale public utility.</h2>
            <p className="section-lead">
              Volunteers and their own automated bots make shared curation
              possible now, one community at a time. MyProblem is the community
              version of Clevertree’s public-utility vision: free public access
              to useful AI/SI. Clevertree LLC ships today; the nonprofit utility
              is an intent, not a recognized nonprofit or a city-scale service.
              Georgia and Israel are pilots.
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
              <a href="https://clevertree.net">Explore Clevertree’s vision</a>
              {" · "}
              <Link href="/dev">Developer docs</Link>
            </p>
          </section>

          <section id="faq" aria-labelledby="faq-heading" className="kit-faq">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-heading">Good to know.</h2>
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
