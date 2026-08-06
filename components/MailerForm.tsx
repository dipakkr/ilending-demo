"use client";

import { useState } from "react";

export function MailerForm() {
  const [code, setCode] = useState("");
  const [zip, setZip] = useState("");
  const [errors, setErrors] = useState<{ code?: string; zip?: string }>({});
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div
        role="status"
        style={{
          border: "1px solid var(--teal)",
          background: "var(--teal-pale)",
          borderRadius: 6,
          padding: 30,
          maxWidth: "34em",
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 20, color: "var(--navy)" }}>Looking up your offer…</div>
        <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--body)", margin: "10px 0 0" }}>
          Code <strong>{code}</strong> for ZIP {zip}. A consultant will confirm the pre-qualified terms reserved
          for you. Final terms are subject to verification and credit approval.
        </p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const errs: { code?: string; zip?: string } = {};
        if (!/^[A-Za-z0-9-]{4,}$/.test(code.trim())) errs.code = "Enter the offer code from your letter.";
        if (!/^\d{5}$/.test(zip.trim())) errs.zip = "Enter a 5-digit ZIP code.";
        setErrors(errs);
        if (Object.keys(errs).length === 0) setDone(true);
      }}
      style={{
        border: "1px solid var(--border)",
        borderRadius: 6,
        background: "#FFFFFF",
        maxWidth: "34em",
        padding: 30,
      }}
    >
      <label style={{ display: "block" }}>
        <span style={{ fontSize: 13.5, fontWeight: 600 }}>Offer code</span>
        <input
          className="field"
          style={{ marginTop: 6, fontFamily: "var(--font-mono)", fontSize: 16, letterSpacing: ".08em", borderColor: errors.code ? "#C0392B" : undefined }}
          placeholder="e.g. IL-4820-7731"
          aria-invalid={!!errors.code}
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        {errors.code ? <span style={{ display: "block", fontSize: 12.5, color: "#C0392B", marginTop: 5 }}>{errors.code}</span> : null}
      </label>
      <label style={{ display: "block", marginTop: 16 }}>
        <span style={{ fontSize: 13.5, fontWeight: 600 }}>ZIP code</span>
        <input
          className="field"
          style={{ marginTop: 6, fontFamily: "var(--font-mono)", fontSize: 16, borderColor: errors.zip ? "#C0392B" : undefined }}
          inputMode="numeric"
          placeholder="80112"
          aria-invalid={!!errors.zip}
          value={zip}
          onChange={(e) => setZip(e.target.value)}
        />
        {errors.zip ? <span style={{ display: "block", fontSize: 12.5, color: "#C0392B", marginTop: 5 }}>{errors.zip}</span> : null}
      </label>
      <button
        type="submit"
        className="btn-primary"
        style={{ width: "100%", marginTop: 22, border: 0, padding: 15, borderRadius: 4, fontFamily: "inherit", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
      >
        Retrieve my offer
      </button>
      <p style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.6, margin: "14px 0 0" }}>
        The code appears above your name on the letter. Pre-qualified terms are based on information from a consumer
        reporting agency and are not a commitment to lend; final terms are subject to verification and credit
        approval.
      </p>
    </form>
  );
}
