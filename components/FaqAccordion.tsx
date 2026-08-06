"use client";

import { useId, useState } from "react";
import type { Faq } from "@/content/faqs";

export function FaqAccordion({
  faqs,
  size = "md",
}: {
  faqs: Faq[];
  size?: "md" | "lg";
}) {
  const [open, setOpen] = useState(0);
  const base = useId();

  const qFont = size === "lg" ? 18 : 16.5;
  const pad = size === "lg" ? "20px 0" : "18px 0";
  const aFont = size === "lg" ? 16.5 : 16;
  const aLh = size === "lg" ? 1.75 : 1.7;

  return (
    <div style={{ borderTop: "1px solid var(--border)" }}>
      {faqs.map((f, i) => {
        const isOpen = i === open;
        return (
          <div key={i} style={{ borderBottom: "1px solid var(--border)" }}>
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${base}-${i}`}
                id={`${base}-b-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
                style={{
                  width: "100%",
                  textAlign: "left",
                  background: "none",
                  border: 0,
                  padding: pad,
                  display: "flex",
                  gap: size === "lg" ? 20 : 18,
                  alignItems: "baseline",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                <span
                  style={{
                    fontSize: qFont,
                    fontWeight: 700,
                    letterSpacing: "-.01em",
                    flex: 1,
                    color: "var(--navy)",
                  }}
                >
                  {f.q}
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 20,
                    lineHeight: 1,
                    background: isOpen ? "var(--navy)" : "#F0F4F7",
                    color: isOpen ? "#FFFFFF" : "var(--navy)",
                    transform: `rotate(${isOpen ? "45deg" : "0deg"})`,
                    transition: "transform .2s, background-color .2s, color .2s",
                  }}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`${base}-${i}`}
              role="region"
              aria-labelledby={`${base}-b-${i}`}
              hidden={!isOpen}
              style={{ paddingRight: 48 }}
            >
              <p
                style={{
                  fontSize: aFont,
                  lineHeight: aLh,
                  color: "var(--body)",
                  margin: `0 0 ${size === "lg" ? 22 : 20}px`,
                  whiteSpace: "pre-line",
                }}
              >
                {f.a}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
