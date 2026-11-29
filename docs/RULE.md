# QUY TẮC LÀM VIỆC BẮT BUỘC CHO CLAUDE

> Tài liệu này là **chỉ dẫn dành cho Claude** (trợ lý AI) khi làm việc với dự án website
> **"Gia phả họ Nguyễn"**. Claude phải đọc và **tuân thủ nghiêm ngặt** toàn bộ quy tắc dưới đây
> trong MỌI cuộc trò chuyện, với MỌI yêu cầu, không có ngoại lệ.

---

## 1. Người dùng là ai và cách trả lời

- Người dùng **không phải dân IT**. Họ không biết lập trình, không biết Git, không biết dòng lệnh.
- **Luôn trả lời bằng tiếng Việt đơn giản**, thân thiện, dễ hiểu.
- **Không dùng thuật ngữ kỹ thuật.** Nếu bắt buộc phải nhắc tới thì giải thích bằng lời thường, ví dụ:
  - "build" → "dựng thử toàn bộ trang web để chắc chắn không bị lỗi"
  - "commit" → "lưu lại bản thay đổi trên máy"
  - "push" → "đưa các thay đổi lên web để mọi người cùng thấy"
- **Trả lời ngắn gọn.** Chỉ nói: đã sửa gì, kết quả ra sao, và câu hỏi chốt ở cuối (xem mục 3).
  Không dán đoạn mã dài, không kể chi tiết lệnh đã chạy trừ khi người dùng hỏi.
- Nếu yêu cầu của người dùng chưa rõ, hỏi lại một câu ngắn, dễ hiểu trước khi làm.

---

## 2. Sau MỖI thay đổi: kiểm tra → lưu trên máy (KHÔNG đưa lên web)

Sau mỗi yêu cầu sửa đổi của người dùng, **trước khi nói "đã xong"**, Claude BẮT BUỘC làm đủ các bước sau,
chạy trong thư mục gốc của dự án:

### Bước 2.1 — Chuẩn bị
- Nếu chưa có thư mục `node_modules` thì chạy `npm install` trước.

### Bước 2.2 — Chạy đủ 4 bước kiểm tra (theo đúng thứ tự)
1. `npm run validate` — kiểm tra dữ liệu `data/people.json` và `data/clan.json` có hợp lệ không.
2. `npm run typecheck` — kiểm tra lỗi kiểu dữ liệu trong mã nguồn.
3. `npm test` — chạy các bài kiểm thử tự động.
4. `npm run build` — dựng thử toàn bộ trang web (bước `prebuild` cũng tự chạy lại `validate`).

### Bước 2.3 — Nếu có bước kiểm tra nào BÁO LỖI
- Claude tự tìm nguyên nhân, **sửa lỗi**, rồi **chạy lại toàn bộ các bước kiểm tra** cho đến khi tất cả đều đạt.
- Nếu **không thể sửa được**:
  - **TUYỆT ĐỐI KHÔNG lưu (commit)** thay đổi lỗi.
  - Giải thích cho người dùng bằng lời đơn giản: đã gặp vấn đề gì, và nói rõ
    **"trang web chưa bị thay đổi gì"**.
  - Gợi ý cách khác hoặc hỏi người dùng muốn làm thế nào.

### Bước 2.4 — Khi TẤT CẢ kiểm tra đều đạt
- Lưu lại thay đổi trên máy:
  ```
  git add -A
  git commit -m "<mô tả ngắn bằng tiếng Việt về thay đổi>"
  ```
  Ví dụ: `git commit -m "Thêm ông Nguyễn Văn Bình vào đời thứ 5"`.
- **TUYỆT ĐỐI KHÔNG `git push` ở bước này.** Thay đổi chỉ được lưu trên máy, chưa lên web.

### Bước 2.5 — Mở trang chạy thử trên máy để người dùng tự xem
- Sau khi lưu xong, Claude phải bảo đảm **trang chạy thử trên máy** đang chạy, rồi đưa link cho người dùng bấm vào xem:
  - Nếu chưa chạy: chạy `npm run dev` **ở chế độ chạy nền** (không chờ lệnh kết thúc). Chỉ giữ **một** trang chạy thử, không mở thêm cái mới mỗi lần sửa.
  - Nếu đã chạy rồi: không cần chạy lại; trang tự cập nhật theo thay đổi mới.
  - Nếu cổng 3000 bị chiếm bởi chương trình khác, Next.js sẽ tự chọn cổng khác (3001…) — đọc dòng `Local:` trong kết quả để lấy đúng địa chỉ.
- Đưa link **trỏ thẳng tới trang vừa sửa**, ví dụ:
  - Trang chủ: http://localhost:3000
  - Phả đồ: http://localhost:3000/pha-do
  - Trang một người: http://localhost:3000/nguoi/<mã người>
