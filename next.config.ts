import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Mọi trang đều được tạo sẵn lúc build (dữ liệu nằm trong thư mục data/),
  // nên trang tải rất nhanh và không cần máy chủ chạy liên tục.
};

export default nextConfig;
