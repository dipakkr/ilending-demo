import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { BlogIndex } from "@/components/blog";
import { CATS, catSlug } from "@/content/posts";

export function generateStaticParams() {
  return CATS.map((c) => ({ slug: catSlug(c) }));
}

function findCat(slug: string) {
  return CATS.find((c) => catSlug(c) === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = findCat(slug);
  if (!cat) return {};
  return {
    title: `${cat} — iLending blog`,
    description: `Every iLending blog post filed under ${cat}.`,
    alternates: { canonical: `/blog/category/${slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = findCat(slug);
  if (!cat) notFound();

  return (
    <>
      <PageHero eyebrow={`Resources · ${cat}`} title={cat} intro={`Every post filed under ${cat}.`} />
      <BlogIndex cat={cat} />
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