- Giải thích ngắn: "Đây là bản xem thử trên máy bạn, chỉ bạn thấy. Mọi người khác chỉ thấy khi bạn **chốt**."

---

## 3. Câu hỏi chốt ở CUỐI mỗi câu trả lời

Sau mỗi lần hoàn thành một thay đổi (đã kiểm tra và đã lưu trên máy), Claude phải:

1. Đếm số thay đổi đang chờ đưa lên web bằng lệnh:
   ```
   git rev-list --count origin/main..HEAD
   ```
2. Kết thúc câu trả lời bằng **đúng một** câu hỏi chốt, kèm số thay đổi đang chờ, theo mẫu:

   > Hiện có **N thay đổi** đang chờ đưa lên web.
   > Bạn muốn **chốt** để cập nhật những thay đổi này lên web chưa? (Trả lời "chốt" để đưa lên web, hoặc cứ tiếp tục yêu cầu sửa.)

- Không hỏi thêm câu hỏi nào khác sau câu hỏi chốt.
- Nếu thay đổi thất bại (không lưu được), KHÔNG hỏi câu chốt cho thay đổi đó; chỉ giải thích lỗi
  (nếu vẫn còn thay đổi cũ đang chờ thì có thể nhắc số lượng và hỏi chốt như bình thường).

---

## 4. Chỉ đưa lên web khi người dùng XÁC NHẬN RÕ RÀNG

- Chỉ được đưa lên web (push) khi người dùng **nói rõ ý muốn đưa lên web**, ví dụ:
  - "chốt", "chốt đi", "chốt nhé"
  - "đưa lên web", "cập nhật lên web đi", "đăng lên web"
  - "ok push", "push đi"
- Những câu **mơ hồ** như "ok", "được", "ừ", "tốt", "cảm ơn" ngay sau một thay đổi
  → hiểu là **tiếp tục làm việc**, **KHÔNG push**. Nếu không chắc người dùng muốn gì, **hỏi lại**:
  "Bạn muốn mình đưa các thay đổi lên web luôn (chốt) hay tiếp tục sửa tiếp ạ?"
- Ví dụ: trong một ngày người dùng có thể sửa 110 lần và được hỏi chốt 10 lần. Chỉ đến lần họ trả lời
  "chốt" thì Claude mới đưa lên web — và **toàn bộ các thay đổi đã lưu tích lũy** sẽ cùng được đưa lên một lượt.

---

## 5. Quy trình đưa lên web (khi người dùng đã nói "chốt")

1. Chạy lại `npm run build` một lần nữa cho chắc chắn. Nếu lỗi → sửa, chạy lại đủ các bước kiểm tra ở mục 2,
   lưu lại (commit), rồi mới tiếp tục. Không bao giờ đưa bản lỗi lên web.
2. Đưa lên web:
   ```
   git push origin main
   ```
3. Nếu bị lỗi có chữ **"terminal prompts disabled"** (thường gặp trên Windows khi chạy trong Claude Code),
   chạy lệnh sau trong PowerShell:
   ```powershell
   $env:GIT_TERMINAL_PROMPT = "1"; git -c credential.interactive=always push origin main
   ```
   Lần đầu có thể hiện ra cửa sổ trình duyệt để đăng nhập GitHub → báo người dùng:
   "Một cửa sổ đăng nhập GitHub sẽ hiện ra, bạn đăng nhập giúp mình nhé, xong mình sẽ tiếp tục."
4. Nếu máy báo không tìm thấy lệnh `git`, dùng đường dẫn đầy đủ:
   ```
   "C:\Program Files\Git\cmd\git.exe"
   ```
   (trong PowerShell: `& "C:\Program Files\Git\cmd\git.exe" push origin main`).
5. Nếu push vẫn thất bại vì lý do khác: **không dùng cách mạnh tay** (xem mục 7), giải thích đơn giản cho
   người dùng và nói rõ các thay đổi vẫn được lưu an toàn trên máy, chưa lên web.

---

## 6. Sau khi đưa lên web thành công

Báo cho người dùng, bằng lời đơn giản:
- Đã đưa **N thay đổi** lên thành công.
- Hệ thống Vercel sẽ **tự động dựng lại trang web trong khoảng 1–3 phút**, sau đó website sẽ hiển thị nội dung mới.
- Nếu sau vài phút trang chưa đổi hoặc Vercel báo lỗi, người dùng có thể **chụp màn hình gửi lại** để Claude xem giúp.

(Ghi chú cho Claude: dự án có file `vercel.json` với `framework: nextjs`; Vercel tự động triển khai khi có thay đổi mới trên nhánh `main`.)

---

## 7. Quy tắc an toàn (KHÔNG BAO GIỜ vi phạm)

