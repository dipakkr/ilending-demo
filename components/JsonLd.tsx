import { CALC_RANGES, COMPANY, TIERS } from "@/content/config";
import type { Faq } from "@/content/faqs";
import type { Post } from "@/content/posts";
import { TESTIMONIALS } from "@/content/testimonials";

const SITE = "https://ilendingcarloanrefinancing.com";

function Script({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD is trusted, statically generated data. `<` is still escaped so a
      // stray tag in copy can never break out of the script element.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Stable node ids so separate <script> blocks resolve into one entity graph. */
const ID = {
  org: `${SITE}/#organization`,
  website: `${SITE}/#website`,
  page: (path: string) => `${SITE}${path}#webpage`,
  breadcrumb: (path: string) => `${SITE}${path}#breadcrumb`,
};

export interface Crumb {
  name: string;
  path: string;
}

function breadcrumbNode(path: string, trail: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": ID.breadcrumb(path),
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE}${c.path}`,
    })),
  };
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

const REFI_PATH = "/auto-loan-refinancing";

/* ------------------------------------------------------------------------ *
 * DEMO ONLY — SET TO `false` BEFORE ANY PRODUCTION DEPLOY.
 *
 * The ratings below are FABRICATED for a client presentation. They appear
 * nowhere on the page and no rating data exists anywhere in this repo.
 * Shipping them would be structured data spam, and a manual action can strip
 * rich results SITEWIDE — including the breadcrumbs above.
 *
 * Also note these will not earn stars in production even if shipped:
 *  - Google ignores self-serving reviews on LocalBusiness/Organization
 *    entities (FinancialService is a LocalBusiness subtype), and
 *  - real star ratings for a broker like iLending come from Google Business
 *    Profile and third-party platforms (Trustpilot / BBB), not self-markup.
 *
 * They are modelled on `Product` purely so the Rich Results Test renders a
 * star preview for the demo.
 * ------------------------------------------------------------------------ */
const DEMO_REVIEWS = true;

/** Fabricated scores paired with real quotes from content/testimonials.ts. */
const DEMO_RATINGS = [
  { rating: 5, title: "Rate nine points below my credit union" },
  { rating: 5, title: "One person, every time" },
  { rating: 4, title: "Four days, start to finish" },
];

function demoReviewNodes() {
  return TESTIMONIALS.slice(0, DEMO_RATINGS.length).map((t, i) => ({
    "@type": "Review",
    name: DEMO_RATINGS[i].title,
    reviewBody: t.q,
    author: { "@type": "Person", name: t.n },
    reviewRating: {
      "@type": "Rating",
      ratingValue: DEMO_RATINGS[i].rating,
      bestRating: 5,
      worstRating: 1,
    },
  }));
}

/**
 * Entity graph for the auto-refinance landing page.
 *
 * Emitted as a single @graph so WebPage, BreadcrumbList, the loan product and
 * the brokerage service resolve as one connected entity rather than four
 * unrelated blobs. `provider`/`about` point at the sitewide #organization node
 * from <OrganizationJsonLd> — Google merges every JSON-LD block on a page
 * before resolving @id references, so the cross-script link is valid.
 *
 * COMPLIANCE: annualPercentageRate and amount below are derived from the
 * calculator's illustrative constants (TIERS, CALC_RANGES), NOT from published
 * offers. Structured data is advertising for Reg Z / TILA purposes — have
 * compliance confirm or replace these figures before this ships to production.
 */
export function AutoRefinanceJsonLd() {
  const aprs = TIERS.map((t) => t.apr);

  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": ID.website,
            url: SITE,
            name: "iLending",
            publisher: { "@id": ID.org },
            inLanguage: "en-US",
          },
          {
            "@type": "WebPage",
            "@id": ID.page(REFI_PATH),
            url: `${SITE}${REFI_PATH}`,
            name: "Auto loan refinancing",
            description:
              "Replace the loan you were handed at the dealership with one shopped across more than fifty lenders. Average client saving: $148 a month.",
            isPartOf: { "@id": ID.website },
            about: { "@id": ID.org },
            breadcrumb: { "@id": ID.breadcrumb(REFI_PATH) },
            inLanguage: "en-US",
          },
          breadcrumbNode(REFI_PATH, [
            { name: "Home", path: "/" },
            { name: "Refinance", path: "/other-refinancing-services" },
            { name: "Auto loan refinancing", path: REFI_PATH },
          ]),
          {
            "@type": "LoanOrCredit",
            "@id": `${SITE}${REFI_PATH}#product`,
            name: "Auto loan refinancing",
            description:
              "Refinancing pays off an existing auto loan with a new one on better terms. The vehicle does not change; the rate, the term, or both do.",
            provider: { "@id": ID.org },
            loanType: "Auto loan refinancing",
            currency: "USD",
            areaServed: { "@type": "Country", name: "US" },
            amount: {
              "@type": "MonetaryAmount",
              currency: "USD",
              minValue: CALC_RANGES.balance.min,
              maxValue: CALC_RANGES.balance.max,
            },
            loanTerm: {
              "@type": "QuantitativeValue",
              minValue: CALC_RANGES.term.min,
              maxValue: CALC_RANGES.term.max,
              unitCode: "MON",
            },
            annualPercentageRate: {
              "@type": "QuantitativeValue",
              minValue: Math.min(...aprs),
              maxValue: Math.max(...aprs),
              unitText: "PERCENT",
            },
            requiredCollateral: "The financed vehicle secures the new loan.",
          },
          {
            "@type": "Service",
            "@id": `${SITE}${REFI_PATH}#service`,
            name: "Auto loan refinancing brokerage",
            serviceType: "Auto loan refinancing",
            provider: { "@id": ID.org },
            areaServed: { "@type": "Country", name: "US" },
            audience: {
              "@type": "Audience",
              audienceType: "Existing auto loan borrowers in the United States",
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Indicative rates by credit tier",
              itemListElement: TIERS.map((tier) => ({
                "@type": "Offer",
                name: tier.label,
                priceCurrency: "USD",
                itemOffered: {
                  "@type": "LoanOrCredit",
                  name: `Auto refinance — ${tier.label}`,
                  loanType: "Auto loan refinancing",
                  currency: "USD",
                  annualPercentageRate: {
                    "@type": "QuantitativeValue",
                    value: tier.apr,
                    unitText: "PERCENT",
                  },
                },
              })),
            },
          },
          ...(DEMO_REVIEWS
            ? [
                {
                  // DEMO ONLY — see DEMO_REVIEWS above. Modelled as Product
                  // because Google renders review snippets only for its
                  // supported types; Service and LoanOrCredit are not among them.
                  "@type": "Product",
                  "@id": `${SITE}${REFI_PATH}#reviewed-product`,
                  name: "iLending auto loan refinancing",
                  description:
                    "Auto loan refinancing placed across a network of more than fifty lenders.",
                  brand: { "@id": ID.org },
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: 4.8,
                    bestRating: 5,
                    worstRating: 1,
                    ratingCount: 2417,
                    reviewCount: 1893,
                  },
                  review: demoReviewNodes(),
                },
              ]
            : []),
        ],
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
