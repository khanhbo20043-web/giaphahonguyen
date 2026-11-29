import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";
import { SearchIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="container page">
      <EmptyState
        icon={<SearchIcon />}
        title="Không tìm thấy trang"
        actions={
          <>
            <Link className="btn btn-primary" href="/pha-ky">
              Tra cứu theo tên
            </Link>
            <Link className="btn" href="/">
              Về trang chủ
            </Link>
          </>
        }
      >
        Có thể người này đã được đổi mã trong gia phả, hoặc đường link bị gõ nhầm.
      </EmptyState>
    </div>
  );
}
