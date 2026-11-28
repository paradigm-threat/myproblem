import type { Metadata } from "next";
import { HashSectionRedirect } from "@/components/HashSectionRedirect";
import { SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Networkers",
  description: "Become a Networker on MyProblem.",
  alternates: { canonical: `${SITE_URL}/#networkers` },
  robots: { index: false, follow: true },
};

export default function NetworkersRedirectPage() {
  return <HashSectionRedirect hash="networkers" />;
}
