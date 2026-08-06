"use client";

import { useState } from "react";

interface Field {
  name: string;
  label: string;
  type?: string;
  inputMode?: "text" | "email" | "tel" | "numeric";
  autoComplete?: string;
}

const FIELDS: Field[] = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", inputMode: "email", autoComplete: "email" },
  { name: "phone", label: "Phone number", type: "tel", inputMode: "tel", autoComplete: "tel" },
  { name: "balance", label: "Estimated loan balance", inputMode: "numeric" },
  { name: "vehicle", label: "Vehicle year, make and model" },
];

type Values = Record<string, string>;

function validate(v: Values): Values {
  const errors: Values = {};
  if (!v.name?.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email || "")) errors.email = "Enter a valid email address.";
  if ((v.phone || "").replace(/\D/g, "").length < 10) errors.phone = "Enter a 10-digit US phone number.";
  if (!/\d/.test(v.balance || "")) errors.balance = "Enter an estimated balance.";
  if (!v.vehicle?.trim()) errors.vehicle = "Tell us the vehicle.";
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Values>({});
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div
        role="status"
        style={{
          border: "1px solid var(--teal)",
          background: "var(--teal-pale)",
          borderRadius: 6,
          padding: 30,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 20, color: "var(--navy)" }}>Request received.</div>
        <p style={{ fontSize: 15.5, lineHeight: 1.65, color: "var(--body)", margin: "10px 0 0" }}>
          Thanks, {values.name?.split(" ")[0] || "there"}. A loan consultant will reach out shortly. Checking your
          options does not affect your credit score.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const errs = validate(values);
        setErrors(errs);
        if (Object.keys(errs).length === 0) setSent(true);
      }}
      style={{
        border: "1px solid var(--border)",
        borderRadius: 6,
        padding: 30,
        background: "#FFFFFF",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 18 }}>Request a call</div>
      {FIELDS.map((f) => (
        <label key={f.name} style={{ display: "block", marginTop: 16 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600 }}>{f.label}</span>
          <input
            className="field"
            style={{ marginTop: 6, borderColor: errors[f.name] ? "#C0392B" : undefined }}
            type={f.type || "text"}
            inputMode={f.inputMode}
            autoComplete={f.autoComplete}
            placeholder={f.label}
            aria-invalid={!!errors[f.name]}
            aria-describedby={errors[f.name] ? `${f.name}-err` : undefined}
            value={values[f.name] || ""}
            onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
          />
          {errors[f.name] ? (
            <span id={`${f.name}-err`} style={{ display: "block", fontSize: 12.5, color: "#C0392B", marginTop: 5 }}>
              {errors[f.name]}
            </span>
          ) : null}
        </label>
      ))}
      <button
        type="submit"
        className="btn-primary"
        style={{
          width: "100%",
          marginTop: 22,
          border: 0,
          padding: 15,
          borderRadius: 4,
          fontFamily: "inherit",
          fontSize: 16,
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Request my call
      </button>
      <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.55, margin: "12px 0 0" }}>
        By submitting you agree to be contacted by iLending about refinancing, including by autodialled call and
        SMS. Consent is not a condition of any purchase. Message and data rates may apply.
      </p>
    </form>
  );
}
