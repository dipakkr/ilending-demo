import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { cardStyle } from "@/components/ui";
import { TESTIMONIALS } from "@/content/testimonials";

export const metadata: Metadata = {
  title: "Testimonials — what clients say about iLending",
  description:
    "What clients say about working with an iLending loan consultant. Testimonials reflect individual experiences; savings and terms vary.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Clients"
        title="Testimonials"
        intro="What clients say about working with an iLending loan consultant."
      />
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,80px) 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18 }}>
          {TESTIMONIALS.map((t) => (
            <figure key={t.n} style={{ ...cardStyle, margin: 0, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ color: "var(--teal)", fontSize: 20, letterSpacing: 2 }} aria-hidden="true">
                ★★★★★
              </div>
              <blockquote style={{ margin: 0, fontSize: 16.5, lineHeight: 1.65, color: "var(--navy)" }}>
                “{t.q}”
              </blockquote>
              <figcaption style={{ fontSize: 14, color: "var(--secondary)", marginTop: "auto" }}>
                <strong style={{ color: "var(--navy)" }}>{t.n}</strong> · {t.c}
              </figcaption>
            </figure>
          ))}
        </div>
        <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 26 }}>
          Testimonials reflect individual experiences. Savings and terms vary by borrower, vehicle and lender.
        </p>
      </section>
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
