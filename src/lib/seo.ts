import type { Metadata } from "next";

const baseUrl = "https://www.inatechfm.com";

/** Gives each page its own title, description and canonical URL. */
export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = `${baseUrl}${path}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Ina TechFM",
      locale: "en_IN",
      type: "website",
      images: [`${baseUrl}/opengraph-image.png`],
    },
  };
}

