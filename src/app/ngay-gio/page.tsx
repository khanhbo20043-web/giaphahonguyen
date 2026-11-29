import type { Metadata } from "next";
import Link from "next/link";
import { GioList } from "@/components/GioList";
import { gioEntries } from "@/lib/genealogy";

export const metadata: Metadata = { title: "Ngày giỗ" };

export default function GioPage() {
  const entries = gioEntries();
  return (
    <section>
      <div className="vt">
        <h2>Ngày giỗ trong năm</h2>
        <p>Ngày giỗ ghi theo âm lịch; trang tự đổi sang dương lịch cho kỳ giỗ gần nhất.</p>
      </div>
      {entries.length > 0 ? (
        <GioList entries={entries} />
      ) : (
        <div className="panel">
          <div className="pb emptybox">
            <b>Chưa có ngày giỗ nào được ghi.</b>
            <p>
              Sơ đồ gia phả và danh sách con cháu hiện chưa ghi ngày mất, ngày giỗ của các cụ. Khi con cháu gửi ngày giỗ
              (theo âm lịch), trang này sẽ tự liệt kê và đổi sang dương lịch cho kỳ giỗ gần nhất.
            </p>
            <Link className="btn pri" href="/bo-sung">
              Xem cách bổ sung
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
