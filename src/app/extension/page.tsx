import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Clevertree Chat extension",
  description:
    "Install the Clevertree Chat Chrome side panel — public IRC + SI on any site, forest guest nicks, optional Networker in Options.",
  alternates: { canonical: `${SITE_URL}/extension` },
};

const ZIP_URL = "https://clevertree.chat/downloads/clevertree-chat-extension.zip";
const ZIP_LOCAL = "/downloads/clevertree-chat-extension.zip";

/** Clevertree Chat browser extension — chat for everyone; Networker via Options. */
export default function ExtensionPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader variant="demo" />
      <main id="main" className="site">
        <section className="relay-promo" aria-labelledby="ext-heading">
          <p className="eyebrow">Chrome side panel · Clevertree Chat</p>
          <h1 id="ext-heading">Keep the room beside the web.</h1>
          <p className="section-lead">
            The Clevertree Chat extension opens the same IRC + SI debate board
            next to any tab. On MyProblem you land in{" "}
            <code>#mp-general</code> (or a collection channel). Elsewhere you
            join shared <code>#web</code> with a domain chip. First send without
            a name mints a forest guest nick; lock it with a passphrase when you
            want it reserved.
          </p>
          <div className="cta-row">
            <a className="btn-primary" href={ZIP_LOCAL} download>
              Download .zip
            </a>
            <a
              className="btn-secondary"
              href={ZIP_URL}
              rel="noopener noreferrer"
            >
              Same zip on clevertree.chat
            </a>
            <Link className="btn-secondary" href="/#networkers">
              Networker gather ↓
            </Link>
          </div>

          <h2 id="install">Install (load unpacked)</h2>
          <ol className="steps">
            <li>
              Download and unzip{" "}
              <a href={ZIP_LOCAL}>clevertree-chat-extension.zip</a>.
            </li>
            <li>
              Chrome → <code>chrome://extensions</code> → Developer mode →{" "}
              <strong>Load unpacked</strong>.
            </li>
            <li>
              Select the <code>clevertree-chat-extension</code> folder from the
              zip.
            </li>
            <li>
              Pin Clevertree Chat and open the side panel from the toolbar.
            </li>
          </ol>
          <p className="muted">
            Optional Networker gather (Nextdoor groups, etc.) lives under
            extension <strong>Options</strong> — off by default. Casual ask /
            public room stays on this site; the extension is the exclusive chat
            surface when it is installed.
          </p>
          <p>
            Product page on the chat host:{" "}
            <a
              href="https://clevertree.chat/extension"
              rel="noopener noreferrer"
            >
              clevertree.chat/extension
            </a>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
