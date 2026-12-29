import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us & Board of Directors | Integrated Facility Management Company in India",
  description:
    "Meet Ina TechFM's Board of Directors—Ranjit Patil (CEO & Co-Founder), Lipson Paul (Executive Director), and Jose TP (Managing Director). Trusted by 290+ clients across 55+ cities in India with 3,000+ employees managing 78 Mn+ sq ft since 2018.",
  alternates: {
    canonical: "https://www.inatechfm.com/about",
  },
  keywords: [
    "About Ina TechFM",
    "Ina TechFM Directors",
    "Ina TechFM Board of Directors",
    "Ranjit Patil Ina TechFM",
    "Lipson Paul Ina TechFM",
    "Jose TP Ina TechFM",
    "Facility Management Company India",
    "Ina TechFM Leadership",
    "Pan-India Facility Management Network",
    "Engineering O&M Company India",
  ],
  openGraph: {
    title: "About Ina TechFM | Leadership & Facility Management Experts Across 55+ Cities",
    description:
      "Discover Ina TechFM's journey since 2018, our Board of Directors (Ranjit Patil, Lipson Paul, Jose TP), and Pan-India presence managing 78 Mn+ sq ft across 55+ cities.",
    url: "https://www.inatechfm.com/about",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "About Ina TechFM" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Ina TechFM | Leadership & Facility Management in India",
    description: "Meet Ina TechFM's Board of Directors and leadership team driving facility management across 55+ Indian cities.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "About Ina TechFM & Board of Directors",
      url: "https://www.inatechfm.com/about",
      mainEntity: { "@id": "https://www.inatechfm.com/#organization" },
      about: [
        { "@id": "https://www.inatechfm.com/about#ranjit-patil" },
        { "@id": "https://www.inatechfm.com/about#lipson-paul" },
        { "@id": "https://www.inatechfm.com/about#jose-tp" },
      ],
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.inatechfm.com" },
          { "@type": "ListItem", position: 2, name: "About Us", item: "https://www.inatechfm.com/about" },
        ],
      },
    },
    {
      "@type": "ItemList",
      name: "Ina TechFM Board of Directors & Leadership Team",
      url: "https://www.inatechfm.com/about#leadership",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Person",
            "@id": "https://www.inatechfm.com/about#ranjit-patil",
            name: "Ranjit Patil",
            jobTitle: "CEO & Co-Founder",
            description:
              "With 20+ years in client solutions and facility management, Mr. Ranjit is known for his client-first approach and expertise in strategic growth and technology-driven FM.",
            image: "https://www.inatechfm.com/director%20photos/Ranjit%20patil%20sir.jpeg",
            url: "https://www.inatechfm.com/about#ranjit-patil",
            mainEntityOfPage: "https://www.inatechfm.com/about",
            sameAs: ["https://www.linkedin.com/in/ranjit-patil-63a820169/"],
            worksFor: { "@id": "https://www.inatechfm.com/#organization" },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Person",
            "@id": "https://www.inatechfm.com/about#lipson-paul",
            name: "Lipson Paul",
            jobTitle: "Executive Director & Co-Founder",
            description:
              "A finance and business strategy specialist with 16+ years of global FM experience, Mr. Lipson has led business transformation and drives operational excellence.",
            image: "https://www.inatechfm.com/director%20photos/lipson%20sir-whimsi.jpeg",
            url: "https://www.inatechfm.com/about#lipson-paul",
            mainEntityOfPage: "https://www.inatechfm.com/about",
            sameAs: ["https://www.linkedin.com/in/lipsonpaul/"],
            worksFor: { "@id": "https://www.inatechfm.com/#organization" },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Person",
            "@id": "https://www.inatechfm.com/about#jose-tp",
            name: "Jose TP",
            jobTitle: "Managing Director & Co-Founder",
            description:
              "An engineering professional with 25+ years in Integrated Technical Facility Management, Mr. Jose is a first-generation entrepreneur who built a strong foundation for sustainable growth.",
            image: "https://www.inatechfm.com/director%20photos/jose%20sir-whimsi.jpeg",
            url: "https://www.inatechfm.com/about#jose-tp",
            mainEntityOfPage: "https://www.inatechfm.com/about",
            sameAs: ["https://www.linkedin.com/in/josetp/"],
            worksFor: { "@id": "https://www.inatechfm.com/#organization" },
          },
        },
      ],
    },
  ],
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
