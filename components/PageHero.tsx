import type { ReactNode } from "react";

/** The standard `#F4F7F9` page hero: mono eyebrow, H1, lead paragraph. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section style={{ background: "var(--surface-alt)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(36px,4vw,56px) 24px" }}>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: "var(--teal-dark)",
          }}
        >
          {eyebrow}
        </div>
        <h1
          style={{
            fontSize: "clamp(32px,4vw,50px)",
            lineHeight: 1.06,
            letterSpacing: "-.032em",
            margin: "12px 0 0",
            fontWeight: 800,
            maxWidth: "17em",
            textWrap: "balance",
          }}
        >
          {title}
        </h1>
        {intro ? (
          <p
            style={{
              fontSize: 17.5,
              lineHeight: 1.6,
              color: "var(--body)",
              margin: "16px 0 0",
              maxWidth: "46em",
            }}
          >
            {intro}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
