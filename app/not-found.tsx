import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Section, cardStyle } from "@/components/ui";

const POPULAR: [string, string][] = [
  ["Auto loan refinancing", "/auto-loan-refinancing"],
  ["How it works", "/car-refinancing-how-it-works"],
  ["Savings stories", "/savings-stories"],
  ["FAQs", "/auto-refinancing-faqs"],
  ["Blog", "/blog"],
  ["About iLending", "/about"],
];

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Error 404"
        title="We could not find that page"
        intro="The link may be out of date, or the address may have been mistyped."
      />
      <Section>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link href="/" className="btn-primary" style={{ padding: "15px 28px", borderRadius: 4, fontWeight: 700, fontSize: 15.5 }}>
            Back to the homepage
          </Link>
          <Link href="/car-refinance-calculator" className="btn-secondary" style={{ padding: "15px 26px", borderRadius: 4, fontWeight: 700, fontSize: 15.5 }}>
            Refinance calculator
          </Link>
          <Link href="/contact-us" className="btn-secondary" style={{ padding: "15px 26px", borderRadius: 4, fontWeight: 700, fontSize: 15.5 }}>
            Contact us
          </Link>
        </div>
        <div style={{ marginTop: 38, paddingTop: 26, borderTop: "1px solid var(--border)" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: ".14em",
              textTransform: "uppercase",
              color: "var(--teal-dark)",
            }}
          >
            Popular pages
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginTop: 18 }}>
            {POPULAR.map(([label, href]) => (
              <Link key={href} href={href} className="card-hover" style={{ ...cardStyle, display: "block", color: "var(--navy)", fontWeight: 700, fontSize: 16 }}>
                {label} →
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
