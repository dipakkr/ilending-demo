import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { ContactForm } from "@/components/ContactForm";
import { MapEnglewood } from "@/components/art";
import { COMPANY } from "@/content/config";

export const metadata: Metadata = {
  title: "Contact us — talk to a loan consultant",
  description:
    "Call iLending or request a call from a loan consultant. Checking your refinance options does not affect your credit score.",
  alternates: { canonical: "/contact-us" },
};

const monoLabel: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  letterSpacing: ".12em",
  textTransform: "uppercase",
  color: "var(--teal-dark)",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to a loan consultant"
        intro="Call, or send your details and a consultant will reach out. Either way, checking your options does not affect your credit score."
      />
      <section style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "clamp(44px,5vw,80px) 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 34 }}>
          <ContactForm />
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>Reach us directly</div>
            <div style={{ display: "grid", gap: 20, marginTop: 18, fontSize: 16, lineHeight: 1.7, color: "var(--body)" }}>
              <div>
                <div style={monoLabel}>Phone</div>
                <a href={`tel:${COMPANY.phoneTel}`} style={{ fontSize: 22, fontWeight: 800, color: "var(--navy)" }}>
                  {COMPANY.phone}
                </a>
                <br />
                <a href={`tel:${COMPANY.phoneEsTel}`}>{COMPANY.phoneEs} · Español</a>
              </div>
              <div>
                <div style={monoLabel}>Hours (Mountain Time)</div>
                Monday–Friday 6:00a – 7:00p
                <br />
                Saturday–Sunday 8:00a – 5:00p
              </div>
              <div>
                <div style={monoLabel}>Office</div>
                {COMPANY.addressLine1}
                <br />
                {COMPANY.addressLine2}
              </div>
            </div>
            <div style={{ marginTop: 24 }}>
              <MapEnglewood ratio="16/10" />
            </div>
          </div>
        </div>
      </section>
      <CtaBand
        title="See what refinancing would do for your payment."
        text="Two minutes online. No obligation, no credit score impact to check."
      />
    </>
  );
}
