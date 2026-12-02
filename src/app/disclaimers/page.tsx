import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { OG_IMAGE, SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Disclaimers",
  description:
    "Examples are not prices or forecasts. Public help stays free. Planned features are labeled Planned.",
  alternates: { canonical: `${SITE_URL}/disclaimers` },
  openGraph: {
    title: "Disclaimers · MyProblem",
    description: "Product and legal disclaimers for MyProblem.",
    url: `${SITE_URL}/disclaimers`,
    images: [OG_IMAGE],
  },
};

const EFFECTIVE = "November 29, 2026";

export default function DisclaimersPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" className="site legal-page">
        <p className="eyebrow">Effective {EFFECTIVE}</p>
        <h1 className="legal-title">Disclaimers</h1>
        <ul>
          <li>
            Examples on this site (including token-cost figures) are
            illustrations, not prices, forecasts, or promised returns.
          </li>
          <li>
            Fee caps for node operators remain to be published. Nothing here
            authorizes operation outside accepted limits.
          </li>
          <li>
            Private chat, Stripe tips, and private tickets are{" "}
            <strong>Planned</strong>—not live product. See{" "}
            <code>docs/feature-status.md</code>.
          </li>
          <li>
            Clevertree Chat extension is available on the{" "}
            <a
              href="https://chromewebstore.google.com/detail/clevertree-chat/pbhcpphmeikecencojgnblfkmejfmgol"
              rel="noopener"
            >
              Chrome Web Store
            </a>
            . The website room stays available without it.
          </li>
          <li>
            Educational / public-utility and nonprofit language describes intent
            where noted. Clevertree LLC is a Georgia LLC; do not treat aspirational
            nonprofit wording as a current tax-exempt claim.
          </li>
          <li>
            Public rooms are public. Do not post sensitive personal information.
          </li>
          <li>
            MyProblem is not a doctor, veterinarian, or lawyer. Emergency and
            licensed-care redirects stay on screen. AI organizes help; it can
            make mistakes.
          </li>
        </ul>
        <p>
          <Link href="/terms">Terms</Link> · <Link href="/privacy">Privacy</Link>{" "}
          · <Link href="/about#simple-max">About / Simple Max</Link> ·{" "}
          <Link href="/rules">Posted rules</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
