import Image from "next/image";
import Link from "next/link";
import {
  BUSINESS_PDF_PATH,
  CONTACT_EMAIL,
  RELAY_URL,
  SITE_URL,
} from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="site footer" role="contentinfo">
      <div className="footer-brand">
        <Image
          src="/icons/icon-64.png"
          alt=""
          width={40}
          height={40}
          className="brand-mark"
        />
        <strong>MyProblem</strong>
      </div>
      <nav className="footer-nav" aria-label="Footer">
        <div className="footer-col">
          <p className="footer-col-label">Use</p>
          <Link href="/#room">Get help</Link>
          <Link href="/how-it-works">How it works</Link>
          <Link href="/knowledge">Knowledge</Link>
          <Link href="/problems">Problems</Link>
          <Link href="/businesses">Businesses</Link>
          <span className="footer-muted">Private help (planned)</span>
        </div>
        <div className="footer-col">
          <p className="footer-col-label">Connect</p>
          <Link href="/networkers">Networkers</Link>
          <Link href="/extension">Extension (preview)</Link>
          <Link href="/regions/georgia">Georgia</Link>
          <Link href="/regions/israel">Israel</Link>
          <Link href="/funding">Funding</Link>
          <a href="https://clevertree.chat" rel="noopener noreferrer">
            Clevertree Chat
          </a>
        </div>
        <div className="footer-col">
          <p className="footer-col-label">Accountability</p>
          <Link href="/about">About</Link>
          <Link href="/rules">Posted rules</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/disclaimers">Disclaimers</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/dev">Dev</Link>
        </div>
      </nav>
      <p className="footer-contact">
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        {" · "}
        <a
          href={BUSINESS_PDF_PATH}
          target="_blank"
          rel="noopener noreferrer"
        >
          Business PDF
        </a>
        {" · "}
        <a href={RELAY_URL} rel="noopener noreferrer" target="_blank">
          Relay
        </a>
        {" · "}
        <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a>
      </p>
      <p>
        Operated by Clevertree LLC (Georgia). Pilots in Georgia and Israel.
        Public help should stay free. Developer docs use the term SI (Super
        Intelligence) for the organizing AI.
      </p>
    </footer>
  );
}
