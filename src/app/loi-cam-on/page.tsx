import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Lời cảm ơn" };

// Nội dung thư tri ân sẽ được bổ sung sau.
export default function ThanksPage() {
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Tri ân"
        title="Trân Trọng Biết Ơn"
        description="Đôi lời tri ân gửi tới Tổ Tiên, gia đình và những tấm lòng đã cùng vun đắp nên trang gia phả này."
      />
      <EmptyState
        title="Nội dung đang được cập nhật"
        actions={
          <Link className="btn btn-primary" href="/pha-do">
            Trở về phả đồ
          </Link>
        }
      >
        Lời tri ân sẽ sớm được đăng tại đây.
      </EmptyState>
    </div>
  );
}
