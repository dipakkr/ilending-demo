"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

interface NavLink {
  label: string;
  href: string;
}

interface NavGroupData {
  label: string;
  href: string;
  key: string;
  items: NavLink[];
}

const GROUPS: NavGroupData[] = [
  {
    label: "Refinance",
    href: "/auto-loan-refinancing",
    key: "refi",
    items: [
      { label: "Auto loan refinancing", href: "/auto-loan-refinancing" },
      { label: "Motorcycle refinancing", href: "/motorcycle-refinancing" },
      { label: "Other refinancing services", href: "/other-refinancing-services" },
      { label: "Other car services", href: "/other-services" },
    ],
  },
  {
    label: "How it works",
    href: "/car-refinancing-how-it-works",
    key: "how",
    items: [
      { label: "The process", href: "/car-refinancing-how-it-works" },
      { label: "Refinance calculator", href: "/car-refinance-calculator" },
      { label: "Savings stories", href: "/savings-stories" },
      { label: "Testimonials", href: "/testimonials" },
    ],
  },
  {
    label: "About",
    href: "/about",
    key: "about",
    items: [
      { label: "Our story", href: "/our-story" },
      { label: "Our values", href: "/our-values" },
      { label: "Leadership & board", href: "/our-leadership-board" },
      { label: "Careers", href: "/careers" },
      { label: "Lender partners", href: "/lenders" },
      { label: "Press room", href: "/press-room" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

const DRAWER_LINKS: NavLink[] = [
  { label: "Auto loan refinancing", href: "/auto-loan-refinancing" },
  { label: "Motorcycle refinancing", href: "/motorcycle-refinancing" },
  { label: "Other refinancing services", href: "/other-refinancing-services" },
  { label: "Other car services", href: "/other-services" },
  { label: "How it works", href: "/car-refinancing-how-it-works" },
  { label: "Refinance calculator", href: "/car-refinance-calculator" },
  { label: "Savings stories", href: "/savings-stories" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQs", href: "/auto-refinancing-faqs" },
  { label: "About", href: "/about" },
  { label: "Lender partners", href: "/lenders" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact us", href: "/contact-us" },
];

const navItemStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "0 14px",
  fontSize: 15,
  fontWeight: 600,
};

function NavGroup({
  group,
  open,
  onOpen,
  onClose,
}: {
  group: NavGroupData;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const menuId = useId();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      style={{ position: "relative", display: "flex" }}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node)) onClose();
      }}
    >
      <Link
        href={group.href}
        className="nav-item"
        style={navItemStyle}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onFocus={onOpen}
      >
        {group.label}
        <span aria-hidden="true" style={{ fontSize: 10, opacity: 0.6 }}>
          ▼
        </span>
      </Link>
      <div
        id={menuId}
        role="menu"
        aria-label={group.label}
        style={{
          position: "absolute",
          top: "100%",
          left: 0,
          minWidth: 250,
          background: "#FFFFFF",
          border: "1px solid var(--border)",
          borderTop: "2px solid var(--teal)",
          borderRadius: "0 0 6px 6px",
          boxShadow: "0 18px 40px rgba(10,31,51,.14)",
          padding: 8,
          display: open ? "block" : "none",
        }}
      >
        {group.items.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            role="menuitem"
            className="menu-item"
            style={{
              display: "block",
              padding: "11px 14px",
              borderRadius: 6,
              fontSize: 14.5,
              fontWeight: 600,
              color: "var(--navy)",
            }}
          >
            {it.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const drawerId = useId();

  // Close menus + drawer on navigation and scroll to top (matches prototype).
  useEffect(() => {
    setMenu(null);
    setDrawer(false);
  }, [pathname]);

  // Escape closes any open menu/drawer.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setDrawer(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Logo size="header" href="/" />

        <nav className={styles.desktopNav} aria-label="Primary" onMouseLeave={() => setMenu(null)}>
          {GROUPS.map((g) => (
            <NavGroup
              key={g.key}
              group={g}
              open={menu === g.key}
              onOpen={() => setMenu(g.key)}
              onClose={() => setMenu((m) => (m === g.key ? null : m))}
            />
          ))}
          <Link href="/auto-refinancing-faqs" className="nav-item" style={{ ...navItemStyle, gap: 0 }}>
            FAQs
          </Link>
          <Link href="/contact-us" className="nav-item" style={{ ...navItemStyle, gap: 0 }}>
            Contact
          </Link>
        </nav>

        <div className={styles.right}>
          <Link
            href="/received-a-mailer"
            className={`btn-secondary ${styles.mailerBtn}`}
            style={{
              padding: "10px 16px",
              borderRadius: 4,
              fontSize: 14.5,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Received a mailer?
          </Link>
          <Link
            href="/car-refinance-calculator"
            className="btn-primary"
            style={{
              padding: "11px 18px",
              borderRadius: 4,
              fontSize: 14.5,
              fontWeight: 700,
              whiteSpace: "nowrap",
            }}
          >
            Check your rate
          </Link>
          <button
            type="button"
            className={styles.burger}
            onClick={() => setDrawer((d) => !d)}
            aria-label="Menu"
            aria-expanded={drawer}
            aria-controls={drawerId}
          >
            ☰
          </button>
        </div>
      </div>

      {drawer && (
        <div className={styles.drawer} id={drawerId}>
          <div className={styles.drawerGrid}>
            {DRAWER_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="drawer-lnk"
                style={{
                  padding: "12px 8px",
                  fontSize: 15.5,
                  fontWeight: 600,
                  color: "var(--navy)",
                  borderBottom: "1px solid var(--border-light)",
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
