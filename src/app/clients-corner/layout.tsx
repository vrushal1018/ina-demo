import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clients Corner | Trusted Partners Across Hospitality, Healthcare & IT",
  description:
    "Explore Ina TechFM's 290+ enterprise clients and partners across 5-star hospitality, shopping malls, multi-specialty healthcare, IT/ITES parks, residential townships, and corporate towers in India.",
  alternates: {
    canonical: "https://inatechfmglobal.com/clients-corner",
  },
  keywords: [
    "Ina TechFM Clients",
    "Facility Management Partners India",
    "Hospitality Facility Management Clients",
    "Healthcare Facility Management Clients",
    "Commercial Real Estate FM Clients",
  ],
  openGraph: {
    title: "Clients Corner | Ina TechFM Enterprise Partners",
    description:
      "Trusted by India's leading hospitality, healthcare, retail, residential, and corporate organizations.",
    url: "https://inatechfmglobal.com/clients-corner",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Ina TechFM Clients Corner" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clients Corner | Ina TechFM",
    description: "Explore our verified client facilities and partner networks across India.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Clients Corner - Ina TechFM Partners",
  url: "https://inatechfmglobal.com/clients-corner",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://inatechfmglobal.com" },
      { "@type": "ListItem", position: 2, name: "Clients Corner", item: "https://inatechfmglobal.com/clients-corner" },
    ],
  },
};

export default function ClientsCornerLayout({ children }: { children: React.ReactNode }) {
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
