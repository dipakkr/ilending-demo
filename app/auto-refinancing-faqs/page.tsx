import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqJsonLd } from "@/components/JsonLd";
import { FAQS } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Auto loan refinancing FAQs",
  description:
    "Answers to common questions about refinancing an auto loan: credit impact, savings, timing, upside-down loans, cost, and how iLending works.",
  alternates: { canonical: "/auto-refinancing-faqs" },
};

export default function FaqPage() {
  return (
    <>
      <FaqJsonLd faqs={FAQS} />
      <PageHero eyebrow="Support" title="Frequently asked questions about auto loan refinancing" />
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "clamp(40px,5vw,72px) 24px" }}>
        <FaqAccordion faqs={FAQS} size="lg" />
      </section>
    </>
  );
}
