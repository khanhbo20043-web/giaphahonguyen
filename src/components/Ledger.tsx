"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ChartId, LedgerRow } from "@/lib/types";
import { normalize } from "@/lib/text";

interface Props {
  rows: LedgerRow[];
  charts: { id: ChartId; label: string }[];
  branches: Record<ChartId, { id: string; label: string }[]>;
}

export function Ledger({ rows, charts, branches }: Props) {
  const [chart, setChart] = useState<ChartId>(charts[0].id);
  const [branch, setBranch] = useState("");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = normalize(query);
    return rows.filter((r) => r.chart === chart && (!branch || r.branchId === branch) && (!q || r.search.includes(q)));
  }, [rows, chart, branch, query]);

  const groups = useMemo(() => {
    const map = new Map<number, LedgerRow[]>();
    for (const r of filtered) map.set(r.gen, [...(map.get(r.gen) ?? []), r]);
    return [...map.entries()].sort((a, b) => a[0] - b[0]);
  }, [filtered]);

  return (
    <>
      <div className="bar">
        <select
          aria-label="Chọn sơ đồ"
          value={chart}
          onChange={(e) => {
            setChart(e.target.value as ChartId);
            setBranch("");
          }}
        >
          {charts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <select aria-label="Lọc theo nhánh" value={branch} onChange={(e) => setBranch(e.target.value)}>
          <option value="">Tất cả các nhánh</option>
          {branches[chart].map((b) => (
            <option key={b.id} value={b.id}>
              {b.label}
            </option>
          ))}
        </select>
        <div className="field">
          <label htmlFor="ledger-search">Tìm tên</label>
          <input id="ledger-search" type="search" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <p className="count" aria-live="polite">
        {filtered.length} người
      </p>

      {groups.length === 0 && <p className="empty">Không có ai khớp với điều kiện tìm.</p>}

      {groups.map(([gen, list]) => (
        <div className="gen" key={gen}>
          <h3>
            Đời thứ {gen}
            <span>{list.length} người</span>
          </h3>
          <table className="ledger stack">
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
                  <td data-l="Họ và tên">
                    <Link href={`/nguoi/${r.id}`}>{r.label}</Link>
                    {r.tags.map((t) => (
                      <span key={t} className={t === "bổ sung" ? "tag n" : "tag"}>
                        {t}
                      </span>
                    ))}
                  </td>
                  <td data-l="Vợ / chồng">{r.spouses || "—"}</td>
                  <td className="y" data-l="Ngày sinh">
                    {r.birth || "—"}
                  </td>
                  <td data-l="Con của">{r.parentId ? <Link href={`/nguoi/${r.parentId}`}>{r.parentLabel}</Link> : "—"}</td>
                  <td data-l="Nơi ở">{r.residence || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </>
  );
}
