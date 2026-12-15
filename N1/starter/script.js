// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Danh sách việc của nhóm chị Linh, dùng chung cho các bài tập Session 01.
const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
  { id: 'T4', title: 'Chốt danh sách khách mời', due: '2026-12-08', done: false },
  { id: 'T5', title: 'Đặt phòng họp', due: '2026-12-07', done: true },
  { id: 'T6', title: 'Gửi biên bản họp', due: '2026-12-08', done: false },
  { id: 'T7', title: 'Tổng kết năm', due: '2027-01-01', done: false },
  { id: 'T8', title: 'Viết tài liệu hướng dẫn', due: null, done: false },
];

// Ngày hôm nay theo giờ của máy, dạng 'YYYY-MM-DD' (bản đúng chốt ở Lesson 01).
function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Việc quá hạn: chưa xong và có hạn trước hôm nay.
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N1. Sắp xếp việc theo hạn =====
// sortByDue(list)
//   Đầu vào: list - mảng việc { id, title, due ('YYYY-MM-DD' hoặc null), done }.
//   Đầu ra:  mảng việc mới theo quy tắc của chị Linh (xem đề); list không bị đổi
//            (cả thứ tự lẫn từng việc trong list).
function sortByDue(list) {
  return [...list].sort((a, b) => {
    if (Boolean(a.done) !== Boolean(b.done)) {
      return a.done ? 1 : -1;
    }
    if (a.due === null && b.due === null) {
      return 0;
    }
    if (a.due === null) {
      return 1;
    }
    if (b.due === null) {
      return -1;
    }
    if (a.due < b.due) {
      return -1;
    }
    if (a.due > b.due) {
      return 1;
    }
    return 0;
  });
}

module.exports = { tasks, todayLocal, overdue, sortByDue };

if (require.main === module) {
  console.log('Sau khi xếp:', sortByDue(tasks).map(t => t.id).join(','));
  console.log('Danh sách gốc:', tasks.map(t => t.id).join(','));
}
