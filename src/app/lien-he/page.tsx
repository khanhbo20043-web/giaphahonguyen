import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { clan, people, stats } from "@/lib/genealogy";
import styles from "./lien-he.module.css";

export const metadata: Metadata = { title: "Liên hệ" };

const PENDING = <span className="na">Đang cập nhật</span>;

export default function ContactPage() {
  const s = stats();
  const withBirth = people.filter((p) => p.birth?.solar).length;
  const named = s.total - s.withoutName;
  const email = clan.contact?.email?.trim();
  const inbox = clan.contact?.formEmail?.trim() || email;
  const phone = clan.contact?.phone?.trim();
  const address = clan.contact?.address?.trim();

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
    "Gửi về ban liên lạc họ tộc; thông tin sẽ được đọc, kiểm tra và cập nhật lên web.",
  ];

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Liên hệ & đóng góp"
        title="Cùng nhau gìn giữ cội nguồn"
        description="Mỗi cái tên, mỗi tấm ảnh, mỗi câu chuyện bạn gửi về đều giúp gia phả thêm trọn vẹn cho con cháu mai sau."
      />

      <div className="grid-main">
        <section className="card" aria-labelledby="ket-noi">
          <h2 className="card-title" id="ket-noi">
            Kết nối với ban liên lạc họ tộc
          </h2>
          <p>
            Bạn có thêm tư liệu, ảnh tư liệu cũ, hay phát hiện một thành viên/nhánh còn thiếu trong gia phả? Hãy để lại lời nhắn
            — chúng tôi sẽ liên hệ lại để cùng bổ sung.
          </p>
          <dl className={styles.contact}>
            <dt>Email</dt>
            <dd>{email ? <a href={`mailto:${email}`}>{email}</a> : PENDING}</dd>
            {phone && (
              <>
                <dt>Điện thoại</dt>
                <dd>
                  <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                </dd>
              </>
            )}
            <dt>Nhà thờ họ</dt>
            <dd>{address || PENDING}</dd>
          </dl>
        </section>

        <section className="card" aria-labelledby="loi-nhan">
          <h2 className="card-title" id="loi-nhan">
            Gửi lời nhắn
          </h2>
          {inbox ? (
            <ContactForm email={inbox} />
          ) : (
            <p className="muted">Ô gửi lời nhắn sẽ mở khi ban liên lạc cập nhật địa chỉ email.</p>
          )}
        </section>
      </div>

      <div className={`grid-main ${styles.more}`}>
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
