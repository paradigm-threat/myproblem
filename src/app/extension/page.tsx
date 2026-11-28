import type { Metadata } from "next";
import { HashSectionRedirect } from "@/components/HashSectionRedirect";
import { SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Relay for Networkers",
  description: "Install the Relay Chrome extension — nested under Networkers on the homepage.",
  alternates: { canonical: `${SITE_URL}/#networkers` },
  robots: { index: false, follow: true },
};

/** Old /extension URL → Networkers section (extension is the Networker tool). */
export default function ExtensionRedirectPage() {
  return <HashSectionRedirect hash="networkers" />;
}
