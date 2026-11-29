/** Bỏ dấu tiếng Việt và viết thường, dùng cho tìm kiếm không phân biệt dấu. */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

export const LUNAR_MONTHS = [
  "",
  "Giêng",
  "Hai",
  "Ba",
  "Tư",
  "Năm",
  "Sáu",
  "Bảy",
  "Tám",
  "Chín",
  "Mười",
  "Mười một",
  "Chạp",
] as const;

export const WEEKDAYS = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"] as const;

/** "12-3" → "ngày 12 tháng Ba âm lịch" */
export function lunarDateText(value: string): string {
  const [d, m] = value.split("-").map(Number);
  return `ngày ${d} tháng ${LUNAR_MONTHS[m] ?? m} âm lịch`;
}

export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function formatDayMonth(date: Date): string {
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}`;
}

export function formatFullDate(date: Date): string {
  return `${formatDayMonth(date)}/${date.getFullYear()}`;
}

/** Lấy năm từ "dd/mm/yyyy" hoặc "yyyy". */
export function yearOf(value?: string): number | undefined {
  if (!value) return undefined;
  const match = value.match(/(\d{4})$/);
  return match ? Number(match[1]) : undefined;
}

/** Đổi "dd/mm/yyyy" (hoặc "yyyy") thành số để so sánh, sắp xếp. */
export function dateSortKey(value?: string): number {
  if (!value) return 0;
  const parts = value.split("/").map(Number);
  if (parts.length === 3) return parts[2] * 10000 + parts[1] * 100 + parts[0];
  return (parts[0] || 0) * 10000;
}
