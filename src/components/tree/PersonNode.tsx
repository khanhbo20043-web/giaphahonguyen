"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { memo } from "react";
import { Avatar } from "@/components/Avatar";
import type { PersonFlowNode } from "./layout";
import styles from "./tree.module.css";

/** Một ô người trên phả đồ. */
function PersonNodeView({ data }: NodeProps<PersonFlowNode>) {
  const { person: p, childCount, folded, selected, onPath, hit, onToggle } = data;
  const cls = [
    styles.node,
    p.female ? styles.female : styles.male,
    selected && styles.selected,
    onPath && !selected && styles.onPath,
    hit && styles.hit,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} aria-label={`${p.label}, đời ${p.gen}${p.sub ? `, ${p.sub}` : ""}`}>
      <Handle type="target" position={Position.Top} className={styles.handle} isConnectable={false} />
      <span className={styles.gen}>Đời {p.gen}</span>
      <span className={styles.nameRow}>
        <Avatar name={p.label} seed={p.id} female={p.female} photo={p.photo} size={28} />
        <b className={styles.name}>{p.label}</b>
      </span>
      {p.spouseLine && <span className={styles.meta}>{p.spouseLine}</span>}
      {p.sub && <span className={styles.meta}>{p.sub}</span>}
      {childCount > 0 && (
        <button
          type="button"
          className={`nodrag nopan ${styles.toggle}`}
          aria-expanded={!folded}
          aria-label={folded ? `Mở ${p.descendants} con cháu của ${p.label}` : `Thu gọn nhánh ${p.label}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggle(p.id);
          }}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          {folded ? `+${p.descendants}` : "−"}
        </button>
      )}
      <Handle type="source" position={Position.Bottom} className={styles.handle} isConnectable={false} />
    </div>
  );
}

export const PersonNode = memo(PersonNodeView);
