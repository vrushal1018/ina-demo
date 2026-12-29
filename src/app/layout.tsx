import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Footer from "@/components/Footer";
import ChristmasTheme from "@/components/ChristmasTheme";
import StructuredData from "@/components/StructuredData";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} antialiased bg-ina-tint-4 max-w-full`}
    >
      <body className="min-h-screen flex flex-col bg-ina-tint-4 text-ina-ink max-w-full overflow-x-clip">
        <StructuredData />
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
