import type { Metadata } from "next";
import { Ledger } from "@/components/Ledger";
import { branchOptions, clan, ledgerRows } from "@/lib/genealogy";
import type { ChartId } from "@/lib/types";

export const metadata: Metadata = { title: "Phả ký" };

export default function LedgerPage() {
  const chartIds = Object.keys(clan.charts) as ChartId[];
  const charts = chartIds.map((id) => ({ id, label: clan.charts[id].label }));
  const branches = Object.fromEntries(chartIds.map((id) => [id, branchOptions(id)])) as Record<
    ChartId,
    { id: string; label: string }[]
  >;
  return (
    <section>
      <div className="vt">
        <h2>Phả ký các đời</h2>
        <p>Danh sách thành viên theo từng đời. Bấm vào tên để xem thông tin chi tiết.</p>
      </div>
      <Ledger rows={ledgerRows()} charts={charts} branches={branches} />
    </section>
  );
}
