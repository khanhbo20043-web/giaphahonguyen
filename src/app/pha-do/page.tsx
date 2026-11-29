import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FamilyTree } from "@/components/tree/FamilyTree";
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
            Các nhánh từ đời thứ {clan.defaultCollapseFromGeneration + 1} trở xuống đang được thu gọn. Bấm nút{" "}
            <b>+</b> dưới mỗi ô để mở, hoặc gõ tên vào ô tìm để đi thẳng tới người đó.
          </>
        }
      />
      <FamilyTree nodes={treeNodes()} charts={charts} collapseFrom={clan.defaultCollapseFromGeneration} />
    </div>
  );
}
