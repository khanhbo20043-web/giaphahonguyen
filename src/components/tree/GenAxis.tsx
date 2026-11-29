"use client";

import { useViewport } from "@xyflow/react";
import type { GenRowNode } from "./layout";
import styles from "./tree.module.css";

/**
 * Trục đời cố định ở mép trái khung: nhãn "Đời N" luôn hiện dù kéo cây sang ngang,
 * và chạy theo khi kéo lên/xuống hoặc phóng to.
 */
export function GenAxis({ rows }: { rows: GenRowNode[] }) {
  const { y, zoom } = useViewport();
  return (
    <div className={styles.axis} aria-hidden="true">
      {rows.map((r) => {
        const h = (r.height ?? 0) * zoom;
        return (
          <div
            key={r.id}
            className={styles.axisCell}
            data-odd={r.data.odd || undefined}
            style={{ top: r.position.y * zoom + y, height: h }}
          >
            <b style={{ fontSize: Math.max(11, Math.min(20, 20 * zoom + 4)) }}>Đời {r.data.gen}</b>
            {h > 54 && <small>{r.data.count} người</small>}
          </div>
        );
      })}
    </div>
  );
}
