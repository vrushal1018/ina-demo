import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Footer from "@/components/Footer";
import ChristmasTheme from "@/components/ChristmasTheme";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1A95D1",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.inatechfm.com"),
  title: {
    default: "Integrated Facility Management Services in India | Ina TechFM",
    template: "%s | Ina TechFM",
  },
  description:
    "Leading facility management company in India delivering integrated facility management services, technical engineering, MEP maintenance, HVAC, energy management, and 24x7 operations across 55+ cities.",
  applicationName: "Ina TechFM",
  alternates: {
    canonical: "https://www.inatechfm.com",
  },
  verification: {
    google: Array.from(
      new Set([
        "vuNUMRvnb2DCgI-X6FaYXt1-rwnlsZqBH9aOv-mMtZ4",
        ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
          ? [process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION]
          : []),
      ])
    ),
    other: {
      "msvalidate.01": "32A6225462D12E6905553C6924838B03",
    },
  },
  keywords: [
    "Integrated Facility Management Services in India",
    "Facility Management Company in India",
    "Facility Management Services",
    "Hard Facility Management Services",
    "Technical Facility Management Services",
    "Engineering Maintenance Services",
    "MEP Maintenance Services India",
    "HVAC Maintenance Services",
    "Predictive Maintenance Services",
    "Preventive Maintenance Services",
    "Facility Transition Management",
    "Energy Management Services",
    "Facility Management Audits",
    "Allied Facility Management Services",
    "Fire Life Safety Maintenance",
    "Plumbing and Sanitation Services",
    "Building Fabric Maintenance",
    "Facility Management Companies in Mumbai",
    "Facility Management Services in Mumbai",
    "Facility Management Company Pan India",
    "Ina TechFM",
    "Facility Management India",
  ],
  authors: [{ name: "Ina TechFM", url: "https://www.inatechfm.com" }],
  creator: "Ina TechFM",
  publisher: "Ina TechFM",
  icons: {
    icon: [
      { url: "/icon.png?v=3", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/icon-192.png?v=3", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: [
      { url: "/apple-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.inatechfm.com",
    siteName: "Ina TechFM",
    title: "Integrated Facility Management Services in India | Ina TechFM",
    description:
      "Leading facility management company in India delivering integrated facility management services, technical engineering, MEP maintenance, energy management, and 24x7 operations across 55+ cities.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ina TechFM - Integrated Facility Management Services in India",
        type: "image/png",
      },
      {
        url: "/Ina TechFM Logo white.png",
        width: 313,
        height: 179,
        alt: "Ina TechFM Logo",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Integrated Facility Management Services in India | Ina TechFM",
    description:
      "Leading facility management company in India delivering integrated facility management services, technical engineering, MEP maintenance, energy management, and 24x7 operations across 55+ cities.",
    images: ["/og-image.png"],
  },
};

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": ["Corporation", "LocalBusiness"],
  "@id": "https://www.inatechfm.com/#organization",
  name: "Ina TechFM",
  alternateName: "Ina TechFM Global",
  url: "https://www.inatechfm.com",
  logo: "https://www.inatechfm.com/Ina%20TechFM%20Logo%20white.png",
  image: "https://www.inatechfm.com/og-image.png",
  description:
    "Leading facility management company in India providing integrated facility management services, technical FM, hard FM, energy management, and engineering maintenance across 55+ cities.",
  foundingDate: "2018",
  telephone: "+91-9326906715",
  email: "connect@inatechfmglobal.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1st Floor, MBC Park, Kasarvadavli, Near Big Mall",
    addressLocality: "Thane (W)",
    addressRegion: "Maharashtra",
    postalCode: "400615",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9326906715",
    contactType: "customer service",
    email: "connect@inatechfmglobal.com",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "City", name: "Mumbai" },
    { "@type": "City", name: "Thane" },
    { "@type": "City", name: "Navi Mumbai" },
    { "@type": "City", name: "Pune" },
    { "@type": "City", name: "Delhi" },
    { "@type": "City", name: "Gurugram" },
    { "@type": "City", name: "Noida" },
    { "@type": "City", name: "Bengaluru" },
    { "@type": "City", name: "Hyderabad" },
    { "@type": "City", name: "Chennai" },
    { "@type": "City", name: "Ahmedabad" },
    { "@type": "City", name: "Kolkata" },
    { "@type": "City", name: "Goa" },
  ],
  founders: [
    {
      "@type": "Person",
      "@id": "https://www.inatechfm.com/about#ranjit-patil",
      name: "Ranjit Patil",
      jobTitle: "CEO & Co-Founder",
      url: "https://www.inatechfm.com/about#ranjit-patil",
      mainEntityOfPage: "https://www.inatechfm.com/about",
      description:
        "With 20+ years in client solutions and facility management, Ranjit Patil is known for his client-first approach and expertise in strategic growth and technology-driven FM.",
      image: "https://www.inatechfm.com/director%20photos/Ranjit%20patil%20sir.jpeg",
      sameAs: "https://www.linkedin.com/in/ranjit-patil-63a820169/",
      worksFor: { "@id": "https://www.inatechfm.com/#organization" },
    },
    {
      "@type": "Person",
      "@id": "https://www.inatechfm.com/about#lipson-paul",
      name: "Lipson Paul",
      jobTitle: "Executive Director & Co-Founder",
      url: "https://www.inatechfm.com/about#lipson-paul",
      mainEntityOfPage: "https://www.inatechfm.com/about",
      description:
        "A finance and business strategy specialist with 16+ years of global FM experience, Lipson Paul has led business transformation and drives operational excellence.",
      image: "https://www.inatechfm.com/director%20photos/lipson%20sir-whimsi.jpeg",
      sameAs: "https://www.linkedin.com/in/lipsonpaul/",
      worksFor: { "@id": "https://www.inatechfm.com/#organization" },
    },
    {
      "@type": "Person",
      "@id": "https://www.inatechfm.com/about#jose-tp",
      name: "Jose TP",
      jobTitle: "Managing Director & Co-Founder",
      url: "https://www.inatechfm.com/about#jose-tp",
      mainEntityOfPage: "https://www.inatechfm.com/about",
      description:
        "An engineering professional with 25+ years in Integrated Technical Facility Management, Jose TP is a first-generation entrepreneur who built a strong foundation for sustainable growth.",
      image: "https://www.inatechfm.com/director%20photos/jose%20sir-whimsi.jpeg",
      sameAs: "https://www.linkedin.com/in/josetp/",
      worksFor: { "@id": "https://www.inatechfm.com/#organization" },
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Facility Management Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Integrated Facility Management Services in India",
          url: "https://www.inatechfm.com",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Hard Facility Management Services",
          url: "https://www.inatechfm.com/services/hard-fm",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Technical Facility Management Services",
          url: "https://www.inatechfm.com/services/technical-services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Engineering Maintenance Services",
          url: "https://www.inatechfm.com/services/technical-services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Facility Transition Management",
          url: "https://www.inatechfm.com/services/transition-services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Energy Management Services",
          url: "https://www.inatechfm.com/services/sustainability-services",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Facility Management Audits",
          url: "https://www.inatechfm.com/services/audit-and-offerings",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Allied Facility Management Services",
          url: "https://www.inatechfm.com/services/allied-services",
        },
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} antialiased bg-ina-tint-4 max-w-full`}
    >
      <body className="min-h-screen flex flex-col bg-ina-tint-4 text-ina-ink max-w-full overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        <ScrollProgressBar />
        <LoadingScreen />
        <ChristmasTheme />
        <div className="flex-grow w-full max-w-full overflow-x-clip">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
