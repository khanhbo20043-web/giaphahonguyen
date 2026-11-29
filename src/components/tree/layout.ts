/**
 * Tính vị trí các ô trên phả đồ bằng d3-hierarchy (bố cục cây gọn kiểu Reingold–Tilford).
 * Dữ liệu là cây thuần (mỗi người một cha), nên không cần thư viện đồ thị tổng quát.
 * Mỗi đời nằm trên một hàng ngang; phía sau có dải "Đời N" làm trục.
 */
import { stratify, tree } from "d3-hierarchy";
import type { Edge, Node } from "@xyflow/react";
import type { TreeNode } from "@/lib/types";

export const NODE_W = 156;
export const NODE_H = 92;
const GAP_X = 16;
const GAP_Y = 76;
export const ROW_H = NODE_H + GAP_Y;
/** Chừa lề trái cho nhãn "Đời N" */
const LABEL_W = 110;

export interface PersonNodeData extends Record<string, unknown> {
  person: TreeNode;
  childCount: number;
  folded: boolean;
  selected: boolean;
  onPath: boolean;
  hit: boolean;
  onToggle: (id: string) => void;
}
export interface GenRowData extends Record<string, unknown> {
  gen: number;
  count: number;
  odd: boolean;
}
export type PersonFlowNode = Node<PersonNodeData, "person">;
export type GenRowNode = Node<GenRowData, "genRow">;
export type FlowNode = PersonFlowNode | GenRowNode;

interface LayoutInput {
  rootId: string;
  byId: Map<string, TreeNode>;
  children: Map<string, TreeNode[]>;
  collapsed: Set<string>;
  path: Set<string>;
  focus: string | null;
  hits: Set<string>;
  onToggle: (id: string) => void;
}

export interface LayoutResult {
  nodes: FlowNode[];
  edges: Edge[];
  /** Tâm của từng ô, dùng để căn giữa khi chọn người */
  centers: Map<string, { x: number; y: number }>;
}

const EDGE_STYLE = { stroke: "var(--tree-line)", strokeWidth: 1.6 };
const EDGE_PATH_STYLE = { stroke: "var(--accent)", strokeWidth: 2.6 };

export function layoutTree({ rootId, byId, children, collapsed, path, focus, hits, onToggle }: LayoutInput): LayoutResult {
  const empty: LayoutResult = { nodes: [], edges: [], centers: new Map() };
  const root = byId.get(rootId);
  if (!root) return empty;

  // Lấy các người đang hiện (bỏ con cháu của nhánh đang thu gọn), đi theo chiều rộng.
  const visible: TreeNode[] = [];
  const queue: TreeNode[] = [root];
  while (queue.length) {
    const n = queue.shift()!;
    visible.push(n);
    if (collapsed.has(n.id)) continue;
    for (const c of children.get(n.id) ?? []) queue.push(c);
  }

  const hierarchy = stratify<TreeNode>()
    .id((d) => d.id)
    .parentId((d) => (d.id === rootId ? undefined : d.parentId))(visible);

  const laidOut = tree<TreeNode>()
    .nodeSize([NODE_W + GAP_X, ROW_H])
    .separation((a, b) => (a.parent === b.parent ? 1 : 1.25))(hierarchy);

  const people: PersonFlowNode[] = [];
  const edges: Edge[] = [];
  const centers = new Map<string, { x: number; y: number }>();
  const perRow = new Map<number, number>();
  let minX = Infinity;
  let maxX = -Infinity;

  for (const h of laidOut.descendants()) {
    const p = h.data;
    const kids = children.get(p.id) ?? [];
    minX = Math.min(minX, h.x);
    maxX = Math.max(maxX, h.x);
    perRow.set(h.depth, (perRow.get(h.depth) ?? 0) + 1);
    centers.set(p.id, { x: h.x, y: h.y + NODE_H / 2 });
    people.push({
      id: p.id,
      type: "person",
      position: { x: h.x - NODE_W / 2, y: h.y },
      width: NODE_W,
      height: NODE_H,
      draggable: false,
      connectable: false,
      zIndex: 2,
      data: {
        person: p,
        childCount: kids.length,
        folded: collapsed.has(p.id),
        selected: focus === p.id,
        onPath: path.has(p.id),
        hit: hits.has(p.id),
        onToggle,
      },
    });
    if (h.parent) {
      const onPath = path.has(p.id) && path.has(h.parent.data.id);
      edges.push({
        id: `${h.parent.data.id}->${p.id}`,
        source: h.parent.data.id,
        target: p.id,
        type: "step",
        selectable: false,
        focusable: false,
        style: onPath ? EDGE_PATH_STYLE : EDGE_STYLE,
        zIndex: onPath ? 1 : 0,
      });
    }
  }

  // Dải ngang cho từng đời, kéo dài hết bề rộng cây (cộng lề), làm trục "Đời N".
  const rowLeft = minX - NODE_W / 2 - LABEL_W - 40;
  const rowWidth = maxX - minX + NODE_W + LABEL_W + 120;
  const rows: GenRowNode[] = [...perRow.entries()].map(([depth, count]) => ({
    id: `row-${depth}`,
    type: "genRow",
    position: { x: rowLeft, y: depth * ROW_H - GAP_Y / 2 },
    width: rowWidth,
    height: ROW_H,
    draggable: false,
    selectable: false,
    connectable: false,
    focusable: false,
    zIndex: -1,
    style: { pointerEvents: "none" },
    data: { gen: root.gen + depth, count, odd: depth % 2 === 1 },
  }));

  return { nodes: [...rows, ...people], edges, centers };
}
