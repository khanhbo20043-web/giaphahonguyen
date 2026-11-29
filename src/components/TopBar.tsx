"use client";

import { useEffect, useState } from "react";
import { canChi, solarToLunar } from "@/lib/lunar";
import { LUNAR_MONTHS, WEEKDAYS, formatFullDate } from "@/lib/text";

/**
 * Ngày hôm nay (dương + âm lịch). Tính trên trình duyệt sau khi tải trang:
 * trang được tạo sẵn lúc build nên nếu tính ở máy chủ, ngày sẽ bị "đóng băng".
 */
export function TopBar({ note }: { note: string }) {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const now = new Date();
    const l = solarToLunar(now.getDate(), now.getMonth() + 1, now.getFullYear());
    setToday(
      `${WEEKDAYS[now.getDay()]}, ${formatFullDate(now)} · Ngày ${l.day} tháng ${l.leap ? "nhuận " : ""}${LUNAR_MONTHS[l.month]} năm ${canChi(l.year)}`,
    );
  }, []);

  return (
    <div className="topbar">
      <div className="container">
        <span suppressHydrationWarning>{today ?? " "}</span>
        <span className="topbar-note">{note}</span>
      </div>
    </div>
  );
}
