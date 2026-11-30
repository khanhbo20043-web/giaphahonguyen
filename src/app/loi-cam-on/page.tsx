import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import styles from "@/components/Library.module.css";

export const metadata: Metadata = { title: "Lời cảm ơn" };

export default function ThanksPage() {
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Tri ân"
        title="Trân Trọng Biết Ơn"
        description="Đôi lời tri ân gửi tới Tổ Tiên, gia đình và những tấm lòng đã cùng vun đắp nên trang gia phả này."
      />

      <section className={styles.section}>
        <div className={styles.letter}>
          <div className={styles.verse}>
            <p>Tôi chẳng là gì nếu không có Vũ Trụ nâng đỡ từng bước chân.</p>
            <p>Tôi chẳng làm được gì nếu không có Tổ Tiên dẫn đường chỉ lối.</p>
          </div>
          <p>Tôi cảm ơn những nhân duyên đã kết nối và dẫn đường để hoàn thiện từng bước một của trang Gia Phả này.</p>
          <p>Con cảm ơn Ba đã đóng góp và góp ý từng câu chữ cho nội dung trang Gia Phả này.</p>
          <p>
            Xin cảm ơn các thành viên trong Dòng Tộc đã dành nhiều thời gian để tham gia, đóng góp xây dựng nội dung trang Gia
            Phả dòng họ mình được hoàn chỉnh.
          </p>
          <p>
            Ý nguyện từ ông Nội tôi lúc sinh thời, Ông mong muốn với sự trợ giúp của công nghệ để kết nối các thành viên trong
            dòng tộc vì một lý do nào đó mà xa Quê Hương có thể nhận ra họ hàng, Tổ Tiên.
          </p>
          <p>Từ năm 2018, mãi đến nay năm 2024 mới có thể thực hiện được.</p>
          <p>
            Trong quá trình phát triển trang Gia Phả này, không tránh khỏi những thiếu sót, rất mong các bậc tiền bối, các thân
            hữu gần xa lượng thứ và góp ý thêm để trang được hoàn thiện.
          </p>
          <div className={styles.sign}>
            <p>Trân trọng biết ơn</p>
            <p>Cháu đời thứ 6</p>
            <p>
              <b>Nguyễn Đình Tuân</b>
            </p>
          </div>
        </div>
        <div className={styles.actions}>
          <Link className="btn btn-primary" href="/pha-do">
            Trở về phả đồ
          </Link>
        </div>
      </section>
    </div>
  );
}
