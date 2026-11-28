import type { Metadata } from "next";
import { HashSectionRedirect } from "@/components/HashSectionRedirect";
import { SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "How we run",
  description: "Simple Max and how MyProblem runs.",
  alternates: { canonical: `${SITE_URL}/#simple-max` },
  robots: { index: false, follow: true },
};

export default function HowWeRunRedirectPage() {
  return <HashSectionRedirect hash="simple-max" />;
}
