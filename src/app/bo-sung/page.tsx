import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { people, stats } from "@/lib/genealogy";
import styles from "./bo-sung.module.css";

export const metadata: Metadata = { title: "Bổ sung thông tin" };

export default function ContributePage() {
  const s = stats();
  const withBirth = people.filter((p) => p.birth?.solar).length;
  const named = s.total - s.withoutName;

  /** [mục, đã có, tổng] */
  const progress: [string, number, number][] = [
    ["Họ tên đầy đủ", s.withFullName, s.total],
    ["Có tên (kể cả tên gọi)", named, s.total],
    ["Ngày sinh", withBirth, s.total],
    ["Ngày mất, ngày giỗ", s.withDeath, s.total],
  ];

  const steps = [
    "Ghi họ tên đầy đủ của người cần bổ sung, và là con của ai.",
    "Ghi ngày sinh, ngày mất và ngày giỗ (theo âm lịch), nơi an táng, nơi ở hiện nay — biết đến đâu ghi đến đó.",
    "Nếu có, chụp ảnh sổ sách, bài vị, bia mộ hoặc ảnh chân dung gửi kèm.",
    "Gửi cho người quản lý trang; thông tin sẽ được đọc, kiểm tra và cập nhật lên web.",
  ];

  return (
    <div className="container page">
      <PageHeader
        title="Bổ sung thông tin"
        description="Gia phả còn nhiều chỗ trống. Con cháu biết thông tin nào xin gửi về người quản lý trang để cập nhật."
      />
      <div className="grid-main">
        <section className="card" aria-labelledby="dang-thieu">
          <h2 className="card-title" id="dang-thieu">
            Gia phả đã ghi được bao nhiêu
          </h2>
          <ul className={styles.progress}>
            {progress.map(([label, have, total]) => {
              const pct = total ? Math.round((have / total) * 100) : 0;
              return (
                <li key={label}>
                  <div className={styles.progressHead}>
                    <span>{label}</span>
                    <span className="num muted">
                      <b>{have}</b>/{total} người · {pct}%
                    </span>
                  </div>
                  <span className={styles.track} role="img" aria-label={`${label}: ${pct}%`}>
                    <span style={{ width: `${Math.max(pct, 1)}%` }} />
                  </span>
                </li>
              );
            })}
            <li>
              <div className={styles.progressHead}>
                <span>Từ đường, mộ phần, tộc sử</span>
                <span className="tag">Chưa có</span>
              </div>
            </li>
          </ul>
        </section>

        <aside className="card" aria-labelledby="cach-gui">
          <h2 className="card-title" id="cach-gui">
            Cách gửi thông tin
          </h2>
          <ol className={styles.steps}>
            {steps.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
          <p className="muted small">
            Mỗi người có trang thông tin riêng; bấm vào tên trong <Link href="/pha-ky">Phả ký</Link> để xem người đó đang
            thiếu gì.
          </p>
        </aside>
      </div>
    </div>
  );
}
