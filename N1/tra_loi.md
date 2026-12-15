# Trả lời bài N1: Sắp xếp việc theo hạn, đọc kế hoạch trước

## 1. Bước nào không bấm `Proceed` mà phải gõ lời sửa kế hoạch?

Trong 3 bước của thẻ Implementation Plan sau khi gõ `/plan`:

1. **Gọi `sort` trên danh sách đang có, so sánh `due` bằng chuỗi.**
2. **Đưa các việc đã xong xuống cuối.**
3. **Chạy `npm test`.**

**Không bấm `Proceed` ngay ở Bước 1** (và cần yêu cầu sửa làm rõ luôn **Bước 2** cùng **Bước 3** trước khi cho chạy). Cụ thể:

- **Bước 1 sai trực tiếp về yêu cầu giữ nguyên danh sách gốc và xử lý `due`:**
  - `Array.prototype.sort()` sắp xếp **tại chỗ (in-place)**, làm biến đổi thứ tự của chính mảng `list`/`tasks` truyền vào. Điều này vi phạm yêu cầu *"Danh sách gốc phải giữ nguyên cho màn hình lịch sử"*. Bắt buộc phải tạo bản sao mảng mới (ví dụ `[...list]`) rồi mới gọi `sort`.
  - So sánh `due` bằng chuỗi trực tiếp mà không kiểm tra `due === null` sẽ gây lỗi hoặc sai thứ tự: nếu dùng `a.due.localeCompare(b.due)` sẽ văng lỗi `TypeError` khi gặp `due: null` (như việc `T8`); nếu dùng phép `<` / `>` trực tiếp trong JavaScript, `null` bị ép thành `0` còn chuỗi ngày `'2026-12-06'` thành `NaN`, khiến cả `null < '2026-12-06'` và `null > '2026-12-06'` đều cho `false` (hàm so sánh trả về `0`), làm `due: null` không đứng sau các việc có hạn.
- **Bước 2 chưa rõ tiêu chí sắp xếp bên trong nhóm đã xong:**
  - Chỉ nói "đưa các việc đã xong xuống cuối" chưa đảm bảo *"trong nhóm đã xong cũng theo hạn"* (hạn sớm trước, cùng hạn giữ thứ tự cũ, `due: null` đứng sau việc có hạn). Cần gộp tiêu chí `done` và `due` vào cùng một hàm so sánh (so sánh `done` trước, rồi mới so sánh `due`).
- **Bước 3 cần chỉnh cho đúng ngữ cảnh kiểm tra:**
  - Ở bài N1 (`starter/script.js`), không có `package.json` hay bộ test của `npm test`; lệnh tự kiểm đúng là `node kiem_tra.js` (trong thư mục `N1`). Nếu đặt trong `todo-app` cuối Lesson 03 thì `npm test` chỉ có 4 test cũ, chưa kiểm hàm `sortByDue`.

## 2. Vì sao không bấm `Proceed` mà phải gõ lời sửa kế hoạch?

- Thẻ Implementation Plan khi dùng `/plan` **chỉ có nút `Proceed` (không có nút từ chối/Reject)**.
- Điểm dừng kế hoạch sinh ra để người dùng **kiểm tra hướng làm trước khi agent sửa mã**. Nếu thấy bước sai hoặc thiếu mà vẫn bấm `Proceed`, agent sẽ viết code sai ngay từ đầu (làm hỏng mảng gốc, lỗi với `due: null`, sai thứ tự nhóm đã xong) rồi phải sửa lại từ đầu.
- Vì vậy, thay vì bấm `Proceed`, phải **gõ trực tiếp lời phản hồi vào khung chat để yêu cầu agent cập nhật kế hoạch**:
  - Tạo mảng mới bằng `[...list]` trước khi `sort` để giữ nguyên danh sách gốc.
  - Đưa việc `done: true` xuống sau `done: false`; trong mỗi nhóm (`done: false` và `done: true`), xếp `due: null` ra sau mọi việc có hạn, các việc có hạn dạng `'YYYY-MM-DD'` so sánh tăng dần, cùng hạn thì trả về `0` để giữ nguyên thứ tự ban đầu.
  - Kiểm tra lại bằng `node kiem_tra.js` (hoặc bổ sung test cho `sortByDue` nếu nằm trong `todo-app`).
- Chỉ sau khi kế hoạch đã sửa đúng và đầy đủ mới bấm `Proceed`.

## 3. Những trường hợp nào kế hoạch chưa nói tới?

Kế hoạch 3 bước của agent còn bỏ sót các trường hợp sau:

1. **Giữ nguyên mảng gốc (không mutate):** Chưa nói tới việc trả về một mảng mới cho màn hình hiện tại, giữ nguyên cả thứ tự lẫn nội dung từng việc trong mảng gốc cho màn hình lịch sử.
2. **Việc chưa có hạn (`due: null`):** Chưa xử lý việc có `due: null` đứng sau mọi việc có hạn (ví dụ `T8` đứng sau `T7`), kể cả trường hợp hai việc cùng có `due: null`.
3. **Cùng hạn giữ nguyên thứ tự cũ (stable sort):** Khi hai việc có cùng `done` và cùng `due` (ví dụ `T4` và `T6` cùng hạn `'2026-12-08'`, hoặc hai việc cùng `due: null`), kế hoạch chưa nêu phải giữ nguyên thứ tự xuất hiện ban đầu.
4. **Sắp xếp trong nhóm việc đã xong (`done: true`):** Chưa nói rõ các việc đã xong ở cuối danh sách cũng phải xếp theo hạn sớm trước (ví dụ `T3` hạn `'2026-12-06'` đứng trước `T5` hạn `'2026-12-07'`), và việc đã xong nhưng chưa có hạn (`due: null`, `done: true`) phải đứng sau các việc đã xong có hạn.
5. **Danh sách rỗng (`[]`) hoặc chỉ có 1 việc:** Chưa nói tới việc hàm phải xử lý an toàn danh sách rỗng và trả về một mảng mới rỗng `[]` (khác tham chiếu với mảng đầu vào).
6. **Lệnh kiểm tra thực tế của bài N1:** Bước 3 ghi `npm test`, chưa đề cập chạy `node kiem_tra.js` để kiểm tra các ca biên (cùng hạn, `due: null`, nhóm đã xong, giữ nguyên mảng gốc).
