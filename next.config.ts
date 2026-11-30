import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Trang "Đóng góp tư liệu" cũ đã gộp vào trang Liên hệ.
  async redirects() {
    return [
      { source: "/bo-sung", destination: "/lien-he", permanent: true },
      // Ô "ông Kiên" (con ông Phai) trong sơ đồ cũ chính là cụ Hướng (Viện), đã gộp vào trang cụ Hướng.
      { source: "/nguoi/p523", destination: "/nguoi/p1", permanent: true },
    ];
  },
  // Mọi trang đều được tạo sẵn lúc build (dữ liệu nằm trong thư mục data/),
  // nên trang tải rất nhanh và không cần máy chủ chạy liên tục.
};

export default nextConfig;
