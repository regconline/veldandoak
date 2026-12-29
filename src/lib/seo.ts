import type { Metadata } from "next";
import { SITE } from "@/lib/site";

// Shared search and social metadata for every public page.
// Titles get " | VELD AND OAK" added by the root layout's title template.

export const DEFAULT_TITLE = "Marketing for Construction Companies & Solar Installers in South Africa | VELD AND OAK";
export const DEFAULT_DESCRIPTION =
  "VELD AND OAK runs the website, Google listing, social media and adverts for construction companies and solar installers across South Africa, so customers find them and call. From R4,950 a month. All done online, nationwide.";

type PageMetaInput = {
  title: string;
  description: string;
  path: string; // e.g. "/packages"
  image?: string;
  absoluteTitle?: boolean;
  noindex?: boolean;
};

export function pageMeta({ title, description, path, image = "/og.jpg", absoluteTitle, noindex }: PageMetaInput): Metadata {
  const ogTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_ZA",
      url: path || "/",
      title: ogTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [image] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
