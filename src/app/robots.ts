import type { MetadataRoute } from "next";

const baseUrl = "https://www.inatechfm.com";

export default function robots(): MetadataRoute.Robots {
  return {
    // One rule covers Googlebot and Bingbot too
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin", "/linework-demo"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
