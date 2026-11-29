import type { Metadata } from "next";
import { HashSectionRedirect } from "@/components/HashSectionRedirect";
import { SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Funding",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE_URL}/funding` },
};

export default function InvestorsRedirect() {
  return <HashSectionRedirect path="/funding" hash="" />;
}
