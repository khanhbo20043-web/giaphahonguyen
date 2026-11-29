import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { GioList } from "@/components/GioList";
import { PageHeader } from "@/components/PageHeader";
import { gioEntries } from "@/lib/genealogy";

export const metadata: Metadata = { title: "Ngày giỗ" };

export default function GioPage() {
  const entries = gioEntries();
  return (
    <div className="container page">
      <PageHeader
        title="Ngày giỗ trong năm"
        description="Ngày giỗ ghi theo âm lịch; trang tự đổi sang dương lịch cho kỳ giỗ gần nhất."
      />
      {entries.length > 0 ? (
        <GioList entries={entries} />
      ) : (
        <EmptyState
          title="Chưa có ngày giỗ nào được ghi"
          actions={
            <Link className="btn btn-primary" href="/bo-sung">
              Xem cách bổ sung
            </Link>
          }
        >
          Sơ đồ gia phả và danh sách con cháu hiện chưa ghi ngày mất, ngày giỗ của các cụ. Khi con cháu gửi ngày giỗ (theo
          âm lịch), trang này sẽ tự liệt kê và đổi sang dương lịch cho kỳ giỗ gần nhất.
        </EmptyState>
      )}
    </div>
  );
}
