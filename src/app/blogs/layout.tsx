import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs & Insights | Facility Management, HVAC & Sustainability",
  description:
    "Read expert articles and insights from Ina TechFM on HVAC performance, sustainable facility management, technology-driven building operations, and engineering best practices in India.",
  alternates: {
    canonical: "https://inatechfmglobal.com/blogs",
  },
  keywords: [
    "Facility Management Blog",
    "HVAC Maintenance Insights",
    "Sustainable Facility Management India",
    "Ina TechFM Articles",
  ],
  openGraph: {
    title: "Blogs & Insights | Ina TechFM",
    description:
      "Expert insights on HVAC, preventive maintenance, sustainability, and smart facility management.",
    url: "https://inatechfmglobal.com/blogs",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Ina TechFM Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blogs & Insights | Ina TechFM",
    description: "Expert insights on HVAC, preventive maintenance, and sustainable facility management.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Ina TechFM Knowledge Hub",
  url: "https://inatechfmglobal.com/blogs",
  publisher: { "@id": "https://inatechfmglobal.com/#organization" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://inatechfmglobal.com" },
      { "@type": "ListItem", position: 2, name: "Blogs", item: "https://inatechfmglobal.com/blogs" },
    ],
  },
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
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
