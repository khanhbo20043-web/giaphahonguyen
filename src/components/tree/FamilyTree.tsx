"use client";

import {
  Background,
  BackgroundVariant,
  ControlButton,
  Controls,
  MiniMap,
  Panel,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type NodeTypes,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon, ExpandIcon, HomeIcon, ListIcon, SearchIcon } from "@/components/icons";
import { normalize } from "@/lib/text";
import type { ChartId, TreeNode } from "@/lib/types";
import { DetailPanel } from "./DetailPanel";
import { GenAxis } from "./GenAxis";
import { layoutTree, NODE_H, type FlowNode, type GenRowNode } from "./layout";
import { GenRow, PersonNode } from "./PersonNode";
import { GenderLegend } from "@/components/GenderFigure";
import styles from "./tree.module.css";

interface Props {
  nodes: TreeNode[];
  charts: { id: ChartId; label: string }[];
  /** Thu gọn sẵn các nhánh từ đời này trở xuống */
  /** Người đứng đầu chi trưởng: đường dòng dõi tới người này được mở sẵn */
  mainRootId: string;
  collapseFrom: number;
}

const nodeTypes: NodeTypes = { person: PersonNode, genRow: GenRow };
const MAX_HITS = 30;

type ViewRequest = { kind: "root" } | { kind: "node"; id: string };

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Tree({ nodes, charts, mainRootId, collapseFrom }: Props) {
  const router = useRouter();
  const flow = useReactFlow<FlowNode>();
  const wrapRef = useRef<HTMLDivElement>(null);

  /* ---------- Chỉ mục ---------- */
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

  /* ---------- Trạng thái ---------- */
  const [chart, setChart] = useState<ChartId>(charts[0].id);
  const [collapsed, setCollapsed] = useState<Set<string>>(foldedDefault);
  const [query, setQuery] = useState("");
  const [activeHit, setActiveHit] = useState(0);
  const [focus, setFocus] = useState<string | null>(null);
  const [view, setView] = useState<ViewRequest | null>(null);
  const [ready, setReady] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const root = useMemo(() => nodes.find((n) => !n.parentId), [nodes, chart]);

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

  /** Mở các nhánh tổ tiên, chọn người đó và căn giữa. */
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
      setView({ kind: "node", id });
    },
    [byId, ancestorsOf],
  );

  /* ---------- Bố cục ---------- */
  const layout = useMemo(
    () =>
      root
        ? layoutTree({ rootId: root.id, byId, children, collapsed, path, focus, hits: hitIds, onToggle: toggle })
        : { nodes: [], edges: [], centers: new Map<string, { x: number; y: number }>() },
    [root, byId, children, collapsed, path, focus, hitIds, toggle],
  );

  /* ---------- Điều khiển khung nhìn ---------- */
  // Đọc ?focus=<id> hoặc ?so-do=<sơ đồ> (từ nút "Xem trên phả đồ" và trang chủ).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const target = params.get("focus");
    const wanted = params.get("so-do");
    if (target && byId.has(target)) {
      focusOn(target);
      return;
    }
    if (wanted && charts.some((c) => c.id === wanted)) setChart(wanted as ChartId);
    setView({ kind: "root" });
  }, [focusOn, charts, byId]);

  useEffect(() => {
    if (!ready || !view || !root) return;
    const duration = prefersReducedMotion() ? 0 : 500;
    const height = wrapRef.current?.clientHeight ?? 600;
    if (view.kind === "root") {
      const c = layout.centers.get(root.id);
      if (!c) return;
      const zoom = 0.85;
      // Đặt cụ tổ ở gần mép trên thay vì giữa màn hình, để thấy được các đời bên dưới.
      void flow.setCenter(c.x, c.y + (height / 2 - NODE_H) / zoom, { zoom, duration });
    } else {
      const c = layout.centers.get(view.id);
      if (!c) return;
      void flow.setCenter(c.x, c.y, { zoom: Math.max(flow.getZoom(), 0.95), duration });
    }
    setView(null);
  }, [ready, view, root, layout, flow]);

  // Toàn màn hình
  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === wrapRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void wrapRef.current?.requestFullscreen?.();
  };

  // Khi in: thu cả cây vào khung
  useEffect(() => {
    const onPrint = () => void flow.fitView({ padding: 0.05 });
    window.addEventListener("beforeprint", onPrint);
    return () => window.removeEventListener("beforeprint", onPrint);
  }, [flow]);

  const selected = focus ? byId.get(focus) : undefined;

  return (
    <div className={styles.shell}>
      {/* Thanh công cụ */}
      <div className={styles.toolbar}>
        {charts.length > 1 && (
          <div className="segmented" role="group" aria-label="Chọn sơ đồ">
            {charts.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={chart === c.id}
                onClick={() => {
                  setChart(c.id);
                  setFocus(null);
                  setView({ kind: "root" });
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        )}

        <div className={styles.search}>
          <div className="field">
            <SearchIcon />
            <input
              className="input"
              type="search"
              placeholder="Tìm tên, ví dụ: Lâm"
              autoComplete="off"
              aria-label="Tìm tên trên phả đồ"
              role="combobox"
              aria-expanded={hits.length > 0}
              aria-controls="tree-hits"
              aria-activedescendant={hits.length ? `hit-${hits[activeHit]?.id}` : undefined}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveHit(0);
              }}
              onKeyDown={(e) => {
                const max = Math.min(hits.length, MAX_HITS);
                if (e.key === "ArrowDown" && max) {
                  e.preventDefault();
                  setActiveHit((i) => (i + 1) % max);
                } else if (e.key === "ArrowUp" && max) {
                  e.preventDefault();
                  setActiveHit((i) => (i - 1 + max) % max);
                } else if (e.key === "Enter" && hits[activeHit]) {
                  focusOn(hits[activeHit].id);
                  setQuery("");
                } else if (e.key === "Escape") {
                  setQuery("");
                }
              }}
            />
            {query && (
              <button type="button" className="field-clear" aria-label="Xóa ô tìm" onClick={() => setQuery("")}>
                <CloseIcon />
              </button>
            )}
          </div>
          {query.trim() && (
            <ul id="tree-hits" role="listbox" className={styles.hits} aria-label="Kết quả tìm">
              {hits.length === 0 && <li className={styles.noHit}>Không thấy tên này trong phả.</li>}
              {hits.slice(0, MAX_HITS).map((h, i) => {
                const parent = h.parentId ? byId.get(h.parentId) : undefined;
                return (
                  <li
                    key={h.id}
                    id={`hit-${h.id}`}
                    role="option"
                    aria-selected={i === activeHit}
                    onMouseEnter={() => setActiveHit(i)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      focusOn(h.id);
                      setQuery("");
                    }}
                  >
                    <b>{h.label}</b>
                    <small>
                      Đời {h.gen}
                      {parent ? ` · con ${parent.label}` : ""}
                    </small>
                  </li>
                );
              })}
              {hits.length > MAX_HITS && <li className={styles.noHit}>và {hits.length - MAX_HITS} người nữa…</li>}
            </ul>
          )}
        </div>

        <div className={styles.toolbarActions}>
          <button type="button" className="btn btn-sm" onClick={() => setCollapsed(new Set())}>
            Mở toàn bộ
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setCollapsed(foldedDefault());
              setView({ kind: "root" });
            }}
          >
            Thu gọn đến đời {(byId.get(mainRootId)?.gen ?? 1) + collapseFrom - 1}
          </button>
        </div>
      </div>

      {/* Ghi chú nằm trên khung cây để không đè lên các ô */}
      <GenderLegend showRing={false} className={styles.legendBar}>
        <span className={styles.legendHint}>Kéo để di chuyển · Cuộn hoặc véo để phóng to</span>
      </GenderLegend>

      {/* Khung cây */}
      <div
        ref={wrapRef}
        className={styles.canvas}
        data-fullscreen={fullscreen || undefined}
        data-detail={selected ? true : undefined}
      >
        <ReactFlow<FlowNode>
          nodes={layout.nodes}
          edges={layout.edges}
          nodeTypes={nodeTypes}
          onInit={() => setReady(true)}
          onNodeClick={(_, n) => n.type === "person" && setFocus(n.id)}
          onNodeDoubleClick={(_, n) => n.type === "person" && router.push(`/nguoi/${n.id}`)}
          onPaneClick={() => setFocus(null)}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable
          onlyRenderVisibleElements
          minZoom={0.12}
          maxZoom={1.6}
          zoomOnDoubleClick={false}
          proOptions={{ hideAttribution: true }}
          colorMode="light"
        >
          <Background variant={BackgroundVariant.Dots} gap={22} size={1.2} />
          <Controls showInteractive={false} position="bottom-left">
            <ControlButton onClick={() => setView({ kind: "root" })} title="Về cụ tổ" aria-label="Về cụ tổ">
              <HomeIcon />
            </ControlButton>
            <ControlButton
              onClick={toggleFullscreen}
              title={fullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
              aria-label={fullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
            >
              <ExpandIcon />
            </ControlButton>
          </Controls>
          <MiniMap
            pannable
            zoomable
            position="bottom-right"
            className={styles.minimap}
            nodeClassName={(n) => (n.type !== "person" ? "mm-row" : (n as FlowNode & { type: "person" }).data.person.female ? "mm-female" : "mm-male")}
            nodeBorderRadius={6}
            ariaLabel="Bản đồ thu nhỏ của phả đồ"
          />
          <GenAxis rows={layout.nodes.filter((n): n is GenRowNode => n.type === "genRow")} />
          {selected && (
            <Panel position="top-right" className={styles.detailPanel}>
              <DetailPanel
                person={selected}
                parent={selected.parentId ? byId.get(selected.parentId) : undefined}
                childCount={children.get(selected.id)?.length ?? 0}
                onClose={() => setFocus(null)}
                onCenter={() => setView({ kind: "node", id: selected.id })}
                onSelect={focusOn}
              />
            </Panel>
          )}
        </ReactFlow>
      </div>

      <p className={`small muted ${styles.altLink}`}>
        Bấm một ô để xem tóm tắt, bấm đúp để mở trang chi tiết.{" "}
        <Link href="/pha-ky">
          <ListIcon className={styles.inlineIcon} /> Xem dạng danh sách
        </Link>
      </p>
    </div>
  );
}

/** Phả đồ tương tác: kéo, phóng to, bản đồ thu nhỏ, tìm và căn giữa theo tên. */
export function FamilyTree(props: Props) {
  return (
    <ReactFlowProvider>
      <Tree {...props} />
    </ReactFlowProvider>
  );
}
