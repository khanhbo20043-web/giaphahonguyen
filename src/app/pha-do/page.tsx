import type { Metadata } from "next";
import { FamilyTree } from "@/components/FamilyTree";
import { clan, treeNodes } from "@/lib/genealogy";
import type { ChartId } from "@/lib/types";

export const metadata: Metadata = { title: "Phả đồ" };

export default function TreePage() {
  const charts = (Object.keys(clan.charts) as ChartId[]).map((id) => ({ id, label: clan.charts[id].label }));
  return (
    <section>
      <div className="vt">
        <h2>Phả đồ dòng họ</h2>
        <p>
          Bấm vào một người để xem thông tin chi tiết. Các nhánh từ đời thứ {clan.defaultCollapseFromGeneration + 1} trở
          xuống đang được thu gọn; bấm nút <b>+</b> dưới mỗi ô để mở, hoặc gõ tên vào ô tìm.
        </p>
      </div>
      <FamilyTree nodes={treeNodes()} charts={charts} collapseFrom={clan.defaultCollapseFromGeneration} />
    </section>
  );
}
