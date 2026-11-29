"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./SiteHeader.module.css";

const LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/pha-do", label: "Phả đồ" },
  { href: "/pha-ky", label: "Phả ký" },
  { href: "/ngay-gio", label: "Ngày giỗ" },
  { href: "/bo-sung", label: "Bổ sung thông tin" },
];

/** Dấu triện: ô vuông đỏ son, chữ họ viết dọc. */
function Seal({ surname }: { surname: string }) {
  return (
    <span className={styles.seal} aria-hidden="true">
      {surname.slice(0, 1)}
    </span>
  );
}

export function SiteHeader({ surname, title, place }: { surname: string; title: string; place: string[] }) {
  const pathname = usePathname() ?? "/";
  const active = pathname.startsWith("/nguoi/") ? "/pha-ky" : pathname;
  const [open, setOpen] = useState(false);

  // Đóng menu khi đổi trang hoặc bấm Esc; khóa cuộn nền khi menu mở.
  useEffect(() => setOpen(false), [pathname]);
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
    <header className={`site-header ${styles.header}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          <Seal surname={surname} />
          <span className={styles.brandText}>
            <b>{title}</b>
            <small>{place.join(" · ")}</small>
          </span>
        </Link>

        <nav id="site-nav" className={styles.nav} data-open={open || undefined} aria-label="Mục lục">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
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
