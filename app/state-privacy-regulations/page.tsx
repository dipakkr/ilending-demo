import type { Metadata } from "next";
import { LegalView } from "@/components/LegalView";
import { LEGAL_PAGES } from "@/content/legal";

const page = LEGAL_PAGES.find((p) => p.slug === "state-privacy-regulations")!;

export const metadata: Metadata = {
  title: page.title,
  description: page.intro,
  alternates: { canonical: "/state-privacy-regulations" },
};

export default function Page() {
  return <LegalView page={page} />;
}
