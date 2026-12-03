import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Facility Management & Engineering Inquiries",
  description:
    "Contact Ina TechFM for integrated facility management, technical engineering, MEP maintenance, energy audits, and transition services across India. Call +91-9326906715 or visit our Thane HQ.",
  alternates: {
    canonical: "https://www.inatechfm.com/contact",
  },
  keywords: [
    "Contact Ina TechFM",
    "Facility Management Inquiry India",
    "Ina TechFM Thane Office",
    "MEP Maintenance Quote India",
  ],
  openGraph: {
    title: "Contact Ina TechFM | Integrated Facility Management Services",
    description:
      "Reach out to Ina TechFM for tailored facility management, hard FM, technical services, and energy audits across 55+ Indian cities.",
    url: "https://www.inatechfm.com/contact",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Contact Ina TechFM" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Ina TechFM | Facility Management Services",
    description: "Get in touch with Ina TechFM for facility management and engineering solutions.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Ina TechFM",
  url: "https://www.inatechfm.com/contact",
  mainEntity: { "@id": "https://www.inatechfm.com/#organization" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.inatechfm.com" },
      { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.inatechfm.com/contact" },
    ],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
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
