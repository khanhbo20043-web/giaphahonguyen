export type NavLink = { href: string; label: string };

/** Mục "Thư viện" có menu con, giống trang cũ (bỏ mục Tin tức). Dùng cho thanh trên cùng và chân trang. */
export const LIBRARY_LINKS: NavLink[] = [
  { href: "/ngay-gio", label: "Sự kiện – Ngày giỗ" },
  { href: "/tri-thuc-nhan-sinh", label: "Tri thức nhân sinh" },
  { href: "/huong-dan", label: "Hướng dẫn" },
  { href: "/loi-cam-on", label: "Lời cảm ơn" },
];
