"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { GioEntry } from "@/lib/types";
import { nextSolarForLunar } from "@/lib/lunar";
import { WEEKDAYS, formatFullDate, lunarDateText } from "@/lib/text";

interface Upcoming extends GioEntry {
  date?: Date;
  days?: number;
}

/** Danh sách ngày giỗ, đổi sang dương lịch theo ngày hiện tại của người xem. */
export function GioList({ entries }: { entries: GioEntry[] }) {
  const [list, setList] = useState<Upcoming[] | null>(null);

  useEffect(() => {
    const now = new Date();
    setList(
      entries
        .map((e) => ({ ...e, ...(nextSolarForLunar(e.lunarDate, now) ?? {}) }))
        .sort((a, b) => (a.days ?? 9999) - (b.days ?? 9999)),
    );
  }, [entries]);

  return (
    <table className="ledger stack">
      <thead>
        <tr>
          <th>Dương lịch</th>
          <th>Âm lịch</th>
          <th>Giỗ</th>
          <th>Còn</th>
        </tr>
      </thead>
      <tbody>
        {(list ?? entries).map((e) => {
          const u = e as Upcoming;
          return (
            <tr key={`${e.personId}-${e.lunarDate}`}>
              <td className="y" data-l="Dương lịch">
                <b>{u.date ? formatFullDate(u.date) : "…"}</b>
                {u.date && <span className="na"> {WEEKDAYS[u.date.getDay()]}</span>}
              </td>
              <td data-l="Âm lịch">{lunarDateText(e.lunarDate)}</td>
              <td data-l="Giỗ">
                <Link href={`/nguoi/${e.personId}`}>Giỗ {e.who}</Link>
              </td>
              <td className="y" data-l="Còn">
                {u.days === undefined ? "…" : u.days === 0 ? "Hôm nay" : `${u.days} ngày`}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Một dòng "Kỳ tới: thứ…, dd/mm/yyyy" dùng trong trang từng người. */
export function NextGio({ lunarDate }: { lunarDate: string }) {
  const [text, setText] = useState("");
  useEffect(() => {
    const r = nextSolarForLunar(lunarDate, new Date());
    if (r) setText(`Kỳ tới: ${WEEKDAYS[r.date.getDay()].toLowerCase()}, ${formatFullDate(r.date)}`);
  }, [lunarDate]);
  return text ? <span className="na">{text}</span> : null;
}
