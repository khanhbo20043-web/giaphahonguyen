"use client";

import Link from "next/link";
import { Fragment, useMemo, useState, type ReactNode } from "react";
import type { ChartId, LedgerRow } from "@/lib/types";
import { normalize } from "@/lib/text";
import { CloseIcon, SearchIcon } from "./icons";
import styles from "./Ledger.module.css";

interface Props {
  rows: LedgerRow[];
  charts: { id: ChartId; label: string }[];
  branches: Record<ChartId, { id: string; label: string }[]>;
}

/** Tô nổi phần khớp từ khóa, so khớp không phân biệt dấu. */
function highlight(text: string, q: string): ReactNode {
  if (!q) return text;
  // normalize() giữ nguyên độ dài cho chữ tiếng Việt dựng sẵn (NFC), nên vị trí khớp dùng lại được.
  const plain = normalize(text);
  if (plain.length !== text.toLowerCase().trim().length) return text;
  const start = plain.indexOf(q);
  if (start < 0) return text;
  const offset = text.length - text.trimStart().length;
  const s = start + offset;
  return (
    <>
      {text.slice(0, s)}
      <mark>{text.slice(s, s + q.length)}</mark>
      {text.slice(s + q.length)}
    </>
  );
}

export function Ledger({ rows, charts, branches }: Props) {
  const [chart, setChart] = useState<ChartId>(charts[0].id);
  const [branch, setBranch] = useState("");
  const [query, setQuery] = useState("");
  const q = normalize(query);

  const filtered = useMemo(
    () => rows.filter((r) => r.chart === chart && (!branch || r.branchId === branch) && (!q || r.search.includes(q))),
    [rows, chart, branch, q],
  );

  const groups = useMemo(() => {
    const map = new Map<number, LedgerRow[]>();
    for (const r of filtered) {
      const list = map.get(r.gen) ?? [];
      list.push(r);
      map.set(r.gen, list);
    }
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [filtered]);

  return (
    <>
      <div className={styles.filters}>
        <div className="segmented" role="group" aria-label="Chọn sơ đồ">
          {charts.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={chart === c.id}
              onClick={() => {
                setChart(c.id);
                setBranch("");
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <select
          className={`select ${styles.branch}`}
          aria-label="Lọc theo nhánh"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        >
          <option value="">Tất cả các nhánh</option>
          {branches[chart].map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
        <div className={`field ${styles.search}`}>
          <SearchIcon />
          <input
            className="input"
            type="search"
            placeholder="Tìm tên, vợ/chồng…"
            aria-label="Tìm tên"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" className="field-clear" aria-label="Xóa ô tìm" onClick={() => setQuery("")}>
              <CloseIcon />
            </button>
          )}
        </div>
        <p className={styles.count} aria-live="polite">
          <b className="num">{filtered.length}</b> người
        </p>
      </div>

      {groups.length === 0 && <p className="empty">Không có ai khớp với điều kiện tìm.</p>}

      {groups.map(([gen, list]) => (
        <section className={styles.gen} key={gen} aria-labelledby={`doi-${gen}`}>
          <h2 id={`doi-${gen}`}>
            Đời thứ {gen} <span className="tag">{list.length} người</span>
          </h2>
          <div className="table-wrap">
            <table className="table table-cards">
              <thead>
                <tr>
                  <th>Họ và tên</th>
                  <th>Vợ / chồng</th>
                  <th>Ngày sinh</th>
                  <th>Con của</th>
                  <th>Nơi ở</th>
                </tr>
              </thead>
              <tbody>
                {list.map((r) => (
                  <tr key={r.id}>
                    <td data-primary>
                      <Link href={`/nguoi/${r.id}`} className={styles.name}>
                        {highlight(r.label, q)}
                      </Link>
                      {r.tags.map((t) => (
                        <Fragment key={t}>
                          {" "}
                          <span className={t === "bổ sung" ? "tag tag-gold" : "tag tag-accent"}>{t}</span>
                        </Fragment>
                      ))}
                    </td>
                    <td data-label="Vợ / chồng">{r.spouses ? highlight(r.spouses, q) : <span className="na">—</span>}</td>
                    <td data-label="Ngày sinh" className="nowrap num">
                      {r.birth || <span className="na">—</span>}
                    </td>
                    <td data-label="Con của">
                      {r.parentId ? <Link href={`/nguoi/${r.parentId}`}>{r.parentLabel}</Link> : <span className="na">—</span>}
                    </td>
                    <td data-label="Nơi ở">{r.residence || <span className="na">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </>
  );
}
