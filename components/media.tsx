import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Frame — the aspect-ratio box every image slot in the design uses:
 * 6px radius, 1px border, clipped. Content fills it absolutely.
 */
export function Frame({
  ratio,
  children,
  border = true,
  style,
}: {
  ratio: string;
  children: ReactNode;
  border?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: "relative",
        aspectRatio: ratio,
        borderRadius: 6,
        border: border ? "1px solid var(--border)" : undefined,
        overflow: "hidden",
        background: "var(--surface-alt)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Photo — an optimized local image filling a Frame (object-fit: cover).
 */
export function Photo({
  src,
  alt,
  ratio,
  priority = false,
  sizes = "(max-width: 900px) 100vw, 640px",
  position,
}: {
  src: string;
  alt: string;
  ratio: string;
  priority?: boolean;
  sizes?: string;
  position?: string;
}) {
  return (
    <Frame ratio={ratio}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectFit: "cover", objectPosition: position }}
      />
    </Frame>
  );
}
