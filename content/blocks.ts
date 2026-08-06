// Declarative block model for the generic content pages.
// Mirrors the support.js helpers (prose / cards / checklist / table / ph / section)
// so the marketing copy stays verbatim and renders through shared primitives.

export type Block =
  | { kind: 'prose'; eyebrow?: string; title?: string; paras: string[] }
  | { kind: 'cards'; items: { k?: string; t: string; d: string }[] }
  | { kind: 'checklist'; items: { t: string; d: string }[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'media'; asset: string; ratio: string; alt: string }
  | { kind: 'note'; text: string }
  | { kind: 'linkcards'; items: { title: string; href: string; desc: string }[] }
  | { kind: 'logos' } // 12 lender partner logos
  | { kind: 'stepcards' } // the five process steps as cards
  | { kind: 'cta'; href: string; label: string };

export interface Section {
  alt?: boolean;
  blocks: Block[];
}

export interface GenericPage {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: Section[];
}
