"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CALC_DEFAULTS, CALC_RANGES, TIERS, money, pmt } from "@/content/config";

function clampNum(v: number, min: number, max: number, fallback: number) {
  return Number.isFinite(v) && v >= min && v <= max ? v : fallback;
}

const monoVal: React.CSSProperties = { fontFamily: "var(--font-mono)", fontSize: 15 };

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
          marginBottom: 10,
        }}
      >
        <span style={{ fontSize: 14.5, fontWeight: 700 }}>{label}</span>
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

export function Calculator() {
  const params = useSearchParams();
  const [balance, setBalance] = useState(() =>
    clampNum(Number(params.get("balance")), CALC_RANGES.balance.min, CALC_RANGES.balance.max, CALC_DEFAULTS.balance),
  );
  const [apr, setApr] = useState(() =>
    clampNum(Number(params.get("apr")), CALC_RANGES.apr.min, CALC_RANGES.apr.max, CALC_DEFAULTS.apr),
  );
  const [term, setTerm] = useState(() =>
    clampNum(Number(params.get("term")), CALC_RANGES.term.min, CALC_RANGES.term.max, CALC_DEFAULTS.term),
  );
  const [tier, setTier] = useState(CALC_DEFAULTS.tier);

  const calc = useMemo(() => {
    const t = TIERS.find((x) => x.key === tier) ?? TIERS[1];
    const current = pmt(balance, apr, term);
    const newApr = Math.min(t.apr, apr);
    const next = pmt(balance, newApr, term);
    const monthly = Math.max(0, current - next);
    return {
      current,
      next,
      monthly,
      newApr,
      totalCurrent: current * term,
      totalNew: next * term,
      totalSavings: monthly * term,
    };
  }, [balance, apr, term, tier]);

  const dash = (label: string, ok: boolean) => (ok ? label : "—");

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
        gap: "clamp(28px,4vw,56px)",
        alignItems: "start",
      }}
    >
      {/* Controls */}
      <div style={{ display: "grid", gap: 24, maxWidth: 520 }}>
        <SliderRow
          label="Remaining loan balance"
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

        <div>
          <div style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 10 }}>Credit profile</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} role="group" aria-label="Credit profile">
            {TIERS.map((t) => {
              const on = t.key === tier;
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setTier(t.key)}
                  style={{
                    fontFamily: "inherit",
                    cursor: "pointer",
                    borderRadius: 4,
                    padding: "10px 15px",
                    fontSize: 14.5,
                    fontWeight: 600,
                    transition: "all .15s",
                    border: `1px solid ${on ? "var(--navy)" : "var(--border)"}`,
                    background: on ? "var(--navy)" : "#FFFFFF",
                    color: on ? "#FFFFFF" : "var(--ink-nav)",
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          style={{
            border: "1px solid var(--border)",
            borderRadius: 6,
            padding: 20,
            background: "var(--surface-alt-2)",
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Amortization at a glance</div>
          <div style={{ display: "grid", gap: 8, fontSize: 14, color: "var(--body)" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Total paid on current loan</span>
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--navy)" }}>
                {money(calc.totalCurrent)}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Total paid after refinance</span>
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--navy)" }}>
                {money(calc.totalNew)}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderTop: "1px solid var(--border)",
                paddingTop: 8,
                fontWeight: 700,
              }}
            >
              <span style={{ color: "var(--navy)" }}>Interest avoided</span>
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--teal-dark)" }}>
                {dash(money(calc.totalSavings), calc.monthly >= 1)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky result panel */}
      <div
        style={{
          background: "var(--navy)",
          borderRadius: 6,
          padding: "clamp(26px,3vw,38px)",
          color: "#FFFFFF",
          position: "sticky",
          top: 96,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: "var(--teal-on-navy)",
          }}
        >
          Estimated new payment
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
          <div style={{ fontSize: "clamp(48px,6vw,72px)", fontWeight: 800, letterSpacing: "-.035em", lineHeight: 1 }}>
            {money(calc.next)}
          </div>
          <div style={{ fontSize: 16, color: "var(--on-navy-muted)" }}>/ month</div>
        </div>
        <div style={{ marginTop: 8, fontSize: 15.5, color: "var(--on-navy-body)" }}>
          Currently {money(calc.current)}/mo at {apr.toFixed(2)}%.
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,.14)", margin: "26px 0" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 18 }}>
          <div>
            <div style={{ fontSize: 12.5, color: "var(--on-navy-muted)" }}>Monthly savings</div>
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4, color: "var(--teal-light)" }}>
              {dash(`$${Math.round(calc.monthly)}`, calc.monthly >= 1)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12.5, color: "var(--on-navy-muted)" }}>Over the term</div>
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4, color: "var(--teal-light)" }}>
              {dash(money(calc.totalSavings), calc.monthly >= 1)}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12.5, color: "var(--on-navy-muted)" }}>Est. new APR</div>
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{calc.newApr.toFixed(2)}%</div>
          </div>
        </div>
        <Link
          href="/contact-us"
          className="btn-primary"
          style={{
            display: "block",
            textAlign: "center",
            marginTop: 28,
            padding: "16px 24px",
            borderRadius: 4,
            fontSize: 16,
            fontWeight: 700,
          }}
        >
          Get my real offers
        </Link>
        <p style={{ fontSize: 12, lineHeight: 1.55, color: "#8FA5B5", margin: "12px 0 0" }}>
          Estimates only, not an offer of credit. Actual APR is subject to credit approval, vehicle, term and
          state of residence.
        </p>
      </div>
    </div>
  );
}
