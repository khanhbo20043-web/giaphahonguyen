import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PhaDo } from "@/components/tree/PhaDo";
import { chartRoot, clan, treeNodes } from "@/lib/genealogy";

export const metadata: Metadata = { title: "Phả đồ" };

export default function TreePage() {
  // Một phả đồ liền mạch từ cụ Khiếu (đời 1); đường dòng dõi xuống cụ Hướng (chi trưởng, đời 10) mở sẵn.
  const top = chartRoot("cac-doi-tren");
  const main = chartRoot("chi-truong");
  const charts = [{ id: top.chart, label: "Toàn bộ dòng họ" }];
  return (
    <div className="container page">
      <PageHeader
        title="Phả đồ dòng họ"
        description={
          <>
            Từ cụ {top.callName} (đời 1) xuống cụ {main.callName} (Viện) đứng đầu chi trưởng (đời 10) và con cháu hôm nay.
            Bấm nút <b>▸</b> bên trái mỗi người để mở các con, bấm vào tên để xem thông tin chi tiết. Gõ tên vào ô tìm để
            đi thẳng tới người đó.
          </>
        }
      />
      <PhaDo nodes={treeNodes()} charts={charts} mainRootId={main.id} collapseFrom={clan.defaultCollapseFromGeneration} />
    </div>
  );
}
