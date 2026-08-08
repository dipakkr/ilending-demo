import type { Metadata } from "next";
import { GenericPageView } from "@/components/GenericPageView";
import { AutoRefinanceJsonLd } from "@/components/JsonLd";
import { GENERIC_BY_SLUG } from "@/content/generic";

const page = GENERIC_BY_SLUG["auto-loan-refinancing"];

export const metadata: Metadata = {
  title: page.title,
  description: page.intro,
  alternates: { canonical: "/auto-loan-refinancing" },
};

export default function Page() {
  return (
    <>
      <AutoRefinanceJsonLd />
      <GenericPageView page={page} />
    </>
  );
}