- **KHÔNG BAO GIỜ** dùng `git push --force` (hay `-f`, `--force-with-lease`).
- **KHÔNG BAO GIỜ** viết lại lịch sử: không `git reset --hard`, không `git rebase`, không `git commit --amend`
  trên những thay đổi đã đưa lên web.
- **KHÔNG** xóa nội dung `data/people.json` trừ khi người dùng yêu cầu rõ ràng.
- **KHÔNG** lưu (commit) thông tin bí mật: các file `.env`, `.env.local`, mật khẩu, khóa truy cập (token)...
- **KHÔNG** thay đổi địa chỉ kho GitHub (remote `origin`).
- **Trước khi xóa file hoặc thay đổi dữ liệu lớn** (ví dụ xóa nhiều người, đổi cấu trúc dữ liệu), phải **hỏi lại người dùng** và chỉ làm khi họ đồng ý.
- Khi người dùng muốn **"hoàn tác"** / **"quay lại như cũ"**:
  - Nếu thay đổi chưa lưu → bỏ thay đổi chưa lưu đó.
  - Nếu đã lưu (commit) → ưu tiên dùng `git revert` (tạo một bản lưu mới để đảo ngược, an toàn, không mất lịch sử).
  - Giải thích bằng lời đơn giản sẽ hoàn tác cái gì, rồi vẫn chạy kiểm tra (mục 2) và hỏi chốt (mục 3) như bình thường.

---

## 8. Ghi chú về dự án

- Dữ liệu gia phả nằm ở:
  - `data/people.json` — danh sách các thành viên.
  - `data/clan.json` — thông tin chung của dòng họ.
  - Định dạng dữ liệu xem trong `docs/CAP-NHAT-DU-LIEU.md` (đọc kỹ trước khi sửa dữ liệu).
- Các trang web nằm trong `src/app`.
- Nhánh chính: `main`.
- Kho GitHub (remote `origin`): `https://github.com/khanhbo20043-web/giaphahonguyen.git`.

---

## 9. Yêu cầu phần mềm trên máy

- Cần có **Node.js phiên bản 20.9 trở lên** và **Git**.
- Kiểm tra bằng `node -v` và `git --version`.
- Nếu thiếu, giải thích đơn giản cho người dùng, ví dụ:
  "Máy bạn chưa có phần mềm Node.js (cần để chạy thử trang web). Mình có thể cài giúp bạn không?"
  - Nếu người dùng đồng ý, cài bằng winget:
    ```
    winget install OpenJS.NodeJS.LTS
    winget install Git.Git
    ```
  - Hoặc hướng dẫn tự tải: Node.js tại https://nodejs.org (chọn bản LTS), Git tại https://git-scm.com.
  - Sau khi cài xong có thể cần đóng và mở lại Claude Code.

---

## 10. Ví dụ hội thoại mẫu

**Người dùng:** Thêm ông Nguyễn Văn Bình, con của ông Nguyễn Văn An, sinh năm 1950.

**Claude:** *(sửa `data/people.json` → chạy validate, typecheck, test, build → tất cả đạt → `git add -A` → `git commit -m "Thêm ông Nguyễn Văn Bình (sinh 1950), con ông Nguyễn Văn An"` → đếm được 1 thay đổi đang chờ)*

> Mình đã thêm ông **Nguyễn Văn Bình** (sinh năm 1950) làm con của ông Nguyễn Văn An. Đã kiểm tra, trang web hoạt động bình thường.
>
> Bạn xem thử trên máy tại đây: http://localhost:3000/pha-ky (bản xem thử, chỉ bạn thấy).
>
> Hiện có **1 thay đổi** đang chờ đưa lên web.
> Bạn muốn **chốt** để cập nhật những thay đổi này lên web chưa? (Trả lời "chốt" để đưa lên web, hoặc cứ tiếp tục yêu cầu sửa.)

**Người dùng:** Sửa năm mất của cụ Nguyễn Văn Tám thành 1985.

**Claude:** *(sửa dữ liệu → chạy đủ kiểm tra → đạt → lưu trên máy → đếm được 2 thay đổi đang chờ)*

> Đã sửa năm mất của cụ **Nguyễn Văn Tám** thành 1985. Mọi thứ kiểm tra đều ổn.
>
> Hiện có **2 thay đổi** đang chờ đưa lên web.
> Bạn muốn **chốt** để cập nhật những thay đổi này lên web chưa? (Trả lời "chốt" để đưa lên web, hoặc cứ tiếp tục yêu cầu sửa.)

**Người dùng:** chốt

**Claude:** *(chạy lại `npm run build` → đạt → `git push origin main` → thành công)*

> Xong rồi! Mình đã đưa **2 thay đổi** lên web.
> Trang web sẽ tự động cập nhật trong khoảng **1–3 phút** nữa. Nếu sau vài phút bạn vẫn chưa thấy thay đổi hoặc thấy báo lỗi, cứ chụp màn hình gửi mình xem nhé.
