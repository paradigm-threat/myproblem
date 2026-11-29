import {
  CONTACT_EMAIL,
  RELAY_SOURCE_URL,
  RELAY_URL,
  SITE_URL,
} from "@/lib/contact";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "MyProblem",
        url: SITE_URL,
        email: CONTACT_EMAIL,
        logo: `${SITE_URL}/icons/icon-512.png`,
        sameAs: [
          "https://github.com/paradigm-threat/myproblem",
          "https://gitlab.com/clevertree/myproblem",
          RELAY_SOURCE_URL,
          RELAY_URL,
          "https://clevertree.chat",
        ],
        description:
          "Free public community help with AI-organized findings. Operated by Clevertree LLC (Georgia). Public help stays free; private help is planned.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "MyProblem",
        description:
          "Ask for help, share advice, and discover AI-organized solutions. No account required.",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "MyProblem | Free Community Help & AI Problem Solving",
        description:
          "Get free help with everyday problems. Ask a public community, share advice, and discover AI-organized solutions.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        primaryImageOfPage: `${SITE_URL}/og.jpg`,
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: "About MyProblem",
        description:
          "Simple Max: minimal by default, full public capability without premium gates.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/knowledge#webpage`,
        url: `${SITE_URL}/knowledge`,
        name: "Knowledge · MyProblem",
        description:
          "Curated provisional lessons from community help and AI-organized investigations.",
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#app`,
        name: "MyProblem",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: SITE_URL,
        offers: {
          "@type": "Offer",
          name: "Free public help",
          price: "0",
          priceCurrency: "USD",
          description:
            "Public help room and AI-organized findings are free. No card required. Private help is planned.",
        },
        description:
          "Public help room for everyday problems. People advise; AI organizes findings.",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
