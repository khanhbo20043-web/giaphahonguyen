import type { MetadataRoute } from "next";
import { clan } from "@/lib/genealogy";
import { siteUrl } from "@/lib/site";

/** Mặc định chặn công cụ tìm kiếm (đổi privacy.allowSearchEngines trong data/clan.json). */
export default function robots(): MetadataRoute.Robots {
  return clan.privacy.allowSearchEngines
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` }
    : { rules: { userAgent: "*", disallow: "/" } };
}
