import type { Metadata } from "next";
import { HashSectionRedirect } from "@/components/HashSectionRedirect";
import { SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "For businesses",
  description: "Local businesses on MyProblem.",
  alternates: { canonical: `${SITE_URL}/#businesses` },
  robots: { index: false, follow: true },
};

export default function BusinessesRedirectPage() {
  return <HashSectionRedirect hash="businesses" />;
}
