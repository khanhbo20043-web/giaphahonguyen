# Đánh giá bản cũ và những gì đã nâng cấp

> Bản cũ: một file `index.html` (~100 KB) gồm cả giao diện, CSS, JavaScript và 557 người dữ liệu.
> Bản mới (v2): dự án Next.js 16 + React 19 + TypeScript, dữ liệu tách riêng trong thư mục `data/`.

## 1. Nhận xét bản cũ

### Điểm tốt (giữ lại ở bản mới)
- Giao diện đúng tinh thần gia phả truyền thống (cuộn thư đỏ, viền vàng, hoa văn mây), chạy tốt trên điện thoại.
- Thuật toán đổi âm ↔ dương lịch (Hồ Ngọc Đức) chính xác, đã kiểm tra với Tết 2024–2026 và tháng nhuận 2025.
- Tìm kiếm không phân biệt dấu, phả đồ thu gọn được từng nhánh.
- Dữ liệu được chèn vào HTML có thoát ký tự (escape), không bị lỗi bảo mật XSS.

### Vấn đề

| # | Vấn đề | Mức độ | Hệ quả |
|---|--------|--------|--------|
| 1 | **Dữ liệu viết cứng trong HTML.** Muốn sửa một ngày sinh phải mở file 100 KB, tìm đúng chỗ trong một dòng JSON rất dài. | Cao | Gần như chỉ người viết code sửa được; dễ làm hỏng cả trang vì một dấu phẩy. |
| 2 | **Không kiểm tra dữ liệu.** Gõ sai mã cha, trùng mã, ngày 31/02... vẫn đưa lên được. | Cao | Lỗi chỉ lộ ra khi người xem bấm vào; có thể làm mất cả nhánh trên phả đồ. |
| 3 | **Điều hướng bằng dấu `#`** (`#nguoi-p61`). Mọi trang thực chất là một trang. | Trung bình | Không có link riêng chuẩn cho từng người; Zalo/Facebook không hiện xem trước đúng tên người; công cụ tìm kiếm không đọc được. |
| 4 | **Toàn bộ giao diện dựng bằng chuỗi `innerHTML`.** | Trung bình | Code khó đọc, khó tách nhỏ, khó thêm tính năng; mỗi lần đổi bộ lọc là vẽ lại cả bảng. |
| 5 | **Phả đồ vẽ sẵn cả 557 ô**, chỉ ẩn bằng CSS. | Thấp | Hiện vẫn ổn, nhưng sẽ chậm dần khi dữ liệu lên vài nghìn người. |
| 6 | **Logic dữ liệu nằm ngoài dự án** (các script Python ghép Excel + sơ đồ chỉ có trên máy làm việc). | Trung bình | Người khác tiếp quản không biết dữ liệu được tạo thế nào. |
| 7 | **Quyền riêng tư.** Hiện đủ ngày sinh và nơi ở của trẻ nhỏ; không chặn Google lập chỉ mục. | Trung bình | Ai tìm tên trên Google cũng có thể ra trang. |
| 8 | **Khả năng truy cập (a11y).** Thiếu link "bỏ qua tới nội dung", chuyển trang không đổi tiêu đề tab, nút thu gọn chưa nói rõ chức năng cho trình đọc màn hình. | Thấp | Người dùng bàn phím, người khiếm thị khó dùng. |
| 9 | **Không có kiểm thử.** | Thấp | Sửa một chỗ có thể làm hỏng chỗ khác mà không ai biết. |

## 2. Bản mới đã làm gì

