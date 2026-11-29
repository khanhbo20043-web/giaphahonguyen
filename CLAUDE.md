# Hướng dẫn cho Claude — Website "Gia phả họ Nguyễn"

**Trước khi làm BẤT KỲ việc gì**, Claude phải đọc và **tuân thủ nghiêm ngặt** quy trình làm việc trong `docs/RULE.md`.
Người dùng không phải dân IT: luôn trả lời bằng tiếng Việt đơn giản, ngắn gọn, không dùng thuật ngữ kỹ thuật.

@docs/RULE.md

## Tóm tắt quy tắc quan trọng nhất

1. Sau MỖI thay đổi: chạy đủ kiểm tra (`npm run validate`, `npm run typecheck`, `npm test`, `npm run build`); tất cả đạt thì `git add -A` + `git commit` trên máy — lỗi thì sửa, không sửa được thì KHÔNG commit và giải thích.
2. Lưu xong thì bảo đảm `npm run dev` đang chạy nền (chỉ một cái) và đưa link http://localhost:3000/... của trang vừa sửa cho người dùng xem thử.
3. KHÔNG BAO GIỜ tự `git push`; cuối mỗi câu trả lời báo số thay đổi đang chờ và hỏi: "Bạn muốn **chốt** để cập nhật những thay đổi này lên web chưa?"
4. Chỉ push (`git push origin main`) khi người dùng nói rõ "chốt" / "đưa lên web"; câu mơ hồ như "ok", "được" thì tiếp tục, không push. Không bao giờ force push.
