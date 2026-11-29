import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Be_Vietnam_Pro, Noto_Serif } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { themeScript } from "@/lib/theme";
import { TopBar } from "@/components/TopBar";
import { clan } from "@/lib/genealogy";
import "./globals.css";

const body = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
  display: "swap",
});

const display = Noto_Serif({
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf6ee" },
    { media: "(prefers-color-scheme: dark)", color: "#16110e" },
  ],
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
        <TopBar note="Lập từ sơ đồ gia phả và danh sách con cháu" />
        <SiteHeader surname={clan.surname} title={clan.title} place={clan.place.short} />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <span>
              <b>{clan.title}</b> · {clan.place.full}
            </span>
            <i>{clan.motto}</i>
          </div>
        </footer>
      </body>
    </html>
  );
}
