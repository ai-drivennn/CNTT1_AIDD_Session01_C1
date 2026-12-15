## N1. Sắp xếp việc theo hạn, đọc kế hoạch trước

- Mức AI: AI-0 (tự đọc kế hoạch, tự viết hàm; không nhờ AI)
- Mức: Nâng cao (bắt buộc khi được giao)
- Kiến thức: điểm dừng kế hoạch khi gõ `/plan`, danh sách mới và danh sách gốc (Lesson 03)

**Bối cảnh.** Chị Linh muốn danh sách hiện theo hạn: hạn sớm trước; cùng hạn giữ thứ tự cũ; việc chưa có hạn (`due: null`) đứng sau mọi việc có hạn; việc đã xong xuống cuối, trong nhóm đã xong cũng theo hạn. Danh sách gốc phải giữ nguyên cho màn hình lịch sử. Sau khi gõ `/plan`, agent đưa thẻ kế hoạch (Implementation Plan) với các bước:

1. Gọi `sort` trên danh sách đang có, so sánh `due` bằng chuỗi.
2. Đưa các việc đã xong xuống cuối.
3. Chạy `npm test`.

**Yêu cầu.** Trong `tra_loi.md`: bước nào bạn không bấm `Proceed` mà phải gõ lời sửa kế hoạch (thẻ chỉ có nút `Proceed`, không có nút từ chối), vì sao, và trường hợp nào kế hoạch chưa nói tới. Rồi tự viết hàm `sortByDue(list)` trong `starter/script.js`.

**Đầu vào.** `starter/script.js` (mã nền có danh sách T1-T8, khung hàm).

**Đầu ra.** `script.js`, `tra_loi.md`. Ví dụ:

| Lời gọi | Mong đợi |
|---|---|
| `sortByDue(tasks)` | T1, T2, T4, T6, T7, T8, T3, T5; `tasks` vẫn T1 đến T8 |

**Tự kiểm.** Trong thư mục `N1`, chạy `node kiem_tra.js`.
