import type { Metadata } from "next";
import { getBlogBySlug, blogs } from "@/data/blogs";

type Props = {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug) || blogs[0];
  const canonicalUrl = `https://inatechfmglobal.com/blogs/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonicalUrl,
      type: "article",
      publishedTime: post.date,
      authors: [post.author || "Ina TechFM"],
      images: [
        {
          url: post.imageUrl || "/og-image.png",
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.imageUrl || "/og-image.png"],
    },
  };
}

export default async function BlogDetailLayout({ params, children }: Props) {
  const { slug } = await params;
  const post = getBlogBySlug(slug) || blogs[0];
  const canonicalUrl = `https://inatechfmglobal.com/blogs/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.imageUrl
      ? `https://inatechfmglobal.com${post.imageUrl}`
      : "https://inatechfmglobal.com/og-image.png",
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: post.author || "Ina TechFM",
    },
    publisher: { "@id": "https://inatechfmglobal.com/#organization" },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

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
