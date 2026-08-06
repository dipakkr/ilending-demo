import Link from "next/link";
import { Photo } from "./media";
import { CATS, POSTS, catSlug, type Post } from "@/content/posts";

// Maps each post to its hero/card image.
export const POST_IMAGE: Record<string, string> = {
  "how-soon-can-you-refinance": "/img/blog-how-soon.webp",
  "what-moves-your-auto-loan-rate": "/img/blog-what-moves.webp",
  "cost-of-stretching-your-term": "/img/blog-stretching.webp",
  "upside-down-car-loan": "/img/blog-upside-down.webp",
  "why-motorcycle-loans-cost-more": "/img/rider.webp",
  "soft-pull-vs-hard-pull": "/img/blog-soft-pull.webp",
};

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-hover"
      style={{
        border: "1px solid var(--border)",
        borderRadius: 6,
        overflow: "hidden",
        display: featured ? "grid" : "block",
        gridTemplateColumns: featured ? "repeat(auto-fit,minmax(300px,1fr))" : undefined,
        color: "var(--navy)",
        background: "#FFFFFF",
      }}
    >
      <Photo
        src={POST_IMAGE[post.slug]}
        alt={post.title}
        ratio={featured ? "4/3" : "16/9"}
        sizes={featured ? "(max-width: 900px) 100vw, 620px" : "(max-width: 900px) 100vw, 400px"}
      />
      <div
        style={{
          padding: featured ? 34 : 22,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 12,
            alignItems: "center",
            fontFamily: "var(--font-mono)",
            fontSize: 10.5,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            color: "var(--teal-dark)",
          }}
        >
          {post.cat}
          <span style={{ color: "var(--muted-2)" }}>{post.date}</span>
        </div>
        <div
          style={{
            fontSize: featured ? 28 : 19,
            fontWeight: featured ? 800 : 700,
            letterSpacing: "-.025em",
            marginTop: 10,
            lineHeight: 1.2,
          }}
        >
          {post.title}
        </div>
        <p style={{ fontSize: featured ? 16.5 : 15, color: "var(--body)", lineHeight: 1.65, margin: "12px 0 0" }}>
          {post.excerpt}
        </p>
        <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 16 }}>{post.read}</div>
      </div>
    </Link>
  );
}

function chip(active: boolean): React.CSSProperties {
  return {
    border: `1px solid ${active ? "var(--navy)" : "var(--border)"}`,
    background: active ? "var(--navy)" : "#FFFFFF",
    color: active ? "#FFFFFF" : "var(--ink-nav)",
    borderRadius: 4,
    padding: "9px 15px",
    fontSize: 14.5,
    fontWeight: 600,
  };
}

export function CatNav({ active }: { active: string | null }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 26 }}>
      <Link href="/blog" style={chip(active === null)}>
        All posts
      </Link>
      {CATS.map((c) => (
        <Link key={c} href={`/blog/category/${catSlug(c)}`} style={chip(active === c)}>
          {c}
        </Link>
      ))}
    </div>
  );
}

export function SidebarCta() {
  return (
    <div
      style={{
        border: "1px solid var(--border)",
        borderRadius: 6,
        padding: 26,
        background: "var(--surface-alt)",
        position: "sticky",
        top: 96,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10.5,
          letterSpacing: ".12em",
          textTransform: "uppercase",
          color: "var(--teal-dark)",
        }}
      >
        Check your rate
      </div>
      <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-.025em", marginTop: 10, lineHeight: 1.25 }}>
        See what your payment could be
      </div>
      <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--body)", margin: "10px 0 0" }}>
        Two minutes, no obligation, and no impact to your credit score for checking.
      </p>
      <Link
        href="/car-refinance-calculator"
        className="btn-primary"
        style={{ display: "block", textAlign: "center", marginTop: 18, padding: 13, borderRadius: 4, fontWeight: 700, fontSize: 15 }}
      >
        Open the calculator
      </Link>
    </div>
  );
}

export function BlogIndex({ cat }: { cat: string | null }) {
  const list = cat ? POSTS.filter((p) => p.cat === cat) : POSTS;
  const featured = cat ? null : list[0];
  const rest = featured ? list.slice(1) : list;
  return (
    <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,80px) 24px" }}>
      <CatNav active={cat} />
      {featured ? (
        <div style={{ marginTop: 26 }}>
          <PostCard post={featured} featured />
        </div>
      ) : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 20, marginTop: 20 }}>
        {rest.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}
