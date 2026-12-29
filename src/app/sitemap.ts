import type { MetadataRoute } from "next";
import { blogs } from "@/data/blogs";

const baseUrl = "https://www.inatechfm.com";

// Add a page here only after it is live
const staticPaths = [
  "",
  "/services/hard-fm",
  "/services/technical-services",
  "/services/transition-services",
  "/services/sustainability-services",
  "/services/audit-and-offerings",
  "/services/allied-services",
  "/about",
  "/clients-corner",
  "/careers",
  "/blogs",
  "/contact",
];

// Only report a date we really have; a fake "now" teaches Google to ignore lastmod
function validDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPaths.map((path) => ({ url: `${baseUrl}${path}` })),
    ...blogs.map((post) => ({
      url: `${baseUrl}/blogs/${post.slug}`,
      lastModified: validDate(post.date),
    })),
  ];
}
