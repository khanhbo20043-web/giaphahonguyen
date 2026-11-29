"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/pha-do", label: "Phả đồ" },
  { href: "/pha-ky", label: "Phả ký" },
  { href: "/ngay-gio", label: "Ngày giỗ" },
  { href: "/bo-sung", label: "Bổ sung thông tin" },
];

export function SiteNav() {
  const pathname = usePathname() ?? "/";
  // Trang từng người thuộc mục Phả ký
  const active = pathname.startsWith("/nguoi/") ? "/pha-ky" : pathname;

  return (
    <>
      <nav className="wrap tabs" aria-label="Mục lục">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} aria-current={active === l.href ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="wrap">
        <div className="gline" />
      </div>
    </>
  );
}
