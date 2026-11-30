import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Trang "Đóng góp tư liệu" cũ đã gộp vào trang Liên hệ.
  async redirects() {
    return [{ source: "/bo-sung", destination: "/lien-he", permanent: true }];
  },
  // Mọi trang đều được tạo sẵn lúc build (dữ liệu nằm trong thư mục data/),
  // nên trang tải rất nhanh và không cần máy chủ chạy liên tục.
};

export default nextConfig;
