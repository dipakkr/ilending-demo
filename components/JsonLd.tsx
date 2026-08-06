import { COMPANY } from "@/content/config";
import type { Faq } from "@/content/faqs";
import type { Post } from "@/content/posts";

const SITE = "https://ilendingcarloanrefinancing.com";

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is trusted, statically generated data.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "FinancialService",
        "@id": `${SITE}/#organization`,
        name: "iLending",
        legalName: `${COMPANY.legalName} d/b/a iLending`,
        url: SITE,
        telephone: COMPANY.phone,
        description:
          "Licensed auto loan refinancing broker placing borrower applications with 50+ lenders.",
        areaServed: "US",
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.addressLine1,
          addressLocality: COMPANY.city,
          addressRegion: COMPANY.region,
          postalCode: COMPANY.postalCode,
          addressCountry: "US",
        },
        identifier: {
          "@type": "PropertyValue",
          name: "NMLS ID",
          value: COMPANY.nmls,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "06:00",
            closes: "19:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Saturday", "Sunday"],
            opens: "08:00",
            closes: "17:00",
          },
        ],
        sameAs: Object.values(COMPANY.social),
      }}
    />
  );
}

export function FaqJsonLd({ faqs }: { faqs: Faq[] }) {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }}
    />
  );
}

export function ArticleJsonLd({ post }: { post: Post }) {
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        articleSection: post.cat,
        url: `${SITE}/blog/${post.slug}`,
        image: `${SITE}/img/blog-${post.slug}.webp`,
        author: { "@type": "Organization", name: "iLending" },
        publisher: { "@id": `${SITE}/#organization` },
        inLanguage: "en-US",
      }}
    />
  );
}
