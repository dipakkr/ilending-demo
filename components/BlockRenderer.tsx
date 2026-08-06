import Link from "next/link";
import type { Block, Section as SectionData } from "@/content/blocks";
import { STEPS } from "@/content/steps";
import {
  Cards,
  Checklist,
  DataTable,
  Note,
  PrimaryButton,
  Prose,
  Section,
  cardStyle,
} from "./ui";
import { Photo } from "./media";
import { LenderWall } from "./art";

const MEDIA: Record<string, { src: string; alt: string }> = {
  rider: { src: "/img/rider.webp", alt: "A motorcyclist riding on an open highway" },
  office: { src: "/img/office.webp", alt: "The iLending office in Englewood, Colorado" },
};

function StepCards() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 18, marginTop: 30 }}>
      {STEPS.map((s) => (
        <div key={s.n} style={cardStyle}>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--teal)", letterSpacing: ".1em" }}>
            STEP {s.n}
          </div>
          <h3 style={{ fontSize: 19, fontWeight: 700, letterSpacing: "-.015em", margin: "10px 0 0" }}>{s.title}</h3>
          <p style={{ fontSize: 15.5, lineHeight: 1.65, color: "var(--body)", margin: "10px 0 0" }}>{s.body}</p>
          <div style={{ fontSize: 13, color: "var(--teal-dark)", fontWeight: 700, marginTop: 14 }}>{s.meta}</div>
        </div>
      ))}
    </div>
  );
}

function LinkCards({ items }: { items: { title: string; href: string; desc: string }[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18 }}>
      {items.map((l) => (
        <Link key={l.href} href={l.href} className="card-hover" style={{ ...cardStyle, display: "block", color: "var(--navy)" }}>
          <div style={{ fontWeight: 700, fontSize: 17 }}>{l.title} →</div>
          <p style={{ fontSize: 15, color: "var(--body)", margin: "8px 0 0", lineHeight: 1.6 }}>{l.desc}</p>
        </Link>
      ))}
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "prose":
      return <Prose eyebrow={block.eyebrow} title={block.title} paras={block.paras} />;
    case "cards":
      return <Cards items={block.items} />;
    case "checklist":
      return <Checklist items={block.items} />;
    case "table":
      return <DataTable head={block.head} rows={block.rows} />;
    case "note":
      return <Note>{block.text}</Note>;
    case "linkcards":
      return <LinkCards items={block.items} />;
    case "logos":
      return <LenderWall />;
    case "stepcards":
      return <StepCards />;
    case "cta":
      return (
        <PrimaryButton href={block.href} style={{ marginTop: 22 }}>
          {block.label}
        </PrimaryButton>
      );
    case "media": {
      const m = MEDIA[block.asset];
      return (
        <div style={{ marginTop: 30 }}>
          <Photo src={m.src} alt={block.alt || m.alt} ratio={block.ratio} sizes="(max-width: 1280px) 100vw, 1232px" />
        </div>
      );
    }
    default:
      return null;
  }
}

export function BlockSections({ sections }: { sections: SectionData[] }) {
  return (
    <>
      {sections.map((sec, i) => (
        <Section key={i} alt={sec.alt}>
          {sec.blocks.map((b, j) => (
            <BlockView key={j} block={b} />
          ))}
        </Section>
      ))}
    </>
  );
}
