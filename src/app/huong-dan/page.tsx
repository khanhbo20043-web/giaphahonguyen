import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import styles from "@/components/Library.module.css";

export const metadata: Metadata = { title: "Hướng dẫn" };

const PAGES: { title: string; href: string; text: string }[] = [
  {
    title: "Trang chủ",
    href: "/",
    text: "Cửa ngõ của website: giới thiệu tổng quan về dòng họ và dẫn lối vào từng phần chính. Nếu chưa biết bắt đầu từ đâu, hãy khởi hành từ đây.",
  },
  {
    title: "Phả đồ",
    href: "/pha-do",
    text: "Trái tim của website: sơ đồ các thế hệ, xem dạng danh sách (sơ đồ dọc) hoặc sơ đồ ngang. Bạn có thể tìm kiếm theo tên, gập/mở từng nhánh, và bấm vào một cái tên để xem trang riêng của người đó.",
  },
  {
    title: "Phả ký",
    href: "/pha-ky",
    text: "Danh sách con cháu theo từng đời, dạng bảng: tên, vợ/chồng, ngày sinh, con của ai, nơi ở. Lọc theo nhánh và tìm tên rất nhanh.",
  },
  {
    title: "Trang thành viên",
    href: "/pha-ky",
    text: "Mỗi người trong họ có một trang riêng: thân thế, cha mẹ, anh chị em, hôn nhân – con cái và dòng trực hệ từ cụ tổ xuống. Mở từ phả đồ, phả ký hoặc ô tìm kiếm.",
  },
  {
    title: "Sự kiện – Ngày giỗ",
    href: "/ngay-gio",
    text: "Lịch âm – dương của dòng họ: ngày giỗ, kỵ, sự kiện họ tộc được tính theo âm lịch, giúp con cháu không quên những dịp quan trọng.",
  },
  {
    title: "Tri thức nhân sinh",
    href: "/tri-thuc-nhan-sinh",
    text: "Những bài viết, lời hay ý đẹp và kinh nghiệm sống được con cháu sưu tầm, chia sẻ cho nhau.",
  },
  {
    title: "Đóng góp tư liệu",
    href: "/bo-sung",
    text: "Nơi bạn gửi thêm tư liệu, ảnh cũ, hoặc báo một thành viên/nhánh còn thiếu — cùng nhau làm gia phả thêm trọn vẹn.",
  },
  {
    title: "Lời cảm ơn",
    href: "/loi-cam-on",
    text: "Đôi lời tri ân gửi tới Tổ Tiên, gia đình và những tấm lòng đã cùng vun đắp nên trang gia phả này.",
  },
];

const TECH: { title: string; text: string }[] = [
  {
    title: "Dữ liệu gọn một nơi",
    text: "Toàn bộ gia phả được ghi trong vài tệp dữ liệu riêng. Sửa một dòng là phả đồ, phả ký và trang thành viên tự cập nhật theo — không phải sửa từng trang.",
  },
  {
    title: "Trang dựng sẵn, tải nhanh",
    text: "Mọi trang được dựng sẵn từ trước, nên mở ra gần như tức thì, nhẹ cả khi mạng yếu, và không cần máy chủ chạy liên tục.",
  },
  {
    title: "Phả đồ tương tác",
    text: "Sơ đồ phả hệ được dựng riêng cho website, hỗ trợ tìm kiếm, gập/mở nhánh và xem trực hệ — thay vì chỉ là một bức ảnh tĩnh.",
  },
  {
    title: "Lịch âm – dương",
    text: "Một bộ chuyển đổi âm lịch được tích hợp để tính ngày giỗ theo âm lịch và hiển thị song song âm – dương cho dễ tra cứu.",
  },
  {
    title: "Ký hiệu dễ nhận",
    text: "Trên phả đồ, hình người áo thẳng màu xanh là nam, hình người váy xoè màu đỏ mận là nữ; ký hiệu ⚭ đứng trước tên vợ hoặc chồng.",
  },
  {
    title: "Sáng – tối",
    text: "Nút ở góc trên bên phải đổi giữa nền sáng và nền tối, cho dễ đọc cả ngày lẫn đêm.",
  },
  {
    title: "Phông chữ & bảng màu",
    text: "Chữ tiêu đề Merriweather kết hợp thân bài Be Vietnam Pro; tông màu đỏ mận – vàng kim – giấy ngà gợi không khí câu đối, nhà thờ tổ.",
  },
  {
    title: "Tối ưu điện thoại",
    text: "Mọi trang đều hiển thị gọn gàng, dễ đọc và dễ thao tác trên điện thoại lẫn máy tính.",
  },
];

export default function GuidePage() {
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Hướng dẫn sử dụng"
        title="Đôi điều để bạn dạo bước thong dong"
        description="Trang này giúp bạn hiểu mỗi phần của website dùng để làm gì, và đôi nét về cách nó được dựng nên — để ai trong họ cũng có thể tự tìm về cội nguồn."
      />

      <section className={styles.section} aria-labelledby="doi-loi">
        <span className={styles.eyebrow}>Đôi lời</span>
        <h2 className={styles.title} id="doi-loi">
          Một nơi để dừng lại và tìm về
        </h2>
        <p className={styles.lead}>
          Website được dựng như một “không gian ký ức số” — không chỉ để tra cứu thông tin, mà để con cháu cảm nhận cội nguồn
          và kết nối các thế hệ. Bạn không cần rành kỹ thuật: mọi trang đều được sắp đặt để đọc và di chuyển thật tự nhiên.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="ban-do">
        <span className={styles.eyebrow}>Bản đồ website</span>
        <h2 className={styles.title} id="ban-do">
          Mỗi trang một vai trò
        </h2>
        <p className={styles.lead}>
          Tám phần chính, hợp lại thành một mạch: từ cội nguồn, các đời con cháu, tới ký ức và sự kết nối hôm nay.
        </p>
        <div className={styles.grid}>
          {PAGES.map((p, i) => (
            <article key={p.title} className={styles.item}>
              <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
              <h3>
                <Link href={p.href}>{p.title}</Link>
              </h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="ky-thuat">
        <span className={styles.eyebrow}>Kỹ thuật & công cụ</span>
        <h2 className={styles.title} id="ky-thuat">
          Được dựng nên như thế nào
        </h2>
        <p className={styles.lead}>
          Ưu tiên sự nhẹ nhàng, bền vững và dễ gìn giữ lâu dài — để nhiều năm sau con cháu vẫn mở lại được.
        </p>
        <div className={styles.grid}>
          {TECH.map((t) => (
            <article key={t.title} className={styles.item}>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="bat-dau">
        <span className={styles.eyebrow}>Bắt đầu thôi</span>
        <h2 className={styles.title} id="bat-dau">
          Cùng bước vào dòng chảy của các thế hệ
        </h2>
        <p className={styles.lead}>
          Hãy mở phả đồ để tìm tên mình và người thân — hoặc gửi về những tư liệu, tấm ảnh bạn đang giữ.
        </p>
        <div className={styles.actions}>
          <Link className="btn btn-primary" href="/pha-do">
            Xem phả đồ
          </Link>
          <Link className="btn" href="/bo-sung">
            Đóng góp tư liệu
          </Link>
        </div>
      </section>
    </div>
  );
}
