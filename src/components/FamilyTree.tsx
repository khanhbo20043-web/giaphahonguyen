"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { ChartId, TreeNode } from "@/lib/types";
import { normalize } from "@/lib/text";

interface Props {
  nodes: TreeNode[];
  charts: { id: ChartId; label: string }[];
  /** Thu gọn sẵn các nhánh từ đời này trở xuống */
  collapseFrom: number;
}

const cls = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");
const MAX_HITS = 24;

export function FamilyTree({ nodes, charts, collapseFrom }: Props) {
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
    () => new Set(nodes.filter((n) => n.gen >= collapseFrom && children.has(n.id)).map((n) => n.id)),
    [nodes, children, collapseFrom],
  );

  const [chart, setChart] = useState<ChartId>(charts[0].id);
  const [collapsed, setCollapsed] = useState<Set<string>>(foldedDefault);
  const [zoom, setZoom] = useState(80);
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState<string | null>(null);
  const [scrollRequest, setScrollRequest] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  const root = useMemo(() => nodes.find((n) => n.chart === chart && !n.parentId), [nodes, chart]);

  const ancestorsOf = useCallback(
    (id: string) => {
      const chain: string[] = [];
      let cur = byId.get(id);
      while (cur) {
        chain.push(cur.id);
        cur = cur.parentId ? byId.get(cur.parentId) : undefined;
      }
      return chain;
    },
    [byId],
  );

  const path = useMemo(() => new Set(focus ? ancestorsOf(focus) : []), [focus, ancestorsOf]);

  const hits = useMemo(() => {
    const q = normalize(query);
    return q ? nodes.filter((n) => n.search.includes(q)) : [];
  }, [query, nodes]);
  const hitIds = useMemo(() => new Set(hits.map((h) => h.id)), [hits]);

  const focusOn = useCallback(
    (id: string) => {
      const node = byId.get(id);
      if (!node) return;
      setChart(node.chart);
      setCollapsed((prev) => {
        const next = new Set(prev);
        for (const a of ancestorsOf(id).slice(1)) next.delete(a);
        return next;
      });
      setFocus(id);
      setScrollRequest((n) => n + 1);
    },
    [byId, ancestorsOf],
  );

  // Đọc ?focus=<id> hoặc ?so-do=<sơ đồ> trên địa chỉ trang (từ nút "Xem trên phả đồ").
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const target = params.get("focus");
    const wanted = params.get("so-do");
    if (target) focusOn(target);
    else if (wanted && charts.some((c) => c.id === wanted)) setChart(wanted as ChartId);
  }, [focusOn, charts]);

  // Căn giữa người đứng đầu khi đổi sơ đồ.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const frame = requestAnimationFrame(() => {
      box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
    });
    return () => cancelAnimationFrame(frame);
  }, [chart]);

  // Cuộn tới người đang chọn.
  useEffect(() => {
    if (!focus || !scrollRequest) return;
    const timer = window.setTimeout(() => {
      document.getElementById(`n-${focus}`)?.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [focus, scrollRequest]);

  const toggle = (id: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const renderNode = (n: TreeNode): ReactNode => {
    const kids = children.get(n.id) ?? [];
    const folded = collapsed.has(n.id);
    return (
      <li key={n.id} className={kids.length && folded ? "cl" : undefined}>
        <div className="nd">
          <Link
            href={`/nguoi/${n.id}`}
            id={`n-${n.id}`}
            className={cls("node", n.female && "f", path.has(n.id) && "path", focus === n.id && "sel", hitIds.has(n.id) && "hit")}
          >
            <small>Đời {n.gen}</small>
            <b>{n.label}</b>
            {n.spouseLine && <em className="spl">{n.spouseLine}</em>}
            {n.sub && <span>{n.sub}</span>}
          </Link>
          {kids.length > 0 && (
            <button
              type="button"
              className="tg"
              aria-expanded={!folded}
              aria-label={folded ? `Mở ${n.descendants} con cháu của ${n.label}` : `Thu gọn nhánh ${n.label}`}
              onClick={() => toggle(n.id)}
            >
              {folded ? `+${n.descendants}` : "−"}
            </button>
          )}
        </div>
        {kids.length > 0 && !folded && <ul>{kids.map(renderNode)}</ul>}
      </li>
    );
  };

  return (
    <>
      <div className="bar chartsel" role="group" aria-label="Chọn sơ đồ">
        {charts.map((c) => (
          <button
            key={c.id}
            type="button"
            className="btn"
            aria-pressed={chart === c.id}
            onClick={() => {
              setChart(c.id);
              setFocus(null);
            }}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="bar">
        <div className="field">
          <label htmlFor="tree-search">Tìm tên</label>
          <input
            id="tree-search"
            type="search"
            placeholder="Ví dụ: Lâm"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && hits[0]) focusOn(hits[0].id);
            }}
          />
        </div>
        <div className="field">
          <label htmlFor="tree-zoom">Cỡ</label>
          <input
            id="tree-zoom"
            type="range"
            min={40}
            max={110}
            step={5}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
          />
          <label htmlFor="tree-zoom">{zoom}%</label>
        </div>
        <button type="button" className="btn" onClick={() => setCollapsed(new Set())}>
          Mở toàn bộ
        </button>
        <button type="button" className="btn" onClick={() => setCollapsed(foldedDefault())}>
          Thu gọn đến đời {collapseFrom}
        </button>
        <span className="legend">
          <span>
            <i />
            Nam
          </span>
          <span>
            <i className="f" />
            Nữ
          </span>
        </span>
      </div>

      {query.trim() && (
        <div className="hits" aria-live="polite">
          {hits.length === 0 && <span className="empty">Không thấy tên này trong phả.</span>}
          {hits.slice(0, MAX_HITS).map((h) => {
            const parent = h.parentId ? byId.get(h.parentId) : undefined;
            return (
              <button key={h.id} type="button" onClick={() => focusOn(h.id)}>
                {h.label}, đời {h.gen}
                {parent ? `, con ${parent.label}` : ""}
              </button>
            );
          })}
          {hits.length > MAX_HITS && <span className="empty">và {hits.length - MAX_HITS} người nữa</span>}
        </div>
      )}

      <div className="treebox" ref={boxRef}>
        <div className="tree" style={{ zoom: zoom / 100 }}>
          {root && <ul>{renderNode(root)}</ul>}
        </div>
      </div>
    </>
  );
}
