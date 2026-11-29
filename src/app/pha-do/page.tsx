import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PhaDo } from "@/components/tree/PhaDo";
import { clan, treeNodes } from "@/lib/genealogy";
import type { ChartId } from "@/lib/types";

export const metadata: Metadata = { title: "Phả đồ" };

export default function TreePage() {
  const charts = (Object.keys(clan.charts) as ChartId[]).map((id) => ({ id, label: clan.charts[id].label }));
  return (
    <div className="container page">
      <PageHeader
        title="Phả đồ dòng họ"
        description={
          <>
            Bấm nút <b>▸</b> bên trái mỗi người để mở các con, bấm vào tên để xem thông tin chi tiết. Gõ tên vào ô
            tìm để đi thẳng tới người đó.
          </>
        }
      />
      <PhaDo nodes={treeNodes()} charts={charts} collapseFrom={clan.defaultCollapseFromGeneration} />
    </div>
  );
}
