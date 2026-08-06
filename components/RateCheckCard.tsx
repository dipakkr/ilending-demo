"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CALC_DEFAULTS, CALC_RANGES, TIERS, money, pmt } from "@/content/config";

const monoVal: React.CSSProperties = { fontFamily: "var(--font-mono)", fontSize: 14 };

function SliderRow({
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <label style={{ display: "block" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 8,
        }}
      >
        <span style={{ fontSize: 13.5, fontWeight: 600 }}>{label}</span>
        <span style={monoVal}>{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(+e.target.value)}
      />
    </label>
  );
}

export function RateCheckCard() {
  const [balance, setBalance] = useState(CALC_DEFAULTS.balance);
  const [apr, setApr] = useState(CALC_DEFAULTS.apr);
  const [term, setTerm] = useState(CALC_DEFAULTS.term);

  const { next, current, monthly } = useMemo(() => {
    const goodApr = TIERS.find((t) => t.key === CALC_DEFAULTS.tier)!.apr;
    const cur = pmt(balance, apr, term);
    const newApr = Math.min(goodApr, apr);
    const nxt = pmt(balance, newApr, term);
    return { next: nxt, current: cur, monthly: Math.max(0, cur - nxt) };
  }, [balance, apr, term]);

  const calcHref = `/car-refinance-calculator?balance=${balance}&apr=${apr}&term=${term}`;

  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: 6,
        padding: "clamp(24px,2.4vw,34px)",
        color: "var(--navy)",
        boxShadow: "0 30px 70px rgba(0,0,0,.35)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          letterSpacing: ".12em",
          textTransform: "uppercase",
          color: "var(--secondary)",
        }}
      >
        Estimate your savings
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 10 }}>
        <div
          style={{
            fontSize: "clamp(40px,4vw,54px)",
            fontWeight: 800,
            letterSpacing: "-.03em",
            lineHeight: 1,
          }}
        >
          {money(next)}
        </div>
        <div style={{ fontSize: 15, color: "var(--secondary)" }}>/ mo estimated</div>
      </div>
      <div style={{ fontSize: 14.5, color: "var(--secondary)", marginTop: 6 }}>
        You pay {money(current)}/mo today · save{" "}
        <strong style={{ color: "var(--teal-dark)" }}>
          {monthly < 1 ? "—" : `$${Math.round(monthly)}`}/mo
        </strong>
      </div>

      <div style={{ display: "grid", gap: 18, marginTop: 24 }}>
        <SliderRow
          label="Loan balance"
          value={balance}
          display={money(balance)}
          min={CALC_RANGES.balance.min}
          max={CALC_RANGES.balance.max}
          step={CALC_RANGES.balance.step}
          onChange={setBalance}
        />
        <SliderRow
          label="Current APR"
          value={apr}
          display={`${apr.toFixed(2)}%`}
          min={CALC_RANGES.apr.min}
          max={CALC_RANGES.apr.max}
          step={CALC_RANGES.apr.step}
          onChange={setApr}
        />
        <SliderRow
          label="Months remaining"
          value={term}
          display={`${term} months`}
          min={CALC_RANGES.term.min}
          max={CALC_RANGES.term.max}
          step={CALC_RANGES.term.step}
          onChange={setTerm}
        />
      </div>

      <Link
        href={calcHref}
        className="btn-primary"
        style={{
          display: "block",
          textAlign: "center",
          marginTop: 24,
          padding: "15px 24px",
          borderRadius: 4,
          fontSize: 16,
          fontWeight: 700,
        }}
      >
        Check my rate
      </Link>
      <p
        style={{
          fontSize: 12,
          lineHeight: 1.5,
          color: "#8494A0",
          margin: "12px 0 0",
          textAlign: "center",
        }}
      >
        Soft credit inquiry only. Estimates are not an offer of credit.
      </p>
    </div>
  );
}
