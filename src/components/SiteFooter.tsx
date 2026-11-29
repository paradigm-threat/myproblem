import Image from "next/image";
import Link from "next/link";
import {
  BUSINESS_PDF_PATH,
  CONTACT_EMAIL,
  RELAY_URL,
  SITE_URL,
} from "@/lib/contact";

const COPY = {
  en: {
    nav: "Footer",
    use: "Use",
    getHelp: "Get help",
    getHelpHref: "/#room",
    howItWorks: "How it works",
    knowledge: "Knowledge",
    problems: "Problems",
    businesses: "Businesses",
    privateHelp: "Private help (planned)",
    connect: "Connect",
    networkers: "Networkers",
    extension: "Extension (preview)",
    georgia: "Georgia",
    israel: "Israel",
    funding: "Funding",
    accountability: "Accountability",
    about: "About",
    rules: "Posted rules",
    privacy: "Privacy",
    disclaimers: "Disclaimers",
    terms: "Terms",
    dev: "Dev",
    businessPdf: "Business PDF",
    operated:
      "Operated by Clevertree LLC (Georgia). Pilots in Georgia and Israel. Public help should stay free. Developer docs use the term SI (Super Intelligence) for the organizing AI.",
  },
  he: {
    nav: "כותרת תחתונה",
    use: "שימוש",
    getHelp: "קבלת עזרה",
    getHelpHref: "/il#room",
    howItWorks: "איך זה עובד",
    knowledge: "ידע",
    problems: "בעיות",
    businesses: "עסקים",
    privateHelp: "עזרה פרטית (מתוכנן)",
    connect: "חיבור",
    networkers: "מחברים",
    extension: "תוסף (תצוגה מקדימה)",
    georgia: "ג׳ורג׳יה",
    israel: "ישראל",
    funding: "מימון",
    accountability: "אחריות",
    about: "אודות",
    rules: "כללים",
    privacy: "פרטיות",
    disclaimers: "הבהרות",
    terms: "תנאים",
    dev: "מפתחים",
    businessPdf: "PDF לעסקים",
    operated:
      "מופעל על ידי Clevertree LLC (ג׳ורג׳יה, ארה״ב). פיילוטים בג׳ורג׳יה ובישראל. עזרה ציבורית צריכה להישאר חינמית. במסמכי המפתחים, ה־AI המארגן נקרא SI (Super Intelligence).",
  },
} as const;

type Props = {
  /** "he" on the Hebrew landing page; links still point to English pages. */
  locale?: "en" | "he";
};

export function SiteFooter({ locale = "en" }: Props = {}) {
  const t = COPY[locale];
  const enLink = locale === "he" ? ({ hrefLang: "en" } as const) : {};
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
      <nav className="footer-nav" aria-label={t.nav}>
        <div className="footer-col">
          <p className="footer-col-label">{t.use}</p>
          <Link href={t.getHelpHref}>{t.getHelp}</Link>
          <Link href="/how-it-works" {...enLink}>
            {t.howItWorks}
          </Link>
          <Link href="/knowledge" {...enLink}>
            {t.knowledge}
          </Link>
          <Link href="/problems" {...enLink}>
            {t.problems}
          </Link>
          <Link href="/businesses" {...enLink}>
            {t.businesses}
          </Link>
          <span className="footer-muted">{t.privateHelp}</span>
        </div>
        <div className="footer-col">
          <p className="footer-col-label">{t.connect}</p>
          <Link href="/networkers" {...enLink}>
            {t.networkers}
          </Link>
          <Link href="/extension" {...enLink}>
            {t.extension}
          </Link>
          <Link href="/regions/georgia" {...enLink}>
            {t.georgia}
          </Link>
          <Link href="/regions/israel" {...enLink}>
            {t.israel}
          </Link>
          <Link href="/funding" {...enLink}>
            {t.funding}
          </Link>
          <a href="https://clevertree.chat" rel="noopener noreferrer">
            Clevertree Chat
          </a>
        </div>
        <div className="footer-col">
          <p className="footer-col-label">{t.accountability}</p>
          <Link href="/about" {...enLink}>
            {t.about}
          </Link>
          <Link href="/rules" {...enLink}>
            {t.rules}
          </Link>
          <Link href="/privacy" {...enLink}>
            {t.privacy}
          </Link>
          <Link href="/disclaimers" {...enLink}>
            {t.disclaimers}
          </Link>
          <Link href="/terms" {...enLink}>
            {t.terms}
          </Link>
          <Link href="/dev" {...enLink}>
            {t.dev}
          </Link>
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
          {t.businessPdf}
        </a>
        {" · "}
        <a href={RELAY_URL} rel="noopener noreferrer" target="_blank">
          Relay
        </a>
        {" · "}
        <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a>
      </p>
      <p>{t.operated}</p>
    </footer>
  );
}
