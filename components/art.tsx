import { Frame } from "./media";

/* ==========================================================================
   Designed brand art — fills every non-photographic image slot with
   cohesive navy/teal graphics. No external assets, crisp at any DPR.
   ========================================================================== */

const NAVY = "#0A1F33";
const NAVY2 = "#123047";
const TEAL = "#0F9E93";
const TEAL_L = "#4ED8C9";

function Fill({
  children,
  bg,
}: {
  children: React.ReactNode;
  bg?: string;
}) {
  return (
    <div style={{ position: "absolute", inset: 0, background: bg }}>{children}</div>
  );
}

/* -------- Story portrait (named clients — monogram, never a stock face) ---- */

export function StoryPortrait({
  initial,
  vehicle,
  monthly,
  ratio,
}: {
  initial: string;
  vehicle: string;
  monthly: string;
  ratio: string;
}) {
  return (
    <Frame ratio={ratio}>
      <Fill>
        <svg
          viewBox="0 0 400 225"
          width="100%"
          height="100%"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`sp-${initial}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={NAVY} />
              <stop offset="1" stopColor={NAVY2} />
            </linearGradient>
          </defs>
          <rect width="400" height="225" fill={`url(#sp-${initial})`} />
          {/* faint diagonal texture */}
          <g opacity="0.06" stroke="#fff" strokeWidth="10">
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={i} x1={-100 + i * 40} y1="240" x2={60 + i * 40} y2="-20" />
            ))}
          </g>
          {/* teal rounded-square mark with the client's initial */}
          <rect x="30" y="66" width="80" height="80" rx="10" fill={TEAL} />
          <text
            x="70"
            y="120"
            textAnchor="middle"
            fontFamily="var(--font-sans)"
            fontWeight="800"
            fontSize="46"
            fill="#fff"
          >
            {initial}
          </text>
        </svg>
        <div
          style={{
            position: "absolute",
            left: "34%",
            top: 0,
            bottom: 0,
            right: "6%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10.5,
              letterSpacing: ".12em",
              textTransform: "uppercase",
              color: TEAL_L,
            }}
          >
            Savings story
          </div>
          <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-.03em", marginTop: 6 }}>
            {monthly}
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--on-navy-muted)" }}>
              {" "}
              / mo
            </span>
          </div>
          <div style={{ fontSize: 13.5, color: "var(--on-navy-body)", marginTop: 6 }}>{vehicle}</div>
        </div>
      </Fill>
    </Frame>
  );
}

/* -------- Leadership silhouette avatar (names TBD) ------------------------- */

export function PersonAvatar({ index, ratio = "1/1" }: { index: number; ratio?: string }) {
  const tealTop = index % 2 === 0;
  return (
    <Frame ratio={ratio}>
      <Fill>
        <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
          <defs>
            <linearGradient id={`pa-${index}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={tealTop ? "#15324b" : NAVY} />
              <stop offset="1" stopColor={tealTop ? NAVY : "#0d283f"} />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill={`url(#pa-${index})`} />
          <g opacity="0.07" stroke="#fff" strokeWidth="1">
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={i} x1="0" y1={i * 22} x2="200" y2={i * 22} />
            ))}
          </g>
          {/* head + shoulders */}
          <circle cx="100" cy="82" r="30" fill="#22415b" />
          <path d="M46 168 a54 54 0 0 1 108 0 Z" fill="#22415b" />
          <circle cx="100" cy="82" r="30" fill="none" stroke={TEAL} strokeWidth="2" opacity="0.5" />
          <rect x="150" y="150" width="34" height="4" rx="2" fill={TEAL} opacity="0.8" />
        </svg>
      </Fill>
    </Frame>
  );
}

/* -------- Lender partner logos (fictional, muted logo-wall look) ----------- */

const LENDERS = [
  { name: "Summit Ridge CU", mark: "circle" },
  { name: "Meridian Bank", mark: "tri" },
  { name: "Cascade Federal", mark: "wave" },
  { name: "Ironwood Auto", mark: "square" },
  { name: "Northgate CU", mark: "arch" },
  { name: "Blue Vale Bank", mark: "diamond" },
  { name: "Pinnacle Lending", mark: "tri" },
  { name: "Harbor Point CU", mark: "wave" },
  { name: "Granite State FCU", mark: "circle" },
  { name: "Redwood Auto Fin.", mark: "arch" },
  { name: "Copper Canyon Bk", mark: "diamond" },
  { name: "Vantage Powersport", mark: "square" },
] as const;

