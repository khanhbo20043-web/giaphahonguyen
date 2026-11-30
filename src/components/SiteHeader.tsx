"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LIBRARY_LINKS, type NavLink } from "@/lib/nav";
import { Emblem } from "./Emblem";
import { CloseIcon, MenuIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

type NavGroup = { label: string; children: NavLink[] };

const NAV: (NavLink | NavGroup)[] = [
  { href: "/", label: "Trang chủ" },
  { href: "/pha-do", label: "Phả đồ" },
  { href: "/pha-ky", label: "Phả ký" },
  { label: "Thư viện", children: LIBRARY_LINKS },
  { href: "/bo-sung", label: "Đóng góp tư liệu" },
];

export function SiteHeader({ title }: { title: string }) {
  const pathname = usePathname() ?? "/";
  const active = pathname.startsWith("/nguoi/") ? "/pha-ky" : pathname;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [groupOpen, setGroupOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const overHero = pathname === "/" && !scrolled && !open;

  // Trang chủ: header trong suốt nằm trên ảnh lớn, cuộn xuống thì hiện nền.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Đóng menu khi đổi trang hoặc bấm Esc; khóa cuộn nền khi menu mở.
  useEffect(() => {
    setOpen(false);
    setGroupOpen(null);
  }, [pathname]);

  // Menu con: đóng khi bấm ra ngoài hoặc bấm Esc.
  useEffect(() => {
    if (!groupOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setGroupOpen(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setGroupOpen(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [groupOpen]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className={`site-header ${styles.header}`} data-over-hero={overHero || undefined}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label={`${title} — trang chủ`}>
          <Emblem className={styles.emblem} />
          <span className={styles.brandText}>{title}</span>
        </Link>

        <nav id="site-nav" ref={navRef} className={styles.nav} data-open={open || undefined} aria-label="Mục lục">
          {NAV.map((item) =>
            "children" in item ? (
              <div
                key={item.label}
                className={styles.group}
                data-open={groupOpen === item.label || undefined}
                data-active={item.children.some((c) => c.href === active) || undefined}
              >
                <button
                  type="button"
                  className={styles.groupBtn}
                  aria-expanded={groupOpen === item.label}
                  aria-controls="menu-thu-vien"
                  onClick={() => setGroupOpen((g) => (g === item.label ? null : item.label))}
                >
                  {item.label}
                  <svg className={styles.chevron} viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div id="menu-thu-vien" className={styles.submenu}>
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} aria-current={active === c.href ? "page" : undefined}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} aria-current={active === item.href ? "page" : undefined}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className={styles.tools}>
          <ThemeToggle className={styles.iconBtn} />
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Đóng mục lục" : "Mở mục lục"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
