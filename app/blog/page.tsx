import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { BlogIndex } from "@/components/blog";

export const metadata: Metadata = {
  title: "The iLending blog — auto lending, credit & car payments",
  description:
    "Plain explanations of auto lending, credit and the arithmetic behind a car payment, from the iLending team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="The iLending blog"
        intro="Plain explanations of auto lending, credit and the arithmetic behind a car payment."
      />
      <BlogIndex cat={null} />
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
