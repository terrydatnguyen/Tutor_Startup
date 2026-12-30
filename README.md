# D&N Academy

Website song ngữ (tiếng Việt mặc định, tiếng Anh ở `/en`) với ba trang: trang chủ, hồ sơ gia sư, hỏi đáp (trang câu chuyện đang tạm ẩn, xem `lib/routes.ts`). Kèm biểu mẫu đăng ký tư vấn lưu vào database, và trang quản trị ở `/admin`.

Công nghệ: Next.js 16, React 19, TypeScript, libSQL (file SQLite khi chạy trên máy, Turso khi đưa lên mạng). Cần Node 22.18 trở lên.

## Chạy trên máy

```
npm install
npm run dev
```

Mở http://localhost:3000. Lần đầu trên máy mới, chép `.env.example` thành `.env.local` và điền `APP_SECRET`.

Tạo tài khoản quản trị, mỗi người một tài khoản:

```
npm run admin:create -- email@cua-ban.com "Họ và tên"
```

Lệnh sẽ hỏi mật khẩu (ít nhất 12 ký tự). Chạy lại với cùng email để đặt lại mật khẩu; mọi phiên đăng nhập cũ của tài khoản đó sẽ bị thoát.

## Sửa nội dung

| Muốn sửa | File |
|---|---|
| Chữ tiếng Việt / tiếng Anh | `content/vi.ts`, `content/en.ts` |
| Điểm số, học bổng, kết quả Cambridge | `content/facts.ts` |
| Ảnh chân dung | Chép ảnh vào `public/images`, rồi điền đường dẫn ở `portrait` của người đó trong `content/facts.ts` |
| Hiện số điện thoại và email | Đặt `CONTACT_DAT_PUBLIC=1` hoặc `CONTACT_NGUYEN_PUBLIC=1` trong `.env.local` (trên Vercel: Environment Variables, rồi deploy lại), khi người đó đã đồng ý |
| Màu sắc, bố cục | `app/site.css` |
| Tên ở đầu trang (chưa có logo) | `components/header.tsx`; biểu tượng trên tab: `app/icon.svg` |
| Sơ đồ khu vực nhận lớp | `components/map.tsx`; tên khu vực ở `lib/labels.ts` và `areas` trong `content/en.ts` |
| Tranh vẽ: thành phố, đồi chè, sân khấu, máy bay giấy | `components/scene.tsx` (màu theo giờ trong ngày nằm ở mục Hours của `app/site.css`) |

Thêm một mục mới ở `vi.ts` mà quên dịch trong `en.ts` thì `npm run build` sẽ báo lỗi.

## Thêm gia sư

Ví dụ thêm người có mã `an`. Người này hiện ở trang chủ và trang hồ sơ trong nhóm gia sư, tách với hai founder.

1. `content/facts.ts`: thêm `'an'` vào `PersonKey` và `tutorKeys`, rồi thêm điểm số, học bổng vào `facts`. Mục nào không có thì bỏ trống, trang tự ẩn mục đó.
2. `content/vi.ts` và `content/en.ts`: thêm `an` vào `people.list` theo mẫu của người trước. `teaches` quyết định tên người đó hiện ở môn nào trên trang chủ. `focus` và `highlights` (tối đa ba ý ngắn) hiện ở mặt sau của thẻ.
3. `lib/lead.ts` (`tutors`), `lib/labels.ts` (`tutorLabels`) và `form.options.tutor` trong `content/en.ts`: thêm `an` để phụ huynh chọn được trong biểu mẫu.
4. `app/site.css`: chọn màu cho `.who-an` và `.plane-an`, chép từ `.who-dat` và `.plane-dat`.
5. Ảnh chân dung: tỉ lệ 4:5, nền trong suốt, đặt ở `public/images/an.webp` rồi ghi đường dẫn vào `portrait` trong `content/facts.ts`. Chưa có ảnh thì để `null`.

`npm run typecheck` sẽ báo nếu còn thiếu ở bước 1 đến 3.

## Đưa lên mạng (Vercel + Turso)

