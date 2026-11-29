import type { Metadata } from "next";
import { Ledger } from "@/components/Ledger";
import { PageHeader } from "@/components/PageHeader";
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
    <div className="container page">
      <PageHeader
        title="Phả ký các đời"
        description="Danh sách thành viên theo từng đời. Gõ tên (có dấu hay không dấu đều được) hoặc lọc theo nhánh, bấm vào tên để xem chi tiết."
      />
      <Ledger rows={ledgerRows()} charts={charts} branches={branches} />
    </div>
  );
}
