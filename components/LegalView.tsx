import { PageHero } from "./PageHero";
import { CtaBand } from "./CtaBand";
import { Section } from "./ui";
import { LEGAL_UPDATED, type LegalPage } from "@/content/legal";

export function LegalView({ page }: { page: LegalPage }) {
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} />
      <Section>
        <div style={{ maxWidth: "64em" }}>
          {page.body.map((t, i) =>
            t.startsWith("## ") ? (
              <h2 key={i} style={{ fontSize: 21, fontWeight: 700, letterSpacing: "-.02em", margin: "34px 0 0" }}>
                {t.slice(3)}
              </h2>
            ) : (
              <p key={i} style={{ fontSize: 16.5, lineHeight: 1.75, color: "var(--body)", margin: "16px 0 0", maxWidth: "44em" }}>
                {t}
              </p>
            ),
          )}
          <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 36 }}>{LEGAL_UPDATED}</p>
        </div>
      </Section>
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