1. Tạo database tại https://turso.tech, lấy URL (`libsql://...`) và auth token.
2. Import repository GitHub này vào https://vercel.com. Repository đang công khai, nên không ghi mật khẩu, token hay số điện thoại vào mã nguồn; những thứ đó nằm trong `.env.local` và Environment Variables.
3. Trong Vercel, mục Environment Variables, thêm:

   | Biến | Giá trị |
   |---|---|
   | `SITE_URL` | Địa chỉ thật, ví dụ `https://dnacademy.vn` |
   | `APP_SECRET` | Chuỗi ngẫu nhiên, khác với chuỗi trên máy. Lệnh tạo có trong `.env.example` |
   | `DATABASE_URL` | URL của Turso |
   | `DATABASE_AUTH_TOKEN` | Token của Turso |

4. Deploy. Bảng dữ liệu được tạo tự động ở lần dùng đầu tiên.
5. Tạo tài khoản quản trị cho database thật, chạy trên máy bằng PowerShell:

   ```
   $env:DATABASE_URL="libsql://..."; $env:DATABASE_AUTH_TOKEN="..."
   npm run admin:create -- email@cua-ban.com "Họ và tên"
   ```

   Xong thì đóng cửa sổ PowerShell đó, để `npm run dev` không dùng nhầm database thật.
6. Gửi thử một đăng ký trên trang thật và kiểm tra trong `/admin`.

Không dùng database dạng file trên Vercel vì dữ liệu sẽ mất; website sẽ báo lỗi thay vì chạy nếu thiếu `DATABASE_URL`. Nếu tự thuê máy chủ, chỉ đặt `TRUST_PROXY=1` khi reverse proxy của bạn tự ghi header `X-Forwarded-For`.

## Thông báo khi có đăng ký mới (tùy chọn)

Đăng ký luôn được lưu trước, nên thông báo lỗi không làm mất dữ liệu.

**Email:** tạo tài khoản https://resend.com, xác minh tên miền, rồi điền `RESEND_API_KEY`, `NOTIFY_EMAIL_FROM`, `NOTIFY_EMAIL_TO` (nhiều địa chỉ cách nhau bằng dấu phẩy). Email chỉ ghi lớp, chương trình, môn học và đường dẫn, không có tên hay số điện thoại.

**Google Sheets:** cách này chép tên và số điện thoại sang Google, nên chỉ chia sẻ bảng tính cho hai người. Trong bảng tính, mở Extensions > Apps Script, dán:

```js
const SECRET = 'thay-bang-mot-chuoi-ngau-nhien';

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return ContentService.createTextOutput('no');
  // Dấu ' giữ số 0 ở đầu và chặn nội dung bị hiểu thành công thức.
  const row = [d.createdAt, d.name, d.phone, d.grade, d.curriculum, d.subjects, d.tutor, d.link];
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(row.map((v) => "'" + v));
  return ContentService.createTextOutput('ok');
}
```

Deploy > New deployment > Web app, chạy dưới tên bạn, cho phép Anyone truy cập. Điền URL vào `SHEETS_WEBHOOK_URL` và chuỗi bí mật vào `SHEETS_WEBHOOK_SECRET`.

## Kiểm thử

```
npm run typecheck
npm test
npm run build
npm run test:api
```

`test:api` chạy trên database tạm, không đụng tới dữ liệu thật.

## Cấu trúc

- `app/(vi)`, `app/en`: hai ngôn ngữ, dùng chung `components/site.tsx`
- `app/api/consultations`: nhận đăng ký
- `app/admin`: trang quản trị; mỗi trang và mỗi thao tác đều tự kiểm tra đăng nhập
- `lib/lead.ts`: quy tắc kiểm tra dữ liệu, dùng chung cho trình duyệt và máy chủ
- `lib/schema.ts`: cấu trúc database. Tính năng sau này (hồ sơ học sinh, lịch học, điểm danh) thêm bảng mới ở cuối danh sách, không sửa mục cũ

## Tranh minh họa

Tranh trên web được vẽ bằng SVG ngay trong mã nguồn, không dùng ảnh của bên khác.
