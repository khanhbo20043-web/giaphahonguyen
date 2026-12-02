import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Be_Vietnam_Pro, Merriweather } from "next/font/google";
import { Emblem } from "@/components/Emblem";
import { SiteHeader } from "@/components/SiteHeader";
import { LIBRARY_LINKS } from "@/lib/nav";
import { TodayLine } from "@/components/TopBar";
import { clan } from "@/lib/genealogy";
import { themeScript } from "@/lib/theme";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const body = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const display = Merriweather({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: clan.title, template: `%s · ${clan.title}` },
  description: `Gia phả họ ${clan.surname}, ${clan.place.full}. Phả đồ, phả ký và thông tin các đời con cháu.`,
  robots: clan.privacy.allowSearchEngines ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    title: clan.title,
    description: `${clan.place.full} · ${clan.motto}`,
    locale: "vi_VN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#2a0a0c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Bỏ qua, tới nội dung chính
        </a>
        <SiteHeader title={clan.title} />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="container footer-main">
            <div className="footer-brand">
              <Emblem />
              <div>
                <b>{clan.title}</b>
                <span>
                  {clan.branchLabel} · {clan.place.full}
                </span>
                <i>{clan.motto}</i>
              </div>
            </div>
            <nav className="footer-col" aria-labelledby="ft-tra-cuu">
              <h2 id="ft-tra-cuu">Tra cứu</h2>
              <ul>
                <li>
                  <Link href="/pha-do">Phả đồ dòng họ</Link>
                </li>
                <li>
                  <Link href="/pha-ky">Phả ký các đời</Link>
                </li>
                <li>
                  <Link href="/ngay-gio">Ngày giỗ trong năm</Link>
                </li>
              </ul>
            </nav>
            <nav className="footer-col" aria-labelledby="ft-thu-vien">
              <h2 id="ft-thu-vien">Thư viện</h2>
              <ul>
                {LIBRARY_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="footer-col" aria-labelledby="ft-dong-gop">
              <h2 id="ft-dong-gop">Cùng tiếp nối</h2>
              <ul>
                <li>
                  <Link href="/lien-he">Liên hệ & đóng góp</Link>
                </li>
                <li>
                  <Link href="/pha-do?so-do=cac-doi-tren">Các đời trên</Link>
                </li>
                <li>
                  <Link href="/">Trang chủ</Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className="container footer-bottom">
            <span>
              © {new Date().getFullYear()} {clan.title} — Uống nước nhớ nguồn.
            </span>
            <TodayLine />
          </div>
        </footer>
      </body>
    </html>
  );
}
