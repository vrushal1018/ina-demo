import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers at Ina TechFM | Facility Management & Engineering Jobs",
  description:
    "Explore career opportunities at Ina TechFM. Join our team of 3,000+ facility management engineers, technical supervisors, HVAC specialists, and operations leaders across India.",
  alternates: {
    canonical: "https://inatechfmglobal.com/careers",
  },
  keywords: [
    "Careers at Ina TechFM",
    "Facility Management Jobs India",
    "MEP Engineering Jobs",
    "Technical Supervisor Jobs",
    "Key Account Manager FM Jobs",
  ],
  openGraph: {
    title: "Careers at Ina TechFM | Engineering & Facility Management Jobs",
    description:
      "Apply for open positions in technical facility management, operations, and engineering across India.",
    url: "https://inatechfmglobal.com/careers",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Careers at Ina TechFM" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Ina TechFM | Open Positions",
    description: "Explore engineering and facility management job openings at Ina TechFM.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Careers at Ina TechFM",
  url: "https://inatechfmglobal.com/careers",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://inatechfmglobal.com" },
      { "@type": "ListItem", position: 2, name: "Careers", item: "https://inatechfmglobal.com/careers" },
    ],
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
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
