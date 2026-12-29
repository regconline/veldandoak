import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { SITE, siteUrl } from "@/lib/site";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

// Google Search Console HTML-tag verification. Paste the code from Search Console here
// (only the content="..." value), or set GOOGLE_SITE_VERIFICATION in Vercel.
const GOOGLE_VERIFICATION = process.env.GOOGLE_SITE_VERIFICATION || "";
const BING_VERIFICATION = process.env.BING_SITE_VERIFICATION || "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: DEFAULT_TITLE, template: "%s | VELD AND OAK" },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE.name,
  keywords: ["marketing for construction companies", "construction company marketing South Africa", "builder marketing", "solar installer marketing", "solar company marketing South Africa", "websites for builders", "Google Business Profile for builders", "Facebook adverts for solar installers"],
  authors: [{ name: SITE.legalName }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  category: "Marketing for construction companies and solar installers",
  openGraph: { type: "website", siteName: SITE.name, locale: "en_ZA", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "VELD AND OAK" }] },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, images: ["/og.jpg"] },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 } },
  verification: {
    ...(GOOGLE_VERIFICATION ? { google: GOOGLE_VERIFICATION } : {}),
    ...(BING_VERIFICATION ? { other: { "msvalidate.01": BING_VERIFICATION } } : {}),
  },
};
export const viewport: Viewport = { themeColor: "#10110d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>{children}</body>
    </html>
  );
}
