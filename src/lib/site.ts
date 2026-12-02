/** Địa chỉ gốc của trang. Trên Vercel tự lấy tên miền chính thức; chạy trên máy thì dùng localhost. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
