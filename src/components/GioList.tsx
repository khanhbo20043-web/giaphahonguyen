"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { GioEntry } from "@/lib/types";
import { nextSolarForLunar } from "@/lib/lunar";
import { WEEKDAYS, formatFullDate, lunarDateText } from "@/lib/text";
import { IncenseIcon } from "./icons";
import styles from "./GioList.module.css";

interface Upcoming extends GioEntry {
  date?: Date;
  days?: number;
}

const daysText = (d?: number) => (d === undefined ? "…" : d === 0 ? "Hôm nay" : `Còn ${d} ngày`);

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

  const rows: Upcoming[] = list ?? entries;
  const next = list?.[0];

  return (
    <>
      {next?.date && (
        <section className={styles.next} aria-label="Kỳ giỗ gần nhất">
          <div className={styles.nextIcon}>
            <IncenseIcon />
          </div>
          <div className={styles.nextBody}>
            <span className="eyebrow">Kỳ giỗ gần nhất</span>
            <h2>
              <Link href={`/nguoi/${next.personId}`}>Giỗ {next.who}</Link>
            </h2>
            <p>
              {WEEKDAYS[next.date.getDay()]}, {formatFullDate(next.date)} · {lunarDateText(next.lunarDate)}
            </p>
          </div>
          <div className={styles.nextDays}>
            <b className="num">{next.days === 0 ? "Hôm nay" : next.days}</b>
            {next.days !== 0 && <span>ngày nữa</span>}
          </div>
        </section>
      )}

      <div className="table-wrap">
        <table className="table table-cards">
          <thead>
            <tr>
              <th>Giỗ</th>
              <th>Dương lịch</th>
              <th>Âm lịch</th>
              <th className="right">Còn</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((e) => (
              <tr key={`${e.personId}-${e.lunarDate}`}>
                <td data-primary>
                  <Link href={`/nguoi/${e.personId}`}>
                    <b>Giỗ {e.who}</b>
                  </Link>
                </td>
                <td data-label="Dương lịch" className="nowrap num">
                  {e.date ? (
                    <>
                      {formatFullDate(e.date)} <span className="na">{WEEKDAYS[e.date.getDay()]}</span>
                    </>
                  ) : (
                    "…"
                  )}
                </td>
                <td data-label="Âm lịch">{lunarDateText(e.lunarDate)}</td>
                <td data-label="Còn" className="right nowrap">
                  {e.days === 0 ? <span className="tag tag-accent">Hôm nay</span> : daysText(e.days)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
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
