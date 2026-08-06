import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { StoryPortrait } from "@/components/art";
import { STORIES } from "@/content/stories";

export const metadata: Metadata = {
  title: "Savings stories — real refinances, real reductions",
  description:
    "Actual iLending client refinances with the numbers that changed. Individual results vary; these are real client outcomes.",
  alternates: { canonical: "/savings-stories" },
};

export default function SavingsStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Clients"
        title="Savings stories"
        intro="Real refinances, with the numbers that changed. Individual results vary; these are actual client outcomes."
      />
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,80px) 24px" }}>
        <div style={{ display: "grid", gap: 18 }}>
          {STORIES.map((s) => (
            <div
              key={s.name}
              style={{
                border: "1px solid var(--border)",
                borderRadius: 6,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
                overflow: "hidden",
              }}
            >
              <StoryPortrait initial={s.name[0]} vehicle={s.vehicle} monthly={s.monthly} ratio="4/3" />
              <div style={{ padding: 30 }}>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    color: "var(--teal-dark)",
                  }}
                >
                  {s.location} · {s.vehicle}
                </div>
                <h2 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-.025em", margin: "12px 0 0" }}>
                  {s.headline}
                </h2>
                <p style={{ fontSize: 16, lineHeight: 1.7, color: "var(--body)", margin: "14px 0 0" }}>{s.body}</p>
                <div style={{ display: "flex", gap: 28, marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--border-light)" }}>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: "var(--teal-dark)" }}>{s.monthly}</div>
                    <div style={{ fontSize: 12.5, color: "var(--secondary)" }}>per month</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>{s.rate}</div>
                    <div style={{ fontSize: 12.5, color: "var(--secondary)" }}>APR</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
