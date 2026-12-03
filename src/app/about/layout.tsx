import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Integrated Facility Management Company in India",
  description:
    "Learn about Ina TechFM—trusted by 290+ clients across 55+ cities in India with 3,000+ employees managing 78 Mn+ sq ft of commercial, healthcare, hospitality, and industrial facilities since 2018.",
  alternates: {
    canonical: "https://inatechfmglobal.com/about",
  },
  keywords: [
    "About Ina TechFM",
    "Facility Management Company India",
    "Ina TechFM Leadership",
    "Pan-India Facility Management Network",
    "Engineering O&M Company India",
  ],
  openGraph: {
    title: "About Ina TechFM | Facility Management Experts Across 55+ Cities",
    description:
      "Discover Ina TechFM's journey since 2018, our mission, leadership team, and Pan-India presence managing 78 Mn+ sq ft across 55+ cities.",
    url: "https://inatechfmglobal.com/about",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "About Ina TechFM" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Ina TechFM | Facility Management Company in India",
    description: "Discover Ina TechFM's mission, leadership, and Pan-India facility management presence.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Ina TechFM",
  url: "https://inatechfmglobal.com/about",
  mainEntity: { "@id": "https://inatechfmglobal.com/#organization" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://inatechfmglobal.com" },
      { "@type": "ListItem", position: 2, name: "About Us", item: "https://inatechfmglobal.com/about" },
    ],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
