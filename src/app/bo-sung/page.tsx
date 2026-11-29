import type { Metadata } from "next";
import Link from "next/link";
import { people, stats } from "@/lib/genealogy";

export const metadata: Metadata = { title: "Bổ sung thông tin" };

export default function ContributePage() {
  const s = stats();
  const gaps: [string, string][] = [
    ["Ngày mất, ngày giỗ", s.withDeath ? `${s.total - s.withDeath} người chưa có` : `Chưa có ai (${s.total} người)`],
    ["Họ tên đầy đủ", `${s.total - s.withFullName} người mới có tên gọi`],
    ["Ngày sinh", `${people.filter((p) => !p.birth?.solar).length} người chưa có`],
    ["Chưa rõ tên", `${s.withoutName} người trong sơ đồ để trống tên`],
    ["Từ đường, mộ phần, tộc sử", "Chưa có thông tin"],
  ];
  return (
    <section>
      <div className="vt">
        <h2>Bổ sung thông tin</h2>
        <p>Gia phả còn nhiều chỗ trống. Con cháu biết thông tin nào xin gửi về người quản lý trang để cập nhật.</p>
      </div>
      <div className="home">
        <div className="panel">
          <h3 className="ph">Những thông tin đang thiếu</h3>
          <div className="pb">
            <table className="kv">
              <tbody>
                {gaps.map(([k, v]) => (
                  <tr key={k}>
                    <th>{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <aside className="panel">
          <h3 className="ph">Cách gửi thông tin</h3>
          <div className="pb">
            <p>
              Mỗi người xin ghi: họ tên đầy đủ, là con ai, ngày sinh, ngày mất và ngày giỗ (âm lịch), nơi an táng, nơi ở
              hiện nay.
            </p>
            <p>Có thể gửi ảnh chụp sổ sách, bài vị, bia mộ; người quản lý trang sẽ đọc và cập nhật.</p>
            <p style={{ margin: 0 }}>
              Mỗi người có trang thông tin riêng; bấm vào tên trong <Link href="/pha-ky">Phả ký</Link> để xem đang thiếu
              gì.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