| Vấn đề | Cách giải quyết trong v2 |
|--------|--------------------------|
| 1 | Dữ liệu tách ra `data/people.json` (từng người) và `data/clan.json` (thông tin dòng họ, cài đặt). Sửa được ngay trên GitHub bằng trình duyệt. Hướng dẫn chi tiết ở `docs/CAP-NHAT-DU-LIEU.md`. |
| 2 | `scripts/validate-data.mjs` tự chạy **trước mỗi lần build**: kiểm tra mã trùng, mã cha không tồn tại, vòng lặp tổ tiên, ngày sai định dạng hoặc không có thật, ngày giỗ sai, mỗi sơ đồ đúng một cụ tổ. Có lỗi thì Vercel **không** đưa bản lỗi lên, trang cũ vẫn chạy bình thường. |
| 3 | Mỗi người có **đường link thật**: `/nguoi/p61`. Năm trang chính có địa chỉ riêng (`/pha-do`, `/pha-ky`...). 557 trang người được **tạo sẵn lúc build** (SSG): tải gần như tức thì, mỗi trang có tiêu đề riêng khi chia sẻ. |
| 4 | Viết lại bằng **React + TypeScript**, chia thành component: `FamilyTree`, `Ledger`, `GioList`, `Banner`, `SiteNav`... Kiểu dữ liệu chặt chẽ trong `src/lib/types.ts`. |
| 5 | Phả đồ chỉ vẽ những nhánh đang mở. Trình duyệt chỉ nhận phần dữ liệu cần cho phả đồ (đã rút gọn). |
| 6 | Toàn bộ logic xử lý nằm trong `src/lib/genealogy.ts`, có chú thích tiếng Việt. |
| 7 | Cài đặt `privacy` trong `data/clan.json`: chọn hiện đủ ngày sinh hay chỉ năm sinh; **mặc định chặn công cụ tìm kiếm** (robots + thẻ `noindex`). |
| 8 | Có link "bỏ qua tới nội dung", `aria-current` cho menu, `aria-expanded` và nhãn rõ ràng cho nút thu gọn, tiêu đề tab đổi theo từng trang, có kiểu in ấn riêng. |
| 9 | Kiểm thử đơn vị cho lịch âm (`tests/lunar.test.ts`, chạy `npm test`). |

Sửa thêm một lỗi tiềm ẩn: nếu tính "ngày hôm nay" ở máy chủ, trang tạo sẵn lúc build sẽ hiện mãi ngày build. Bản mới tính ngày hôm nay, ngày âm lịch và kỳ giỗ gần nhất **trên trình duyệt người xem**.

## 3. Đã kiểm tra những gì
- `tsc` (TypeScript chế độ strict) cho toàn bộ thư viện xử lý dữ liệu.
- Render thử bằng React toàn bộ 5 trang chính và **cả 557 trang từng người**; mã không tồn tại trả về trang 404.
- Chạy thử phả đồ và phả ký trên trình duyệt thật: mở/thu gọn nhánh, tìm "Nam Khánh" rồi nhảy tới đúng ô, đổi sơ đồ, lọc phả ký.
- Script kiểm tra dữ liệu bắt đúng các lỗi cố tình gài vào (trùng mã, mã cha sai, ngày 31/02).
- 5/5 bài kiểm thử lịch âm đạt.

Chưa chạy được `next build` thật vì máy làm việc không có mạng để cài thư viện. Vercel sẽ build ở lần đầu bạn đưa lên. Nếu có lỗi, xem mục "Nếu build lỗi" trong `README.md`.

## 4. Lộ trình gợi ý cho các bản sau

**Ngắn hạn**
- Ảnh chân dung: thêm `photo` vào dữ liệu, ảnh để trong `public/anh/`.
- Nút "In phả đồ" ra khổ A3/A2 để treo ở từ đường.
- Trang "Hôm nay": giỗ trong tuần, sinh nhật trong tháng.

**Trung hạn**
- Cho con cháu **gửi thông tin qua một form**, ban liên lạc duyệt rồi mới hiện (Google Form → Google Sheets → tự đồng bộ vào `data/people.json` qua GitHub Actions).
- Trang quản trị có đăng nhập (ví dụ Decap CMS hoặc Supabase) để sửa dữ liệu mà không cần đụng JSON.
- Đặt mật khẩu cho trang (Vercel Password Protection) nếu chỉ muốn người trong họ xem.

**Dài hạn**
- Nối hai phần sơ đồ (các đời trên ↔ chi trưởng) khi xác định được cụ Hướng thuộc dòng nào.
- Xuất/nhập theo chuẩn GEDCOM để dùng chung với các phần mềm gia phả khác.
- Nhắc giỗ qua Zalo hoặc email.
