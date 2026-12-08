import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { SITE, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "VELD AND OAK | Photography, Video Production & Content Creation | North West, South Africa", template: "%s | VELD AND OAK" },
  description: "Professional photography, cinematic video production and monthly content creation for businesses. Based in Bloemhof, North West. Available across South Africa.",
  applicationName: SITE.name,
  openGraph: { type: "website", siteName: SITE.name, locale: "en_ZA", images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "VELD AND OAK" }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#10110d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>{children}</body>
    </html>
  );
}
