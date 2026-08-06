import Link from "next/link";

/**
 * iLending wordmark: a teal rounded-square "iL" mark plus the "iLending" wordmark.
 * Rendered as live text/CSS (crisp at any DPR, zero image weight).
 */
export function Logo({
  size = "header",
  href = "/",
}: {
  size?: "header" | "footer";
  href?: string | null;
}) {
  const mark = size === "header" ? 34 : 32;
  const markFont = size === "header" ? 15 : 14;
  const wordFont = size === "header" ? 22 : 20;

  const inner = (
    <>
      <span
        aria-hidden="true"
        style={{
          width: mark,
          height: mark,
          borderRadius: 6,
          background: "var(--teal)",
          color: "#FFFFFF",
          display: "grid",
          placeItems: "center",
          fontWeight: 800,
          fontSize: markFont,
          letterSpacing: "-.02em",
          flex: "none",
        }}
      >
        iL
      </span>
      <span
        style={{
          fontSize: wordFont,
          fontWeight: 800,
          letterSpacing: "-.025em",
        }}
      >
        iLending
      </span>
    </>
  );

  const style: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    color: size === "header" ? "var(--navy)" : "#FFFFFF",
    flex: "none",
  };

  if (href === null) {
    return (
      <span style={style} aria-label="iLending">
        {inner}
      </span>
    );
  }

  // Accessible name kept equal to the visible wordmark ("iLending") so speech-input
  // users can activate it by what they see; the "iL" mark is decorative (aria-hidden).
  return (
    <Link href={href} style={style} aria-label="iLending">
      {inner}
    </Link>
  );
}
