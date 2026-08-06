import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/media";
import { PostCard, SidebarCta, POST_IMAGE } from "@/components/blog";
import { ArticleJsonLd } from "@/components/JsonLd";
import { POSTS } from "@/content/posts";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [POST_IMAGE[post.slug]],
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <ArticleJsonLd post={post} />
      <PageHero eyebrow={`${post.cat} · ${post.date} · ${post.read}`} title={post.title} intro={post.excerpt} />

      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,80px) 24px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px,4vw,60px)", alignItems: "flex-start" }}>
          <article style={{ flex: "1 1 340px", minWidth: 0 }}>
            <Photo
              src={POST_IMAGE[post.slug]}
              alt={post.title}
              ratio="16/9"
              sizes="(max-width: 900px) 100vw, 760px"
            />
            {post.body.map((t, i) =>
              t.startsWith("## ") ? (
                <h2 key={i} style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.025em", margin: "38px 0 0" }}>
                  {t.slice(3)}
                </h2>
              ) : (
                <p key={i} style={{ fontSize: 17.5, lineHeight: 1.8, color: "var(--body-strong)", margin: "20px 0 0" }}>
                  {t}
                </p>
              ),
            )}
            <div
              style={{
                marginTop: 40,
                paddingTop: 24,
                borderTop: "1px solid var(--border)",
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Link href="/blog" className="lnk" style={{ fontWeight: 700, fontSize: 15.5 }}>
                ← All posts
              </Link>
              <Link
                href="/car-refinance-calculator"
                className="btn-primary"
                style={{ padding: "13px 24px", borderRadius: 4, fontWeight: 700, fontSize: 15 }}
              >
                Check your rate
              </Link>
            </div>
          </article>
          <aside style={{ flex: "1 1 260px", minWidth: 0, maxWidth: 420 }}>
            <SidebarCta />
          </aside>
        </div>

        <div style={{ marginTop: "clamp(44px,5vw,72px)", paddingTop: 34, borderTop: "1px solid var(--border)" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: "var(--teal-dark)",
            }}
          >
            Keep reading
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 20, marginTop: 20 }}>
            {related.map((r) => (
              <PostCard key={r.slug} post={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
