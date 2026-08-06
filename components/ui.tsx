import Link from "next/link";
import type { ReactNode } from "react";

/* ==========================================================================
   Shared style fragments (ported 1:1 from support.js `S`)
   ========================================================================== */

export const wrap: React.CSSProperties = {
  maxWidth: "var(--maxw)",
  margin: "0 auto",
  padding: "clamp(44px,5vw,80px) 24px",
};

export const eyebrowStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  letterSpacing: ".14em",
  textTransform: "uppercase",
  color: "var(--teal-dark)",
};

export const h2Style: React.CSSProperties = {
  fontSize: "clamp(26px,3vw,38px)",
  lineHeight: 1.1,
  letterSpacing: "-.03em",
  margin: "14px 0 0",
  fontWeight: 800,
  maxWidth: "18em",
  textWrap: "balance",
};

export const proseP: React.CSSProperties = {
  fontSize: 16.5,
  lineHeight: 1.75,
  color: "var(--body)",
  margin: "16px 0 0",
  maxWidth: "44em",
};

export const cardStyle: React.CSSProperties = {
  border: "1px solid var(--border)",
  borderRadius: 6,
  padding: 26,
  background: "var(--surface)",
};

/* ==========================================================================
   Section — a full-bleed band with an optional alt background
   ========================================================================== */

export function Section({
  children,
  alt = false,
  id,
  style,
}: {
  children: ReactNode;
  alt?: boolean;
  id?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section
      id={id}
      style={
        alt
          ? {
              background: "var(--surface-alt)",
              borderTop: "1px solid var(--border)",
              borderBottom: "1px solid var(--border)",
            }
          : undefined
      }
    >
      <div style={{ ...wrap, ...style }}>{children}</div>
    </section>
  );
}

/* ==========================================================================
   Eyebrow / Prose
   ========================================================================== */

export function Eyebrow({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return <div style={{ ...eyebrowStyle, ...style }}>{children}</div>;
}

export function Prose({
  eyebrow,
  title,
  paras = [],
}: {
  eyebrow?: string;
  title?: string;
  paras?: string[];
}) {
  return (
    <>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      {title ? <h2 style={h2Style}>{title}</h2> : null}
      {paras.map((t, i) => (
        <p key={i} style={proseP}>
          {t}
        </p>
      ))}
    </>
  );
}

/* ==========================================================================
   Cards / Checklist / Table
   ========================================================================== */

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
  gap: 18,
  marginTop: 30,
};

export function Cards({ items }: { items: { k?: string; t: string; d: string }[] }) {
  return (
    <div style={gridStyle}>
      {items.map((c, i) => (
        <div key={i} style={cardStyle}>
          {c.k ? (
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                letterSpacing: ".12em",
                textTransform: "uppercase",
                color: "var(--teal-dark)",
                marginBottom: 10,
              }}
            >
              {c.k}
            </div>
          ) : null}
          <h3 style={{ fontSize: 19, fontWeight: 700, letterSpacing: "-.015em", margin: 0 }}>
            {c.t}
          </h3>
          <p style={{ fontSize: 15.5, lineHeight: 1.65, color: "var(--body)", margin: "10px 0 0" }}>
            {c.d}
          </p>
        </div>
      ))}
    </div>
  );
}

export function CheckChip({ size = 20 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        flex: "none",
        width: size,
        height: size,
        borderRadius: "50%",
        background: "var(--teal-pale)",
        color: "var(--teal-dark)",
        display: "grid",
        placeItems: "center",
        fontSize: size * 0.6,
        fontWeight: 700,
      }}
    >
      ✓
    </span>
  );
}

export function Checklist({ items }: { items: { t: string; d: string }[] }) {
  return (
    <div style={gridStyle}>
      {items.map((i, idx) => (
        <div key={idx} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <CheckChip />
          <div>
            <div style={{ fontWeight: 700, fontSize: 15.5 }}>{i.t}</div>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--body)", margin: "5px 0 0" }}>
              {i.d}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  const cols = `repeat(${head.length},1fr)`;
  return (
    <div
      style={{
        marginTop: 30,
        border: "1px solid var(--border)",
        borderRadius: 6,
        overflow: "hidden",
      }}
    >
      <div
        role="row"
        style={{
          display: "grid",
          gridTemplateColumns: cols,
          background: "var(--navy)",
          color: "#FFFFFF",
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        {head.map((h, i) => (
          <div key={i} style={{ padding: "13px 18px" }}>
            {h}
          </div>
        ))}
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          role="row"
          style={{
            display: "grid",
            gridTemplateColumns: cols,
            fontSize: 14.5,
            borderTop: "1px solid var(--border-light)",
            background: i % 2 ? "var(--surface-alt-2)" : "var(--surface)",
          }}
        >
          {r.map((c, j) => (
            <div
              key={j}
              style={{
                padding: "13px 18px",
                color: j === 0 ? "var(--navy)" : "var(--body)",
                fontWeight: j === 0 ? 600 : 400,
              }}
            >
              {c}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p style={{ fontSize: 13.5, color: "var(--muted)", marginTop: 24, maxWidth: "52em" }}>
      {children}
    </p>
  );
}

/* ==========================================================================
   Buttons
   ========================================================================== */

export function PrimaryButton({
  href,
  children,
  block = false,
  size = "md",
  style,
}: {
  href: string;
  children: ReactNode;
  block?: boolean;
  size?: "md" | "lg";
  style?: React.CSSProperties;
}) {
  const pad = size === "lg" ? "16px 30px" : "14px 26px";
  return (
    <Link
      href={href}
      className="btn-primary"
      style={{
        display: block ? "block" : "inline-block",
        textAlign: block ? "center" : undefined,
        padding: pad,
        borderRadius: 4,
        fontWeight: 700,
        fontSize: size === "lg" ? 16 : 15.5,
        ...style,
      }}
    >
      {children}
    </Link>
  );
}

export function ArrowLink({
  href,
  children,
  style,
}: {
  href: string;
  children: ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <Link
      href={href}
      className="lnk"
      style={{ display: "inline-block", fontWeight: 700, fontSize: 15.5, ...style }}
    >
      {children}
    </Link>
  );
}
