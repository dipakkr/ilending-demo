import Link from "next/link";
import { Logo } from "./Logo";
import { COMPANY, FOOTNOTES } from "@/content/config";

interface Col {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}

const COLS: Col[] = [
  {
    heading: "Refinance",
    links: [
      { label: "Auto loan refinancing", href: "/auto-loan-refinancing" },
      { label: "Motorcycle refinancing", href: "/motorcycle-refinancing" },
      { label: "Other refinancing services", href: "/other-refinancing-services" },
      { label: "Other car services", href: "/other-services" },
      { label: "Refinance calculator", href: "/car-refinance-calculator" },
    ],
  },
  {
    heading: "Learn",
    links: [
      { label: "How it works", href: "/car-refinancing-how-it-works" },
      { label: "Savings stories", href: "/savings-stories" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "FAQs", href: "/auto-refinancing-faqs" },
      { label: "Blog", href: "/blog" },
      { label: "Press room", href: "/press-room" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Our story", href: "/our-story" },
      { label: "Our values", href: "/our-values" },
      { label: "Leadership & board", href: "/our-leadership-board" },
      { label: "Careers", href: "/careers" },
      { label: "Lender partners", href: "/lenders" },
      { label: "Contact us", href: "/contact-us" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms of use", href: "/terms-of-use" },
      { label: "SMS terms", href: "/sms-terms-of-use" },
      { label: "State privacy regulations", href: "/state-privacy-regulations" },
      { label: "NMLS Consumer Access", href: COMPANY.nmlsUrl, external: true },
    ],
  },
];

const headingStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 10.5,
  letterSpacing: ".14em",
  textTransform: "uppercase",
  color: "var(--teal-light)",
};

const SOCIAL: { label: string; href: string }[] = [
  { label: "Facebook", href: COMPANY.social.facebook },
  { label: "X", href: COMPANY.social.x },
  { label: "LinkedIn", href: COMPANY.social.linkedin },
  { label: "YouTube", href: COMPANY.social.youtube },
  { label: "Instagram", href: COMPANY.social.instagram },
];

export function Footer() {
  return (
    <footer style={{ background: "var(--navy-deep)", color: "var(--on-navy-muted)" }}>
      <div
        style={{
          maxWidth: "var(--maxw)",
          margin: "0 auto",
          padding: "clamp(44px,5vw,68px) 24px 28px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))",
          gap: 36,
        }}
      >
        <div>
          <Logo size="footer" href={null} />
          <p style={{ fontSize: 14, lineHeight: 1.65, margin: "16px 0 0" }}>
            {COMPANY.addressLine1}
            <br />
            {COMPANY.addressLine2}
          </p>
          <p style={{ fontSize: 14, lineHeight: 1.7, margin: "12px 0 0" }}>
            <a href={`tel:${COMPANY.phoneTel}`} style={{ color: "#FFFFFF", fontWeight: 700 }}>
              {COMPANY.phone}
            </a>
            <br />
            <a href={`tel:${COMPANY.phoneEsTel}`} className="footer-lnk">
              {COMPANY.phoneEs} · Español
            </a>
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            <div
              style={{
                border: "1px solid rgba(255,255,255,.18)",
                borderRadius: 4,
                padding: "10px 12px",
                fontSize: 11.5,
                lineHeight: 1.35,
              }}
            >
              <strong style={{ color: "#FFFFFF", fontSize: 12.5 }}>Top 3 Auto Finance</strong>
              <br />
              LendingTree · Q2 2026
            </div>
            <div
              style={{
                border: "1px solid rgba(255,255,255,.18)",
                borderRadius: 4,
                padding: "10px 12px",
                fontSize: 11.5,
                lineHeight: 1.35,
              }}
            >
              <strong style={{ color: "#FFFFFF", fontSize: 12.5 }}>BBB Rating A+</strong>
              <br />
              Accredited Business
            </div>
          </div>
        </div>

        {COLS.map((col) => (
          <div key={col.heading}>
            <div style={headingStyle}>{col.heading}</div>
            <div style={{ display: "grid", gap: 9, marginTop: 15, fontSize: 14.5 }}>
              {col.links.map((l) =>
                l.external ? (
                  <a key={l.href} href={l.href} className="footer-lnk" rel="noopener">
                    {l.label}
                  </a>
                ) : (
                  <Link key={l.href} href={l.href} className="footer-lnk">
                    {l.label}
                  </Link>
                ),
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "0 24px 44px" }}>
        <div style={{ height: 1, background: "rgba(255,255,255,.1)", marginBottom: 22 }} />
        <div
          style={{
            display: "grid",
            gap: 10,
            fontSize: 12,
            lineHeight: 1.65,
            color: "var(--on-navy-legal)",
          }}
        >
          <p style={{ margin: 0 }}>{FOOTNOTES.savings}</p>
          <p style={{ margin: 0 }}>{FOOTNOTES.skip}</p>
          <p style={{ margin: 0 }}>{FOOTNOTES.apr}</p>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "10px 24px",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 24,
            fontSize: 12.5,
            color: "var(--on-navy-legal)",
          }}
        >
          <span>© 2026 iLending Car Loan Refinancing. All rights reserved.</span>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {SOCIAL.map((s) => (
              <a key={s.label} href={s.href} className="footer-lnk" rel="noopener">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
