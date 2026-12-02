import type { MetadataRoute } from "next";
import { clan, people } from "@/lib/genealogy";
import { siteUrl } from "@/lib/site";

const PAGES = ["", "/pha-do", "/pha-ky", "/ngay-gio", "/tri-thuc-nhan-sinh", "/huong-dan", "/loi-cam-on", "/lien-he"];

/** Sơ đồ trang cho công cụ tìm kiếm (chỉ khi privacy.allowSearchEngines = true). */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!clan.privacy.allowSearchEngines) return [];
  return [
    ...PAGES.map((p) => ({ url: `${siteUrl}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...people.map((p) => ({ url: `${siteUrl}/nguoi/${p.id}`, priority: 0.5 })),
  ];
}
