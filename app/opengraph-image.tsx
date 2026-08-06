import { ImageResponse } from "next/og";

export const alt = "iLending — Auto Loan Refinancing. Save an average of $148 a month.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0A1F33 0%, #123047 100%)",
          padding: 72,
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 12,
              background: "#0F9E93",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 34,
              fontWeight: 800,
            }}
          >
            iL
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-1px" }}>iLending</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 4, color: "#7FE0D6", textTransform: "uppercase" }}>
            Auto Loan Refinancing
          </div>
          <div style={{ fontSize: 68, fontWeight: 800, letterSpacing: "-2px", lineHeight: 1.05, marginTop: 16, maxWidth: 900 }}>
            Your bank has one offer. We bring you fifty.
          </div>
        </div>

        <div style={{ display: "flex", gap: 56 }}>
          {[
            ["$148", "avg. monthly savings"],
            ["50+", "lenders in network"],
            ["4.99%", "APR and up"],
          ].map(([n, l]) => (
            <div key={l} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: "-1px" }}>{n}</div>
              <div style={{ fontSize: 22, color: "#9FB3C4", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