function LenderMark({ kind }: { kind: string }) {
  const c = "#6B7C89";
  switch (kind) {
    case "circle":
      return <circle cx="12" cy="12" r="9" fill="none" stroke={c} strokeWidth="2.4" />;
    case "tri":
      return <path d="M12 3 L21 20 H3 Z" fill="none" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />;
    case "wave":
      return <path d="M3 15 Q8 6 12 12 T21 9" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" />;
    case "square":
      return <rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke={c} strokeWidth="2.4" />;
    case "arch":
      return <path d="M4 20 V11 a8 8 0 0 1 16 0 V20" fill="none" stroke={c} strokeWidth="2.2" />;
    case "diamond":
      return <path d="M12 3 L21 12 L12 21 L3 12 Z" fill="none" stroke={c} strokeWidth="2.2" strokeLinejoin="round" />;
    default:
      return null;
  }
}

export function LenderLogo({ index }: { index: number }) {
  const l = LENDERS[index % LENDERS.length];
  return (
    <div
      style={{
        height: 76,
        border: "1px solid var(--border)",
        borderRadius: 6,
        background: "var(--surface-alt-2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 9,
        padding: "0 12px",
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <LenderMark kind={l.mark} />
      </svg>
      <span
        style={{
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "-.01em",
          color: "#6B7C89",
          whiteSpace: "nowrap",
        }}
      >
        {l.name}
      </span>
    </div>
  );
}

export function LenderWall() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
        gap: 12,
        marginTop: 30,
      }}
      role="list"
      aria-label="Lender partner logos"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <div role="listitem" key={i}>
          <LenderLogo index={i} />
        </div>
      ))}
    </div>
  );
}

/* -------- Credential seals (designed, not the official marks) -------------- */

export function BbbSeal({ size = 58 }: { size?: number }) {
  return (
    <div
      aria-hidden="true"
      style={{
        flex: "none",
        width: size,
        height: size,
        borderRadius: 4,
        background: NAVY,
        display: "grid",
        placeItems: "center",
        color: "#fff",
      }}
    >
      <div style={{ textAlign: "center", lineHeight: 1 }}>
        <div style={{ fontWeight: 800, fontSize: size * 0.34, letterSpacing: "-.02em" }}>A+</div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: size * 0.13,
            letterSpacing: ".1em",
            color: TEAL_L,
            marginTop: 2,
          }}
        >
          BBB
        </div>
      </div>
    </div>
  );
}

export function LendingTreeSeal({ size = 58 }: { size?: number }) {
  return (
    <div
      aria-hidden="true"
      style={{
        flex: "none",
        width: size,
        height: size,
        borderRadius: 4,
        background: "var(--teal-pale)",
        display: "grid",
        placeItems: "center",
        color: TEAL,
      }}
    >
      <div style={{ textAlign: "center", lineHeight: 1 }}>
        <div style={{ fontSize: size * 0.2, letterSpacing: "1px" }}>★★★</div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: size * 0.12,
            letterSpacing: ".08em",
            color: "var(--teal-dark)",
            marginTop: 4,
          }}
        >
          TOP 3
        </div>
      </div>
    </div>
  );
}

/* -------- Process: application form mockup (Apply) ------------------------- */

export function AppFormMock({ ratio }: { ratio: string }) {
  return (
    <Frame ratio={ratio} style={{ background: "var(--surface-alt)" }}>
      <div
        style={{
          position: "absolute",
          inset: "9% 12%",
          background: "#fff",
          borderRadius: 8,
          boxShadow: "0 18px 40px rgba(10,31,51,.10)",
          border: "1px solid var(--border)",
          padding: "6% 7%",
          display: "flex",
          flexDirection: "column",
          gap: "5%",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: ".1em",
              textTransform: "uppercase",
              color: "var(--teal-dark)",
            }}
          >
            Your application
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: 22,
                  height: 4,
                  borderRadius: 2,
                  background: i === 0 ? TEAL : "var(--border)",
                }}
              />
            ))}
          </div>
        </div>
        {["Vehicle year, make & model", "Estimated loan balance", "Full name"].map((l, i) => (
          <div key={i}>
            <div style={{ fontSize: 10, fontWeight: 600, color: "var(--secondary)", marginBottom: 4 }}>
              {l}
            </div>
            <div style={{ height: 12, borderRadius: 3, border: "1px solid var(--border)", background: "var(--surface-alt)" }} />
          </div>
        ))}
        <div
          style={{
            marginTop: "auto",
            height: 16,
            borderRadius: 3,
            background: TEAL,
            display: "grid",
            placeItems: "center",
            color: "#fff",
            fontSize: 9,
            fontWeight: 700,
          }}
        >
          Check my rate
        </div>
      </div>
    </Frame>
  );
}

/* -------- Process: offer comparison mockup (Choose) ----------------------- */

