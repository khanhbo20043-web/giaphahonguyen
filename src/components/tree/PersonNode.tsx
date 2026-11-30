"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";
import { memo } from "react";
import { GenderFigure } from "@/components/GenderFigure";
import type { GenRowNode, PersonFlowNode } from "./layout";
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
      <GenderFigure female={p.female} size={28} className={styles.badge} />
      <b className={styles.name}>{p.label}</b>
      {p.spouseLine && <span className={styles.meta}>{p.spouseLine}</span>}
      {p.sub && <span className={styles.meta}>{p.sub}</span>}
      {childCount > 0 && (
        <button
          type="button"
          className={`nodrag nopan ${styles.toggle}`}
          aria-expanded={!folded}
          aria-label={folded ? `Mở ${p.descendants} con cháu của ${p.label}` : `Thu gọn nhánh ${p.label}`}
          title={folded ? `Mở ${p.descendants} con cháu` : "Thu gọn nhánh"}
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

/** Dải ngang nền cho một đời (nhãn "Đời N" nằm ở trục cố định bên trái, xem GenAxis). */
function GenRowView({ data }: NodeProps<GenRowNode>) {
  return <div className={styles.row} data-odd={data.odd || undefined} aria-hidden="true" />;
}

export const PersonNode = memo(PersonNodeView);
export const GenRow = memo(GenRowView);
