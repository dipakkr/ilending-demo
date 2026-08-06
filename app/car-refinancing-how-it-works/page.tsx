import type { Metadata } from "next";
import { GenericPageView } from "@/components/GenericPageView";
import { GENERIC_BY_SLUG } from "@/content/generic";

const page = GENERIC_BY_SLUG["car-refinancing-how-it-works"];

export const metadata: Metadata = {
  title: page.title,
  description: page.intro,
  alternates: { canonical: "/car-refinancing-how-it-works" },
};

export default function Page() {
  return <GenericPageView page={page} />;
}
