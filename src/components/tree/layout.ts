/**
 * Tính vị trí các ô trên phả đồ bằng d3-hierarchy (bố cục cây gọn kiểu Reingold–Tilford).
 * Dữ liệu là cây thuần (mỗi người một cha), nên không cần thư viện đồ thị tổng quát.
 */
import { stratify, tree } from "d3-hierarchy";
import type { Edge, Node } from "@xyflow/react";
import type { TreeNode } from "@/lib/types";

export const NODE_W = 168;
export const NODE_H = 112;
const GAP_X = 20;
const GAP_Y = 64;

export interface PersonNodeData extends Record<string, unknown> {
  person: TreeNode;
  childCount: number;
  folded: boolean;
  selected: boolean;
  onPath: boolean;
  hit: boolean;
  onToggle: (id: string) => void;
}
export type PersonFlowNode = Node<PersonNodeData, "person">;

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
  nodes: PersonFlowNode[];
  edges: Edge[];
  /** Tâm của từng ô, dùng để căn giữa khi chọn người */
  centers: Map<string, { x: number; y: number }>;
}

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
    .nodeSize([NODE_W + GAP_X, NODE_H + GAP_Y])
    .separation((a, b) => (a.parent === b.parent ? 1 : 1.18))(hierarchy);

  const nodes: PersonFlowNode[] = [];
  const edges: Edge[] = [];
  const centers = new Map<string, { x: number; y: number }>();

  for (const h of laidOut.descendants()) {
    const p = h.data;
    const kids = children.get(p.id) ?? [];
    centers.set(p.id, { x: h.x, y: h.y + NODE_H / 2 });
    nodes.push({
      id: p.id,
      type: "person",
      position: { x: h.x - NODE_W / 2, y: h.y },
      width: NODE_W,
      height: NODE_H,
      draggable: false,
      connectable: false,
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
        type: "smoothstep",
        selectable: false,
        focusable: false,
        className: onPath ? "edge-path" : undefined,
        zIndex: onPath ? 1 : 0,
      });
    }
  }

  return { nodes, edges, centers };
}
