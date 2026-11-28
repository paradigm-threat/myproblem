import Link from "next/link";
import { PublicChatShell } from "@/components/chat/PublicChatShell";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeArt } from "@/components/ThemeArt";
import { VisionStrip } from "@/components/VisionStrip";
import { resolveChannel } from "@/lib/chat/channels";
import {
  BUSINESS_PDF_PATH,
  CONTACT_EMAIL,
  SI_FULL,
} from "@/lib/contact";

const PRINCIPLES = [
  {
    title: "Simple Max",
    body: "Minimal UI by default; advanced tools available but out of the way. Full public-path capability—no premium unlocks, ads, or artificial feature gates.",
  },
  {
    title: "Thorough over instant",
    body: "Investigations wait for capacity rather than cutting corners for speed.",
  },
  {
    title: "Silence is allowed",
    body: "Businesses may ignore a public request. No response timer, score, or penalty.",
  },
  {
    title: "No paid ranking",
    body: "Lessons and businesses are not sold ranking positions.",
  },
  {
    title: "No card for public help",
    body: "Public chat and AI do not require payment. Private chat is a separate paid lane when it ships.",
  },
  {
    title: "Posted rules only",
    body: "Regional restrictions must be published. No hidden shadow censorship.",
  },
] as const;

const HOME_CHANNEL = resolveChannel("mp-general");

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
                Public utility · Georgia &amp; Israel pilots ·{" "}
                <Link href="/dev">Dev</Link>
              </p>
              <h1 id="hero-heading" className="hero-title">
                Help belongs to everyone.
              </h1>
              <p className="hero-lead">
                Public help and intelligence. Free, without an account.
              </p>
            </div>
          </div>
          <div className="site hero-chat-room">
            <PublicChatShell channel={HOME_CHANNEL} compact />
          </div>
        </section>

        <VisionStrip />

        <div className="site">
          <section
            className="relay-promo"
            id="networkers"
            aria-labelledby="networkers-heading"
          >
            <p className="eyebrow">Relay · Simple Max · Networkers</p>
            <h2 id="networkers-heading">Be the guy in the chair.</h2>
            <p className="section-lead">
              Seen that movie? Remember the guy in the chair—the calm operator
              keeping everyone connected? Spider-Man made the joke later. If you
              want to be that person for neighbors nearby (or a cause you already
              follow), become a <strong>Networker</strong>. Same browsing you
              already do—organized so it yields meaningful outcomes. (&ldquo;Guy
              in the chair&rdquo; is unofficial promo shorthand; the product role
              is Networker.)
            </p>
            <div className="relay-promo-duo">
              <figure className="section-graphic">
                <ThemeArt
                  base="/networkers-guy-in-chair"
                  ext="jpg"
                  alt="Networker at a desk with headset and dual monitors showing community help dashboards and a local map"
                  width={1024}
                  height={576}
                />
              </figure>
              <figure className="section-graphic relay-promo-portrait">
                <ThemeArt
                  base="/networkers-guy-in-chair-portrait"
                  ext="jpg"
                  usePortrait={false}
                  alt="Close-up of the Networker in the chair—headset on, command-center smile"
                  width={768}
                  height={1024}
                />
              </figure>
            </div>
            <div className="cta-row">
              <a className="btn-primary" href="/extension">
                Get Clevertree Chat extension
              </a>
              <a className="btn-secondary" href="#room">
                Just asking for help? Jump to the public room
              </a>
            </div>

            <h3>How Networkers work</h3>
            <ol className="steps">
              <li>
                <strong>Belong</strong>
                <p>
                  You already visit the communities you want to help. Sign into a
                  few familiar pages—no new audience to build.
                </p>
              </li>
              <li>
                <strong>Gather</strong>
                <p>
                  Use the Relay Chrome extension (primary tool for now): the side
                  panel reads what is already visible in your session and turns
                  relevant posts into ticket candidates.
                </p>
              </li>
              <li>
                <strong>Batch</strong>
                <p>
                  Captures land in a private queue. The server scrubs PII,
                  sanitizes media, and files topics—not raw feed dumps on a
                  public channel.
                </p>
              </li>
              <li>
                <strong>Human replies</strong>
                <p>
                  After review, clean status updates can return to the origin
                  networks. People being helped just reply where they already
                  scroll.
                </p>
              </li>
            </ol>

            <h3>Safety</h3>
            <ul>
              <li>Batch intake — not a live firehose</li>
              <li>Scrub PII (names, phones, streets, payment handles)</li>
              <li>Sanitize photos; reduce video to choice stills</li>
              <li>Human or AI review before trim post-back</li>
              <li>Never auto-post to the origin social network</li>
              <li>Extension never holds the Bunny storage key</li>
            </ul>

            <div id="extension" className="networker-tool">
              <h3 id="extension-heading">
                The tool: Clevertree Chat (Chrome extension)
              </h3>
              <p>
                <strong>
                  One extension for public chat and optional Networker gather.
                </strong>{" "}
                Install Clevertree Chat for the IRC + SI side panel on any site
                (MyProblem → <code>#mp-general</code>). Turn Networker on in
                Options when you gather from groups you already visit. Read-only
                gather. No automatic posting. Desktop Chrome side panel.
              </p>
              <div className="cta-row">
                <a className="btn-primary" href="/extension">
                  Extension page + download
                </a>
                <a
                  className="btn-secondary"
                  href="/downloads/clevertree-chat-extension.zip"
                  download
                >
                  Download .zip
                </a>
                <a
                  className="btn-secondary"
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Relay for Networkers — want to help")}`}
                >
                  Email to help
                </a>
              </div>

              <div id="install">
                <h4>Install (load unpacked)</h4>
                <ol>
                  <li>
                    Download{" "}
                    <a href="/downloads/clevertree-chat-extension.zip">
                      clevertree-chat-extension.zip
                    </a>{" "}
                    (same file as{" "}
                    <a href="https://clevertree.chat/extension">
                      clevertree.chat/extension
                    </a>
                    ).
                  </li>
                  <li>
                    Chrome → <code>chrome://extensions</code> → Developer mode →{" "}
                    <strong>Load unpacked</strong> → select the unzipped{" "}
                    <code>clevertree-chat-extension</code> folder
                  </li>
                  <li>
                    For Networker gather: Options → enable Networker → open a
                    logged-in group page → <strong>Refresh / Gather</strong> when
                    the collection is stale
                  </li>
                </ol>
                <p className="muted">
                  Leave the tab open while gathering. Never auto-posts. Humans
                  still paste origin replies when needed. Forest guest nicks mint
                  on first send if you have not chosen a name.
                </p>
              </div>
            </div>
          </section>

          <section id="businesses" aria-labelledby="businesses-heading">
            <p className="eyebrow">Local shops · public free · private optional</p>
            <h2 id="businesses-heading">Good businesses are good neighbors.</h2>
            <p className="section-lead">
              Answer questions in your community. Share what you know. Sometimes
              a helpful conversation becomes paid work. Public participation is
              free.
            </p>
            <figure className="section-graphic">
              <ThemeArt
                base="/businesses"
                alt="Local business answering community questions, then optional paid service"
                width={1024}
                height={512}
              />
            </figure>
            <p>
              Someone asks why their car makes an unfamiliar sound. A mechanic
              offers useful guidance in the public room. The person may thank
              them, leave an optional tip when available, or bring the car in for
              paid work. No purchased lead and no hiring obligation.
            </p>
            <div className="cta-row">
              <a className="btn-primary" href="#room">
                Visit the public room
              </a>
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
          </section>

          <section id="investors" aria-labelledby="investors-heading">
            <p className="eyebrow">Infrastructure · Relay-compatible · posted rules</p>
            <h2 id="investors-heading">Help build the network.</h2>
            <p className="section-lead">
              Free public intelligence needs real infrastructure. Fund capacity
              or operate a compatible Relay node under publicly posted rules. No
              promised return.
            </p>
            <figure className="section-graphic">
              <ThemeArt
                base="/investors"
                alt="Regional infrastructure on a Relay-compatible mesh with posted public rules"
                width={1024}
                height={576}
              />
            </figure>
            <p>
              Fund capacity without operating it yourself, or host hardware and
              connect to the wider network. Operators must keep cross-network
              compatibility based on the Relay Vision—incompatible isolation is
              not acceptable.
            </p>
            <div className="cta-row">
              <a
                className="btn-primary"
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Infrastructure participation — MyProblem")}`}
              >
                Discuss infrastructure participation
              </a>
              <Link className="btn-secondary" href="/rules">
                Posted rules
              </Link>
            </div>
          </section>

          <section id="simple-max" aria-labelledby="simple-max-heading">
            <h2 id="simple-max-heading">Simple Max</h2>
            <p className="section-lead">
              Relay enforces a product principle called{" "}
              <strong className="emph">Simple Max</strong> across CleverTree
              products—not a marketing campaign, a default. Public chat and AI
              stay free. Private chat is the paid lane when it ships.
            </p>
            <ul className="steps" style={{ listStyle: "none", padding: 0 }}>
              <li>
                <strong>Simple</strong>
                <p>
                  The default interface stays minimal. Advanced features remain
                  available, but stay out of the way until needed.
                </p>
              </li>
              <li>
                <strong>Max</strong>
                <p>
                  Capability is not locked behind premium tiers, upsells, or
                  advertising. Limits exist only for capacity and safety—not as
                  a funnel.
                </p>
              </li>
            </ul>

            <h3>How we run</h3>
            <ul>
              <li>No salaries, and no subscription for public help.</li>
              <li>
                Donations welcome for the public utility; people who cannot
                donate get the same public help.
              </li>
              <li>
                Thorough does not mean slow to notice—daily ops review batch
                signals and ship updates often the next day.
              </li>
            </ul>
            <p>
              <Link href="/rules">Posted rules</Link>
              {" · "}
              <Link href="/privacy">Privacy</Link>
              {" · "}
              <Link href="/disclaimers">Disclaimers</Link>
              {" · "}
              <Link href="/dev">Dev</Link>
            </p>
          </section>

          <section id="lanes" aria-labelledby="lanes-heading">
            <h2 id="lanes-heading">The same help. A different privacy boundary.</h2>
            <figure className="section-graphic">
              <ThemeArt
                base="/people"
                alt="Neighbors getting public help in a shared room—no account required"
                width={1024}
                height={576}
              />
            </figure>
            <ul>
              <li>
                <strong>Public</strong> — free, no account, public conversations,
                people and SI, optional support only.
              </li>
              <li>
                <strong>Private</strong> — mediated ticket, same help quality,
                metered model usage, infrastructure and provider costs. Payment
                covers private service, not superior intelligence.
              </li>
            </ul>
          </section>

          <section id="nothing-hidden" aria-labelledby="nothing-hidden-heading">
            <h2 id="nothing-hidden-heading">Nothing hidden.</h2>
            <p className="section-lead">
              Every participating Relay network must publish its rules. Local
              legal restrictions must be visible. No hidden shadow censorship.
            </p>
            <p>
              <Link href="/rules">Posted rules</Link>
              {" · "}
              <Link href="/privacy">Privacy</Link>
              {" · "}
              <Link href="/disclaimers">Disclaimers</Link>
            </p>
          </section>

          <section id="si-different" aria-labelledby="si-heading">
            <h2 id="si-heading">Why this {SI_FULL} is different</h2>
            <p className="section-lead">
              Batch SI on metered providers, driven by posted rules and knowledge.
              Scratch dies with the job; standing memory is only what rules
              write. Public help never requires a card.
            </p>
          </section>

          <section id="virtues" aria-labelledby="virtues-heading">
            <h2 id="virtues-heading">Operating principles</h2>
            <div className="plan-grid">
              {PRINCIPLES.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="regions" aria-labelledby="regions-heading">
            <h2 id="regions-heading">Pilot regions</h2>
            <p className="section-lead">
              Product, merchants, and knowledge base are scoped to these places.
              Expand by request as new region partitions.
            </p>
            <ul className="regions">
              <li className="chip">
                <span className="chip-dot" aria-hidden="true" />
                Georgia, USA
              </li>
              <li className="chip">
                <span className="chip-dot" aria-hidden="true" />
                Israel
              </li>
            </ul>
            <p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Region interest — MyProblem")}`}
              >
                Email region interest
              </a>
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
