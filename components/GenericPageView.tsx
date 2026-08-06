import type { GenericPage } from "@/content/blocks";
import { PageHero } from "./PageHero";
import { BlockSections } from "./BlockRenderer";
import { CtaBand } from "./CtaBand";

export function GenericPageView({ page }: { page: GenericPage }) {
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} />
      <BlockSections sections={page.sections} />
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
