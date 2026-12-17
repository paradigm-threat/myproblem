import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { IBM_Plex_Mono, Literata, Public_Sans } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { CONTACT_EMAIL, OG_IMAGE, SITE_URL } from "@/lib/contact";
import { SITE_THEME_BOOT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101E29" },
    { media: "(prefers-color-scheme: light)", color: "#F4F7F6" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MyProblem | Free public help for all, with Networkers",
    template: "%s · MyProblem",
  },
  description:
    "Ask for free public help or bring your own AI/SI as a Networker. Learn from nearby stories, redacted problem histories and local recommendations. Georgia and Israel pilots.",
  applicationName: "MyProblem",
  category: "technology",
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/icons/icon-152.png", sizes: "152x152", type: "image/png" },
      { url: "/icons/icon-167.png", sizes: "167x167", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    title: "Help belongs to everyone — MyProblem Networkers",
    description:
      "Ask for free public help or bring your own AI/SI as a Networker. Share local knowledge and learn from redacted problem histories.",
    url: SITE_URL,
    siteName: "MyProblem",
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Help belongs to everyone — MyProblem Networkers",
    description:
      "Ask for free public help or bring your own AI/SI as a Networker. Share local knowledge and learn from redacted problem histories.",
    images: [OG_IMAGE.url],
  },
  appleWebApp: {
    capable: true,
    title: "MyProblem",
    statusBarStyle: "black-translucent",
  },
  alternates: { canonical: SITE_URL },
  authors: [{ name: "MyProblem", url: SITE_URL }],
  creator: "MyProblem",
  publisher: "MyProblem",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  other: {
    "contact:email": CONTACT_EMAIL,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${literata.variable} ${publicSans.variable} ${plexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: SITE_THEME_BOOT_SCRIPT }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <JsonLd />
        <ServiceWorkerRegister />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
