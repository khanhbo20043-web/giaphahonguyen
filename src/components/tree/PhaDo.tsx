"use client";

import { useEffect, useState } from "react";
import type { ChartId, TreeNode } from "@/lib/types";
import { FamilyTree } from "./FamilyTree";
import { OutlineTree } from "./OutlineTree";
import styles from "./outline.module.css";

interface Props {
  nodes: TreeNode[];
  charts: { id: ChartId; label: string }[];
  /** Người đứng đầu chi trưởng (cụ Hướng): đường dòng dõi tới người này được mở sẵn */
  mainRootId: string;
  collapseFrom: number;
}

/** Trang phả đồ: mặc định dạng cây danh sách, có thể chuyển sang sơ đồ ngang. */
export function PhaDo({ nodes, charts, mainRootId, collapseFrom }: Props) {
  const [mode, setMode] = useState<"list" | "chart">("list");
  const [chart, setChart] = useState<ChartId>(charts[0].id);
  const [focus, setFocus] = useState<string | undefined>();

  // Đọc ?focus=, ?so-do=, ?kieu=ngang trên địa chỉ trang.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wanted = params.get("so-do");
    if (wanted && charts.some((c) => c.id === wanted)) setChart(wanted as ChartId);
    const f = params.get("focus");
    if (f) setFocus(f);
    if (params.get("kieu") === "ngang") setMode("chart");
  }, [charts]);

  const switchTo = (m: "list" | "chart") => {
    setMode(m);
    const url = new URL(window.location.href);
    if (m === "chart") url.searchParams.set("kieu", "ngang");
    else url.searchParams.delete("kieu");
    window.history.replaceState(null, "", url);
    window.scrollTo({ top: 0 });
  };

  if (mode === "chart") {
    return (
      <div className={styles.wrap}>
        <div className={styles.controls}>
          <button type="button" className={styles.outlineBtn} onClick={() => switchTo("list")}>
            ← Xem dạng cây danh sách
          </button>
        </div>
        <FamilyTree nodes={nodes} charts={charts} mainRootId={mainRootId} collapseFrom={collapseFrom} />
      </div>
    );
  }

  return (
    <OutlineTree
      nodes={nodes}
      charts={charts}
      chart={chart}
      onChartChange={setChart}
      mainRootId={mainRootId}
      collapseFrom={collapseFrom}
      initialFocus={focus}
      onHorizontal={() => switchTo("chart")}
    />
  );
}
