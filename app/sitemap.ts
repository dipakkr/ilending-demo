import type { MetadataRoute } from "next";
import { POSTS, CATS, catSlug } from "@/content/posts";

const SITE = "https://ilendingcarloanrefinancing.com";

const STATIC_ROUTES = [
  "/",
  "/car-refinance-calculator",
  "/auto-refinancing-faqs",
  "/auto-loan-refinancing",
  "/motorcycle-refinancing",
  "/other-refinancing-services",
  "/other-services",
  "/car-refinancing-how-it-works",
  "/savings-stories",
  "/testimonials",
  "/about",
  "/our-story",
  "/our-values",
  "/our-leadership-board",
  "/careers",
  "/lenders",
  "/press-room",
  "/contact-us",
  "/received-a-mailer",
  "/privacy-policy",
  "/terms-of-use",
  "/sms-terms-of-use",
  "/state-privacy-regulations",
  "/blog",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-07-31");

  const priorityFor = (r: string) => (r === "/" ? 1 : r === "/car-refinance-calculator" ? 0.9 : 0.7);

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: `${SITE}${route}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: priorityFor(route),
    })),
    ...CATS.map((c) => ({
      url: `${SITE}/blog/category/${catSlug(c)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
    ...POSTS.map((p) => ({
      url: `${SITE}/blog/${p.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
