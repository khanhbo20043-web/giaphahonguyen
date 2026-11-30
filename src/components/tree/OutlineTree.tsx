"use client";

import Link from "next/link";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { normalize } from "@/lib/text";
import type { ChartId, TreeNode } from "@/lib/types";
import { GenderFigure, GenderLegend, MarriageRing } from "@/components/GenderFigure";
import styles from "./outline.module.css";

interface Props {
  nodes: TreeNode[];
  charts: { id: ChartId; label: string }[];
  chart: ChartId;
  onChartChange: (c: ChartId) => void;
  /** Thu gọn sẵn các nhánh từ đời này trở xuống */
  /** Người đứng đầu chi trưởng: đường dòng dõi tới người này được mở sẵn */
  mainRootId: string;
  collapseFrom: number;
  /** Người cần mở sẵn và làm nổi (từ ?focus=) */
  initialFocus?: string;
  onHorizontal: () => void;
}

/** Phả đồ dạng cây danh sách thụt lề: mỗi dòng một người, kèm vợ/chồng và số hậu duệ. */
export function OutlineTree({ nodes, charts, chart, onChartChange, mainRootId, collapseFrom, initialFocus, onHorizontal }: Props) {
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const children = useMemo(() => {
    const map = new Map<string, TreeNode[]>();
    for (const n of nodes) {
      if (!n.parentId) continue;
      const list = map.get(n.parentId) ?? [];
      list.push(n);
      map.set(n.parentId, list);
    }
    return map;
  }, [nodes]);

  const foldedDefault = useCallback(
    () => {
      // Mở sẵn đường dòng dõi từ cụ đứng đầu xuống người đứng đầu chi trưởng; nhánh phụ ở các đời trên thu gọn,
      // trong chi trưởng thì thu gọn từ bậc `collapseFrom` trở xuống.
      const main = byId.get(mainRootId);
      const onPath = new Set<string>();
      for (let cur = main; cur; cur = cur.parentId ? byId.get(cur.parentId) : undefined) onPath.add(cur.id);
      const mainGen = main?.gen ?? 1;
      return new Set(
        nodes
          .filter((n) => children.has(n.id) && !onPath.has(n.id))
          .filter((n) => n.chart !== main?.chart || n.gen - mainGen + 1 >= collapseFrom)
          .map((n) => n.id),
      );
    },
    [nodes, children, collapseFrom, byId, mainRootId],
  );

  const [collapsed, setCollapsed] = useState<Set<string>>(foldedDefault);
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [hitIndex, setHitIndex] = useState(0);
  const [current, setCurrent] = useState<string | null>(null);

  const root = useMemo(() => nodes.find((n) => !n.parentId), [nodes, chart]);

  const ancestorsOf = useCallback(
    (id: string) => {
      const chain: string[] = [];
      let cur = byId.get(id)?.parentId ? byId.get(byId.get(id)!.parentId!) : undefined;
      while (cur) {
        chain.push(cur.id);
        cur = cur.parentId ? byId.get(cur.parentId) : undefined;
      }
      return chain;
    },
    [byId],
  );

  /** Mở các nhánh tổ tiên rồi cuộn tới người đó. */
  const reveal = useCallback(
    (id: string) => {
      const node = byId.get(id);
      if (!node) return;
      if (node.chart !== chart) onChartChange(node.chart);
      setCollapsed((prev) => {
        const next = new Set(prev);
        for (const a of ancestorsOf(id)) next.delete(a);
        return next;
      });
      setCurrent(id);
    },
    [byId, chart, onChartChange, ancestorsOf],
  );

  useEffect(() => {
    // Chỉ chạy khi mở trang (hoặc khi người cần mở đổi), không chạy lại khi đổi sơ đồ.
    if (initialFocus) reveal(initialFocus);
  }, [initialFocus]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!current) return;
    const t = window.setTimeout(() => {
      document.getElementById(`o-${current}`)?.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [current, collapsed]);

  const hits = useMemo(() => {
    const q = normalize(submitted);
    return q ? nodes.filter((n) => n.search.includes(q)) : [];
  }, [submitted, nodes]);
  const hitIds = useMemo(() => new Set(hits.map((h) => h.id)), [hits]);

  const search = () => {
    const q = query.trim();
    if (!q) {
      setSubmitted("");
      return;
    }
    if (q === submitted && hits.length) {
      // Bấm lại "Tìm" → sang người kế tiếp
      const next = (hitIndex + 1) % hits.length;
      setHitIndex(next);
      reveal(hits[next].id);
      return;
    }
    setSubmitted(q);
    setHitIndex(0);
    const first = nodes.find((n) => n.search.includes(normalize(q)));
    if (first) reveal(first.id);
    else setCurrent(null);
  };

  const toggle = useCallback(
    (id: string) =>
      setCollapsed((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      }),
    [],
  );

  const collapseAll = () => {
    setCurrent(null);
    setCollapsed(new Set(nodes.filter((n) => children.has(n.id) && n.parentId).map((n) => n.id)));
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.controls}>
        {charts.length > 1 && (
          <div className="segmented" role="group" aria-label="Chọn sơ đồ">
            {charts.map((c) => (
              <button key={c.id} type="button" aria-pressed={chart === c.id} onClick={() => onChartChange(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        )}

        <form
          className={styles.searchRow}
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            search();
          }}
        >
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Tìm thành viên theo tên..."
            aria-label="Tìm thành viên theo tên"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className={styles.outlineBtn}>
            {submitted && submitted === query.trim() && hits.length > 1 ? "Tiếp" : "Tìm"}
          </button>
        </form>
        {submitted && (
          <p className={styles.searchNote} role="status">
            {hits.length === 0
              ? `Không thấy “${submitted}” trong phả.`
              : `Người ${hitIndex + 1}/${hits.length} khớp “${submitted}”${hits.length > 1 ? " — bấm Tiếp để xem người kế" : ""}.`}
          </p>
        )}

        <div className={styles.actions}>
          <button type="button" className={styles.outlineBtn} onClick={() => setCollapsed(new Set())}>
            Mở rộng tất cả
          </button>
          <button type="button" className={styles.outlineBtn} onClick={collapseAll}>
            Thu gọn tất cả
          </button>
          <button type="button" className={styles.outlineBtn} onClick={onHorizontal}>
            Xem sơ đồ ngang →
          </button>
        </div>
      </div>

      <GenderLegend className={styles.legend} />

      <div className={styles.scroller}>
        {root ? (
          <ul className={styles.tree} aria-label="Phả đồ dạng danh sách">
            <Branch
              node={root}
              childrenOf={children}
              collapsed={collapsed}
              hits={hitIds}
              current={current}
              onToggle={toggle}
            />
          </ul>
        ) : (
          <p className="empty">Chưa có dữ liệu cho sơ đồ này.</p>
        )}
      </div>
    </div>
  );
}

interface BranchProps {
  node: TreeNode;
  childrenOf: Map<string, TreeNode[]>;
  collapsed: Set<string>;
  hits: Set<string>;
  current: string | null;
  onToggle: (id: string) => void;
}

const Branch = memo(function Branch({ node, childrenOf, collapsed, hits, current, onToggle }: BranchProps) {
  const kids = childrenOf.get(node.id) ?? [];
  const open = kids.length > 0 && !collapsed.has(node.id);
  return (
    <li>
      <div className={styles.row} id={`o-${node.id}`}>
        {kids.length ? (
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-label={`${open ? "Thu gọn" : "Mở"} nhánh ${node.label} (${kids.length} người con)`}
            onClick={() => onToggle(node.id)}
          >
            <span aria-hidden="true">{open ? "▾" : "▸"}</span>
          </button>
        ) : (
          <span className={styles.toggleSpacer} aria-hidden="true" />
        )}

        <Link
          href={`/nguoi/${node.id}`}
          className={styles.card}
          data-female={node.female || undefined}
          data-hit={hits.has(node.id) || undefined}
          data-current={current === node.id || undefined}
        >
          <GenderFigure female={node.female} />
          <span className={styles.name}>{node.label}</span>
          {node.years && <span className={styles.years}>{node.years}</span>}
        </Link>

        {node.spouses.map((s, i) => (
          <span key={i} className={styles.card} data-spouse data-female={!node.female || undefined}>
            <MarriageRing />
            <GenderFigure female={!node.female} />
            <span className={styles.name}>{s.name}</span>
            {s.years && <span className={styles.years}>{s.years}</span>}
          </span>
        ))}

        {node.descendants > 0 && <span className={styles.count}>{node.descendants} hậu duệ</span>}
      </div>

      {open && (
        <ul className={styles.children}>
          {kids.map((k) => (
            <Branch
              key={k.id}
              node={k}
              childrenOf={childrenOf}
              collapsed={collapsed}
              hits={hits}
              current={current}
              onToggle={onToggle}
            />
          ))}
        </ul>
      )}
    </li>
  );
});
