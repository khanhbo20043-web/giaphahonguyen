# Gia phả họ Nguyễn: Khánh Thành, Yên Thành, Nghệ An

Trang gia phả điện tử của dòng họ Nguyễn (Phái 2, Chi 1). Gồm phả đồ tương tác, phả ký từng đời, trang riêng cho từng người, ngày giỗ tự đổi âm → dương lịch.

**Công nghệ:** Next.js 16 · React 19 · TypeScript · CSS thuần · dữ liệu JSON · triển khai trên Vercel.

## Cấu trúc thư mục

```
├── data/
│   ├── people.json          ← dữ liệu từng người (sửa ở đây)
│   └── clan.json            ← tên dòng họ, lời tựa, cài đặt riêng tư
├── docs/
│   ├── CAP-NHAT-DU-LIEU.md  ← hướng dẫn sửa dữ liệu (đọc file này trước)
│   └── DANH-GIA.md          ← đánh giá bản cũ, những gì đã nâng cấp, lộ trình
├── scripts/
│   └── validate-data.mjs    ← tự kiểm tra dữ liệu trước mỗi lần build
├── src/
│   ├── app/                 ← các trang (App Router)
│   │   ├── page.tsx              Trang chủ           /
│   │   ├── pha-do/page.tsx       Phả đồ              /pha-do
│   │   ├── pha-ky/page.tsx       Phả ký              /pha-ky
│   │   ├── ngay-gio/page.tsx     Ngày giỗ            /ngay-gio
│   │   ├── bo-sung/page.tsx      Bổ sung thông tin   /bo-sung
│   │   ├── nguoi/[id]/page.tsx   Trang từng người    /nguoi/p61
│   │   ├── layout.tsx            Khung chung (đầu trang, menu, chân trang)
│   │   └── globals.css           Toàn bộ giao diện
│   ├── components/          ← FamilyTree, Ledger, GioList, Banner, SiteNav...
│   └── lib/
│       ├── genealogy.ts     ← đọc dữ liệu, dựng cây, tính đời, tìm kiếm
│       ├── lunar.ts         ← lịch âm (thuật toán Hồ Ngọc Đức)
│       ├── text.ts          ← bỏ dấu, định dạng ngày
│       └── types.ts         ← kiểu dữ liệu
└── tests/lunar.test.ts      ← kiểm thử lịch âm
```

## Đưa lên GitHub + Vercel (lần đầu)

Repo GitHub `giaphahonguyen` đã nối với Vercel, nên chỉ cần thay nội dung repo:

1. **Xóa file cũ:** trên GitHub mở `index.html`, bấm `⋯` → **Delete file** → *Commit changes*.
2. **Tải bản mới lên:** bấm **Add file → Upload files**. Giải nén file zip, **mở thư mục `gia-pha-next`**, chọn **tất cả bên trong** (các thư mục `data`, `docs`, `scripts`, `src`, `tests` và các file `package.json`, `tsconfig.json`, `next.config.ts`, `.gitignore`, `README.md`...) rồi kéo thả vào trang GitHub. Bấm *Commit changes*.
   - Đừng kéo nguyên thư mục `gia-pha-next`; file `package.json` phải nằm ngay ở ngoài cùng của repo.
   - File `.gitignore` bị ẩn trên một số máy: nếu không thấy thì bỏ qua, không bắt buộc.
3. **Đổi kiểu dự án trên Vercel:** vào project → **Settings → Build and Deployment** → **Framework Preset** chọn **Next.js** → *Save*. (Lần trước dự án được tạo bằng cách kéo thả một file HTML nên đang để kiểu "Other".)
4. Vào tab **Deployments**, bấm `⋯` ở bản mới nhất → **Redeploy**. Khoảng 1–2 phút sau có dấu ✓ *Ready* là xong.

Từ đó về sau, mỗi lần sửa file trên GitHub (xem `docs/CAP-NHAT-DU-LIEU.md`), Vercel tự build và cập nhật trang.

## Chạy thử trên máy (không bắt buộc)

Cần Node.js 20.9 trở lên.

```bash
npm install
npm run dev        # mở http://localhost:3000
npm run validate   # kiểm tra dữ liệu
npm test           # kiểm thử lịch âm (Node 22.6+)
npm run build      # build như trên Vercel
```

## Nếu build lỗi

- **Lỗi bắt đầu bằng `✗ Dữ liệu có ... lỗi`:** dữ liệu sai; đọc thông báo tiếng Việt và sửa theo `docs/CAP-NHAT-DU-LIEU.md`.
- **Lỗi khác (TypeScript, Next.js):** chép toàn bộ đoạn log lỗi trong tab Deployments trên Vercel và gửi cho người hỗ trợ kỹ thuật.

Khi build lỗi, Vercel **giữ nguyên bản đang chạy**, người xem không bị ảnh hưởng.

## Quyền riêng tư

Mặc định trang **chặn Google và các công cụ tìm kiếm** (chỉ ai có link mới vào được) và hiện đủ ngày sinh. Đổi trong mục `privacy` của `data/clan.json`. Số điện thoại trong danh sách gốc **không** được đưa vào dữ liệu.

## Nguồn dữ liệu

- Sơ đồ gia phả (bản vẽ AutoCAD `SƠ ĐỒ GIA PHẢ.dwg`): cấu trúc cây, tên gọi các đời.
- Danh sách con cháu Phái 2, Chi 1 (Excel): họ tên đầy đủ, ngày sinh, nơi ở.
- Các chỉnh sửa theo xác nhận của gia đình được ghi trong mục `notes` của từng người.
