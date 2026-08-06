"use client";

import { useState } from "react";
import { STEPS } from "@/content/steps";
import { AppFormMock, NetworkDiagram, OfferCompareMock } from "./art";
import { Photo } from "./media";

// Maps each step to the visual that fills its 16:10 slot.
function StepVisual({ index }: { index: number }) {
  const ratio = "16/10";
  switch (index) {
    case 0:
      return <AppFormMock ratio={ratio} />;
    case 1:
      return (
        <Photo
          src="/img/process-match.webp"
          alt="A loan consultant shaking hands with a client across a desk"
          ratio={ratio}
          sizes="(max-width: 900px) 100vw, 600px"
        />
      );
    case 2:
      return <NetworkDiagram ratio={ratio} />;
    case 3:
      return <OfferCompareMock ratio={ratio} />;
    default:
      return (
        <Photo
          src="/img/process-close.webp"
          alt="Hands signing loan closing documents with a pen"
          ratio={ratio}
          sizes="(max-width: 900px) 100vw, 600px"
        />
      );
  }
}

export function ProcessTabs() {
  const [step, setStep] = useState(0);
  const active = STEPS[step];

  return (
    <>
      <div
        role="tablist"
        aria-label="The refinancing process"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          marginTop: 34,
          borderBottom: "1px solid var(--border)",
        }}
      >
        {STEPS.map((s, i) => {
          const on = i === step;
          return (
            <button
              key={s.tab}
              type="button"
              role="tab"
              id={`ptab-${i}`}
              aria-selected={on}
              aria-controls={`ppanel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setStep(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") setStep((step + 1) % STEPS.length);
                if (e.key === "ArrowLeft") setStep((step - 1 + STEPS.length) % STEPS.length);
              }}
              style={{
                fontFamily: "inherit",
                cursor: "pointer",
                background: "none",
                border: 0,
                borderBottom: `3px solid ${on ? "var(--teal)" : "transparent"}`,
                color: on ? "var(--navy)" : "var(--secondary)",
                fontSize: 15.5,
                fontWeight: 700,
                padding: "12px 18px",
                marginBottom: -1,
                transition: "color .15s, border-color .15s",
              }}
            >
              {s.tab}
            </button>
          );
        })}
      </div>

      <div
        id={`ppanel-${step}`}
        role="tabpanel"
        aria-labelledby={`ptab-${step}`}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "clamp(24px,4vw,56px)",
          alignItems: "center",
          paddingTop: 36,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              color: "var(--teal)",
              letterSpacing: ".1em",
            }}
          >
            STEP {active.n}
          </div>
          <h3
            style={{
              fontSize: "clamp(22px,2.2vw,30px)",
              letterSpacing: "-.02em",
              margin: "10px 0 0",
              fontWeight: 700,
            }}
          >
            {active.title}
          </h3>
          <p
            style={{
              fontSize: 16.5,
              lineHeight: 1.7,
              color: "var(--body)",
              margin: "14px 0 0",
              maxWidth: "34em",
            }}
          >
            {active.body}
          </p>
          <div
            style={{
              marginTop: 20,
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              background: "#FFFFFF",
              border: "1px solid var(--border)",
              borderRadius: 3,
              padding: "8px 14px",
              fontSize: 13.5,
              color: "var(--ink-nav)",
              fontWeight: 600,
            }}
          >
            <span
              aria-hidden="true"
              style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)" }}
            />
            {active.meta}
          </div>
        </div>
        <StepVisual index={step} />
      </div>
    </>
  );
}
