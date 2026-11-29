import type { Metadata } from "next";
import { HashSectionRedirect } from "@/components/HashSectionRedirect";
import { SITE_URL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "How we run",
  robots: { index: false, follow: true },
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function HowWeRunRedirect() {
  return <HashSectionRedirect path="/about" hash="simple-max" />;
}
