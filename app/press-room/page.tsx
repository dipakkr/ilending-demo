import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { cardStyle } from "@/components/ui";
import { PRESS } from "@/content/press";
import { COMPANY } from "@/content/config";

export const metadata: Metadata = {
  title: "Press room",
  description: "Company announcements, rate commentary and media contacts from iLending.",
  alternates: { canonical: "/press-room" },
};

export default function PressRoomPage() {
  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title="Press room"
        intro="Company announcements, rate commentary and media contacts."
      />
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,80px) 24px" }}>
        <div style={{ display: "grid", gap: 0, borderTop: "1px solid var(--border)" }}>
          {PRESS.map((p) => (
            <article
              key={p.title}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
                gap: 16,
                padding: "22px 0",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--teal-dark)" }}>{p.date}</div>
              <div style={{ gridColumn: "span 2" }}>
                <h2 style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-.015em", margin: 0 }}>{p.title}</h2>
                <p style={{ fontSize: 15, color: "var(--body)", margin: "6px 0 0", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div style={{ ...cardStyle, marginTop: 34, maxWidth: "34em" }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Media contact</div>
          <p style={{ fontSize: 15, color: "var(--body)", lineHeight: 1.65, margin: "8px 0 0" }}>
            {COMPANY.email}
            <br />
            {COMPANY.phone}
            <br />
            {COMPANY.addressLine1}, {COMPANY.addressLine2}
          </p>
        </div>
      </section>
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
