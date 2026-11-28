import type { Metadata } from "next";
import { HashSectionRedirect } from "@/components/HashSectionRedirect";
import { SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Funding and node operation",
  description: "Fund capacity or operate Relay-compatible hardware.",
  alternates: { canonical: `${SITE_URL}/#investors` },
  robots: { index: false, follow: true },
};

export default function InvestorsRedirectPage() {
  return <HashSectionRedirect hash="investors" />;
}