export function OfferCompareMock({ ratio }: { ratio: string }) {
  const rows = [
    { name: "Summit Ridge CU", apr: "6.9%", pay: "$472", best: true },
    { name: "Meridian Bank", apr: "7.4%", pay: "$486", best: false },
    { name: "Your current loan", apr: "17.9%", pay: "$611", best: false },
  ];
  return (
    <Frame ratio={ratio} style={{ background: "var(--surface-alt)" }}>
      <div
        style={{
          position: "absolute",
          inset: "10% 10%",
          background: "#fff",
          borderRadius: 8,
          border: "1px solid var(--border)",
          boxShadow: "0 18px 40px rgba(10,31,51,.10)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ padding: "5% 6% 3%", fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--teal-dark)" }}>
          Offers found · 3
        </div>
        {rows.map((r, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr 1fr",
              alignItems: "center",
              padding: "3.5% 6%",
              borderTop: "1px solid var(--border-light)",
              background: r.best ? "var(--teal-pale)" : "#fff",
            }}
          >
            <span style={{ fontSize: 11, fontWeight: r.best ? 800 : 600, color: "var(--navy)" }}>
              {r.name}
            </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: r.best ? "var(--teal-dark)" : "var(--body)", textAlign: "center" }}>
              {r.apr}
            </span>
            <span style={{ fontSize: 11, fontWeight: 700, color: "var(--navy)", textAlign: "right" }}>
              {r.pay}/mo
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* -------- Process: lender network diagram (Shop) -------------------------- */

export function NetworkDiagram({ ratio }: { ratio: string }) {
  const nodes = Array.from({ length: 12 }).map((_, i) => {
    const ang = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return { x: 200 + Math.cos(ang) * 140, y: 125 + Math.sin(ang) * 92 };
  });
  return (
    <Frame ratio={ratio} style={{ background: NAVY }}>
      <Fill>
        <svg viewBox="0 0 400 250" width="100%" height="100%" aria-hidden="true">
          {nodes.map((n, i) => (
            <line key={i} x1="200" y1="125" x2={n.x} y2={n.y} stroke={TEAL} strokeWidth="1" opacity="0.35" />
          ))}
          {nodes.map((n, i) => (
            <g key={`n${i}`}>
              <circle cx={n.x} cy={n.y} r="12" fill="#15324b" stroke={TEAL} strokeWidth="1.2" />
              <circle cx={n.x} cy={n.y} r="3" fill={TEAL_L} />
            </g>
          ))}
          <circle cx="200" cy="125" r="34" fill={TEAL} />
          <text x="200" y="120" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="15" fontFamily="var(--font-sans)">
            Your
          </text>
          <text x="200" y="136" textAnchor="middle" fill="#fff" fontWeight="800" fontSize="15" fontFamily="var(--font-sans)">
            file
          </text>
          <text x="200" y="238" textAnchor="middle" fill={TEAL_L} fontSize="11" letterSpacing="2" fontFamily="var(--font-mono)">
            50+ LENDERS
          </text>
        </svg>
      </Fill>
    </Frame>
  );
}

/* -------- Contact: stylized Englewood map --------------------------------- */

export function MapEnglewood({ ratio }: { ratio: string }) {
  return (
    <Frame ratio={ratio} style={{ background: "#EEF2F5" }}>
      <Fill>
        <svg viewBox="0 0 400 250" width="100%" height="100%" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <rect width="400" height="250" fill="#E9EEF2" />
          {/* blocks */}
          <g fill="#DCE4EA">
            <rect x="20" y="18" width="120" height="80" rx="3" />
            <rect x="160" y="18" width="100" height="60" rx="3" />
            <rect x="280" y="30" width="100" height="90" rx="3" />
            <rect x="24" y="130" width="90" height="100" rx="3" />
            <rect x="150" y="120" width="130" height="110" rx="3" />
            <rect x="300" y="150" width="80" height="80" rx="3" />
          </g>
          {/* roads */}
          <g stroke="#fff" strokeWidth="8">
            <line x1="0" y1="110" x2="400" y2="110" />
            <line x1="140" y1="0" x2="140" y2="250" />
            <line x1="285" y1="0" x2="285" y2="250" />
          </g>
          <g stroke="#C7D2DA" strokeWidth="8" opacity="0.6">
            <line x1="0" y1="240" x2="400" y2="240" />
          </g>
          {/* pin */}
          <g transform="translate(190,96)">
            <path d="M0 40 C-16 16 -16 0 0 0 C16 0 16 16 0 40 Z" transform="translate(0,-4)" fill={TEAL} />
            <circle cx="0" cy="8" r="6" fill="#fff" />
          </g>
        </svg>
        <div
          style={{
            position: "absolute",
            left: 14,
            bottom: 12,
            background: NAVY,
            color: "#fff",
            borderRadius: 4,
            padding: "8px 12px",
            fontSize: 12,
            lineHeight: 1.4,
          }}
        >
          <strong style={{ fontWeight: 700 }}>iLending</strong>
          <br />
          <span style={{ color: "var(--on-navy-muted)" }}>7257 S. Tucson Way, Englewood, CO</span>
        </div>
      </Fill>
    </Frame>
  );
}
