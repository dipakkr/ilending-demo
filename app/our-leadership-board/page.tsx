import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { PersonAvatar } from "@/components/art";
import { LEADERSHIP } from "@/content/leadership";

export const metadata: Metadata = {
  title: "Leadership & board",
  description: "The executive team and board of directors accountable for iLending.",
  alternates: { canonical: "/our-leadership-board" },
};

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Company"
        title="Leadership & board"
        intro="The executive team and board of directors accountable for iLending."
      />
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,80px) 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 18 }}>
          {LEADERSHIP.map((m, i) => (
            <div
              key={m.role}
              style={{ border: "1px solid var(--border)", borderRadius: 6, overflow: "hidden", background: "#FFFFFF" }}
            >
              <PersonAvatar index={i} ratio="1/1" />
              <div style={{ padding: 20 }}>
                <div style={{ fontWeight: 700, fontSize: 16 }}>Name to be supplied</div>
                <div style={{ fontSize: 13.5, color: "var(--teal-dark)", fontWeight: 600, marginTop: 3 }}>{m.role}</div>
                <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "var(--body)", margin: "10px 0 0" }}>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 24 }}>
          Names, biographies and headshots to be supplied by iLending communications.
        </p>
      </section>
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
