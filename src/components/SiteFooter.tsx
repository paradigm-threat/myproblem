import Image from "next/image";
import Link from "next/link";
import {
  BUSINESS_PDF_PATH,
  CONTACT_EMAIL,
  RELAY_URL,
  SITE_URL,
  SI_FOOTER_GLOSS,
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
          <Link href="/#room">Public room</Link>
          <Link href="/#businesses">Businesses</Link>
          <span className="footer-muted">Private tickets (planned)</span>
        </div>
        <div className="footer-col">
          <p className="footer-col-label">Connect</p>
          <Link href="/#networkers">Networkers</Link>
          <Link href="/extension">Clevertree Chat extension</Link>
          <Link href="/#investors">Funding</Link>
          <a href="https://clevertree.chat" rel="noopener noreferrer">
            Clevertree Chat
          </a>
        </div>
        <div className="footer-col">
          <p className="footer-col-label">Accountability</p>
          <Link href="/#simple-max">Simple Max</Link>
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
        <Link href="/#si-different">{SI_FOOTER_GLOSS}</Link> Operated by
        Clevertree LLC (Georgia). Pilots in Georgia and Israel. Public
        intelligence should be free.
      </p>
    </footer>
  );
}
