import Link from "next/link";

export default function NotFound() {
  return (
    <div className="notfound">
      <h2>Không tìm thấy trang</h2>
      <p>Có thể người này đã được đổi mã trong gia phả, hoặc đường link bị gõ nhầm.</p>
      <p style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
        <Link className="btn pri" href="/pha-ky">
          Tra cứu theo tên
        </Link>
        <Link className="btn" href="/">
          Về trang chủ
        </Link>
      </p>
    </div>
  );
}
