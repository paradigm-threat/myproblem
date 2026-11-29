import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT_EMAIL, OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Clevertree Chat extension",
  description:
    "Developer preview: Chrome load-unpacked extension for public chat and optional Networker gather. Website room stays available without it.",
  alternates: { canonical: `${SITE_URL}/extension` },
  openGraph: {
    title: "Extension · MyProblem",
    description:
      "Clevertree Chat Chrome extension — developer preview (load unpacked).",
    url: `${SITE_URL}/extension`,
    images: [OG_IMAGE],
  },
};

export default function ExtensionPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site marketing">
        <p className="eyebrow">Experimental · developer preview</p>
        <h1 className="hero-title" style={{ fontSize: "clamp(1.8rem, 4vw, 2.4rem)" }}>
          Clevertree Chat extension
        </h1>
        <p className="section-lead">
          One Chrome extension for public chat (side panel on any site) and
          optional Networker gather. This is a <strong>developer preview</strong>
          — install via load unpacked until a store listing ships. The MyProblem
          website room remains available without the extension.
        </p>

        <h2>What it does</h2>
        <ul>
          <li>Public help room in a browser side panel</li>
          <li>
            Optional Networker gather from groups you already visit (Options →
            enable Networker)
          </li>
          <li>Read-only gather. No automatic posting</li>
        </ul>

        <h2>Permissions (summary)</h2>
        <ul>
          <li>Side panel and storage for nick / preferences</li>
          <li>Active-tab access when Networker gather is enabled</li>
          <li>Never holds the Bunny storage key</li>
        </ul>

        <h2 id="install">Install (load unpacked)</h2>
        <ol>
          <li>
            Download{" "}
            <a href="/downloads/clevertree-chat-extension.zip">
              clevertree-chat-extension.zip
            </a>{" "}
            (same file as{" "}
            <a href="https://clevertree.chat/extension">clevertree.chat/extension</a>
            ).
          </li>
          <li>
            Chrome → <code>chrome://extensions</code> → Developer mode →{" "}
            <strong>Load unpacked</strong> → select the unzipped{" "}
            <code>clevertree-chat-extension</code> folder
          </li>
          <li>
            For Networker gather: Options → enable Networker → open a logged-in
            group page → <strong>Refresh / Gather</strong> when the collection is
            stale
          </li>
        </ol>
        <p className="muted">
          Leave the tab open while gathering. Humans still paste origin replies
          when needed. Guest names mint on first send if you have not chosen a
          name.
        </p>

        <div className="cta-row">
          <a
            className="btn-primary"
            href="/downloads/clevertree-chat-extension.zip"
            download
          >
            Download .zip
          </a>
          <Link className="btn-secondary" href="/networkers">
            About Networkers
          </Link>
          <Link className="btn-secondary" href="/#room">
            Use the website room
          </Link>
          <a
            className="btn-secondary"
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Extension feedback — MyProblem")}`}
          >
            Feedback
          </a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
