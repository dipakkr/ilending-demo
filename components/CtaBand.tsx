import Link from "next/link";
import { COMPANY } from "@/content/config";

export function CtaBand({
  title,
  text,
  size = "generic",
}: {
  title: string;
  text: string;
  size?: "home" | "generic";
}) {
  const home = size === "home";
  return (
    <section style={{ background: "var(--navy)", color: "#FFFFFF" }}>
      <div
        style={{
          maxWidth: "var(--maxw)",
          margin: "0 auto",
          padding: home ? "clamp(48px,5vw,76px) 24px" : "clamp(44px,5vw,70px) 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: home ? 32 : 28,
          alignItems: "center",
        }}
      >
        <div>
          <h2
            style={{
              fontSize: home ? "clamp(26px,2.8vw,36px)" : "clamp(24px,2.6vw,34px)",
              lineHeight: 1.12,
              letterSpacing: "-.03em",
              margin: 0,
              fontWeight: 800,
              textWrap: "balance",
            }}
          >
            {title}
          </h2>
          <p
            style={{
              fontSize: home ? 16.5 : 16,
              lineHeight: home ? 1.65 : 1.6,
              color: "var(--on-navy-body)",
              margin: "14px 0 0",
              maxWidth: "36em",
            }}
          >
            {text}
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "flex-end" }}>
          <Link
            href="/car-refinance-calculator"
            className="btn-primary"
            style={{ padding: "16px 30px", borderRadius: 4, fontSize: 16, fontWeight: 700 }}
          >
            Check your rate
          </Link>
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="btn-ghost-navy"
            style={{ padding: "16px 26px", borderRadius: 4, fontSize: 16, fontWeight: 700 }}
          >
            {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
