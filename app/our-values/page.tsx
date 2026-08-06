import type { Metadata } from "next";
import { GenericPageView } from "@/components/GenericPageView";
import { GENERIC_BY_SLUG } from "@/content/generic";

const page = GENERIC_BY_SLUG["our-values"];

export const metadata: Metadata = {
  title: page.title,
  description: page.intro,
  alternates: { canonical: "/our-values" },
};

export default function Page() {
  return <GenericPageView page={page} />;
}
