# Hướng dẫn cập nhật dữ liệu gia phả

Toàn bộ dữ liệu nằm trong 2 file:

| File | Chứa gì |
|------|---------|
| `data/people.json` | Từng người trong gia phả |
| `data/clan.json` | Tên dòng họ, quê quán, lời tựa, cài đặt riêng tư |

Bạn **không cần cài gì**: sửa ngay trên GitHub bằng trình duyệt, bấm *Commit changes*, khoảng 1 phút sau trang web tự cập nhật.

## Cách sửa trên GitHub

1. Vào repo, mở thư mục `data`, bấm vào `people.json`.
2. Bấm biểu tượng **cây bút ✏️** (Edit this file) ở góc phải.
3. Bấm **Ctrl + F** để tìm tên người cần sửa.
4. Sửa xong, bấm **Commit changes…**, ghi một dòng mô tả (ví dụ "Thêm ngày giỗ cụ Hướng") rồi bấm **Commit changes**.
5. Vào tab **Deployments** trên Vercel: dòng mới có dấu ✓ xanh (*Ready*) là xong. Nếu có dấu ✗ đỏ, bấm vào để xem lỗi (xem cuối trang này). **Trang cũ vẫn chạy bình thường** cho tới khi bạn sửa xong lỗi.

## Cấu trúc một người

```json
{
  "id": "p61",
  "name": "Nguyễn Văn Lâm",
  "callName": "Lâm",
  "gender": "male",
  "parentId": "p51",
  "chart": "chi-truong",
  "birth": { "solar": "10/02/1975", "lunar": "01/01/1975" },
  "death": { "year": 1985, "lunarDate": "12-3", "burial": "Nghĩa trang xóm Mỹ Khánh" },
  "status": "Liệt sĩ",
  "alias": "tên khác: Viện",
  "residence": "TP Đồng Xoài, Bình Phước",
  "hometown": "Xóm Mỹ Khánh, Khánh Thành",
  "spouses": [
    { "name": "Nguyễn Thị Thanh Vân", "birth": { "solar": "08/12/1979" }, "hometown": "Xóm Mỹ Khánh, Khánh Thành" }
  ],
  "notes": ["Ghi chú, tiểu sử..."],
  "source": "so-do"
}
```

| Mục | Bắt buộc | Ý nghĩa |
|-----|:-------:|---------|
| `id` | ✓ | Mã riêng, **không được trùng**, chỉ dùng chữ thường, số, dấu `-`. Đây cũng là đường link: `/nguoi/p61`. **Đừng đổi mã của người đã có**, vì link cũ sẽ hỏng. |
| `name` | | Họ tên đầy đủ |
| `callName` | | Tên gọi ghi trong sơ đồ (thường chỉ một chữ) |
| `gender` | ✓ | `"male"` (nam) hoặc `"female"` (nữ) |
| `parentId` | | Mã của cha (hoặc mẹ). Chỉ cụ tổ của mỗi sơ đồ là không có. |
| `chart` | ✓ | `"chi-truong"` hoặc `"cac-doi-tren"`, phải giống cha/mẹ (riêng cụ Hướng thuộc chi trưởng nhưng là con ông Phai ở các đời trên) |
| `birth.solar` | | Ngày sinh dương lịch `"dd/mm/yyyy"`, hoặc chỉ năm `"yyyy"` |
| `birth.lunar` | | Ngày sinh âm lịch `"dd/mm/yyyy"` |
| `death.year` | | Năm mất |
| `death.solar` | | Ngày mất dương lịch `"dd/mm/yyyy"` (nhớ ghi cả `death.year`) |
| `death.lunar` | | Ngày mất âm lịch `"dd/mm/yyyy"` |
| `death.lunarDate` | | **Ngày giỗ âm lịch** dạng `"ngày-tháng"`, ví dụ giỗ 12 tháng Ba là `"12-3"`. Có mục này thì người đó tự hiện trong trang Ngày giỗ. |
| `death.burial` | | Nơi an táng |
| `status` | | Ghi chú tình trạng: `"Mất sớm"`, `"Liệt sĩ"`... |
| `spouses` | | Danh sách vợ/chồng, mỗi người có `name` và có thể có `birth`, `residence`, `hometown` |
| `notes` | | Tiểu sử, ghi chú (mỗi ý một dòng trong ngoặc kép) |
| `source` | ✓ | `"so-do"` (có trong sơ đồ) hoặc `"danh-sach"` (bổ sung từ danh sách) |

