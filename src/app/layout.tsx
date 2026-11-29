import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import { Banner } from "@/components/Banner";
import { SiteNav } from "@/components/SiteNav";
import { TopBar } from "@/components/TopBar";
import { clan } from "@/lib/genealogy";
import "./globals.css";

const body = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const display = Playfair_Display({
  subsets: ["vietnamese", "latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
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
  themeColor: "#850c11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={`${body.variable} ${display.variable}`}>
      <body>
        <a className="skip" href="#main">
          Bỏ qua, tới nội dung chính
        </a>
        <TopBar note="Lập từ sơ đồ gia phả và danh sách con cháu" />
        <Banner />
        <SiteNav />
        <main className="wrap" id="main">
          {children}
        </main>
        <footer>
          <div className="wrap">
            <span>
              <b>{clan.title}</b> · {clan.place.full}
            </span>
            <span>{clan.motto}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
