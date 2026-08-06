import { COMPANY } from "@/content/config";

export function UtilityBar() {
  return (
    <div
      style={{
        background: "var(--navy)",
        color: "var(--on-navy-muted)",
        fontSize: 12.5,
        letterSpacing: ".01em",
      }}
    >
      <div
        style={{
          maxWidth: "var(--maxw)",
          margin: "0 auto",
          padding: "8px 24px",
          display: "flex",
          flexWrap: "wrap",
          rowGap: 4,
          columnGap: 24,
          lineHeight: 1.7,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontFamily: "var(--font-mono)" }}>{COMPANY.nmlsString}</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
          <span>{COMPANY.hours}</span>
          <a href={`tel:${COMPANY.phoneEsTel}`} className="util-lnk">
            Español {COMPANY.phoneEs}
          </a>
          <a href={`tel:${COMPANY.phoneTel}`} style={{ color: "#FFFFFF", fontWeight: 600 }}>
            {COMPANY.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