Thứ tự anh chị em trên phả đồ = thứ tự xuất hiện trong file.

## Các việc hay gặp

### Thêm ngày giỗ cho một cụ
Tìm cụ đó, thêm dòng `death` (nhớ dấu phẩy ở dòng phía trên):
```json
  "chart": "chi-truong",
  "death": { "lunarDate": "12-3" },
  "source": "so-do"
```

### Thêm một cháu mới sinh
Thêm một khối mới vào **ngay sau anh chị em của cháu**, nhớ dấu phẩy giữa hai khối `}` và `{`:
```json
  {
    "id": "p1001",
    "name": "Nguyễn Văn An",
    "gender": "male",
    "parentId": "p61",
    "chart": "chi-truong",
    "birth": { "solar": "05/01/2027" },
    "source": "danh-sach"
  },
```
Mã mới nên bắt đầu từ `p1001`, `p1002`... để không trùng mã cũ.

### Ảnh đầu trang chủ (`data/clan.json`)
```json
  "heroImage": "/anh/nha-tho-ho.jpg",
  "heroImagePosition": "50% 50%",
  "heroImageBrightness": 100,
```
- `heroImage`: đường dẫn ảnh. Ảnh để trong thư mục `public/anh/`; ghi `/anh/ten-anh.jpg` (bỏ chữ `public`).
- `heroImagePosition`: ảnh luôn hiện trọn vẹn, không bị cắt (phần trống hai bên được lấp bằng chính ảnh đó làm mờ). Ô này chỉ đổi chỗ đặt ảnh trong khung trên máy tính: `"50% 50%"` là chính giữa (nên giữ nguyên). Trên điện thoại ảnh luôn nằm sát đáy, chữ ở phía trên.
- `heroImageBrightness`: độ sáng ảnh, `100` = giữ nguyên, `80` = tối hơn, `120` = sáng hơn.

### Thông tin trang Liên hệ (`data/clan.json`)
Điền vào mục `contact`; ô nào để trống `""` thì trang ghi "Đang cập nhật".
- `formEmail`: email **nhận** tin nhắn từ ô "Gửi lời nhắn" (không hiện ra trên trang). Tin nhắn được chuyển qua dịch vụ miễn phí FormSubmit; lần đầu đổi email này, thư đầu tiên sẽ là thư "Activate Form" — mở thư và bấm nút xác nhận một lần.
- `email`, `phone`, `address`: thông tin hiện ra trên trang Liên hệ.
```json
  "contact": {
    "formEmail": "khanhbo2004@gmail.com",
    "email": "ten@gmail.com",
    "phone": "0912 345 678",
    "address": "Nhà thờ họ Nguyễn, xóm Mỹ Khánh"
  },
```

### Đổi cài đặt riêng tư (`data/clan.json`)
```json
"privacy": {
  "birthDateForLiving": "year",
  "allowSearchEngines": true
}
```
- `"birthDateForLiving": "year"`: chỉ hiện **năm sinh** của những người chưa có thông tin mất. `"full"` thì hiện đủ ngày.
- `"allowSearchEngines": true`: cho phép Google, Bing, Brave… tìm thấy trang (kèm sơ đồ trang `/sitemap.xml`). `false` thì chặn hết.

## Khi Vercel báo lỗi dữ liệu

Trước mỗi lần build, trang tự kiểm tra dữ liệu. Thông báo lỗi bằng tiếng Việt, ví dụ:

| Thông báo | Cách sửa |
|-----------|----------|
| `id "p9" bị trùng` | Đổi mã của người mới thành mã khác chưa dùng |
| `parentId "p999" không tồn tại` | Gõ sai mã cha/mẹ; tìm lại đúng mã |
| `ngày "31/02/2000" không có thật` | Sửa lại ngày |
| `ngày "5/1/2027" sai định dạng` | Viết đủ 2 chữ số: `"05/01/2027"` |
| `Không đọc được data/people.json: Unexpected token` | Thiếu hoặc thừa dấu phẩy, ngoặc kép, ngoặc nhọn ở gần chỗ vừa sửa |

Mẹo: dán nội dung file vào trang **jsonlint.com** để tìm đúng dòng bị thiếu dấu phẩy.
