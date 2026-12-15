// Bài N1 - tự kiểm.  Chạy trong thư mục N1:  node kiem_tra.js
// Kiểm tệp khác:  node kiem_tra.js duong/dan/script.js
'use strict';
const path = require('path');
let K;
try { K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js')); } catch (e) {
  console.log('Không thấy cong_cu/kiem.js. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const tep = K.tepBaiLam(__dirname, path.join('starter', 'script.js'));
const nguon = K.docTep(tep);
const k = K.taoBaiKiem('N1', 'Sắp xếp việc theo hạn - kiểm ' + path.relative(process.cwd(), tep));
K.kiemMaNen(k, nguon);
const { mod, loi } = K.napModule(tep);
if (!k.muc('Tệp chạy được và xuất hàm sortByDue', mod && typeof mod.sortByDue === 'function',
  loi ? K.tenLoi(loi) : 'module.exports chưa có sortByDue.')) { k.ketLuan(); return; }

const goc = require(path.join(__dirname, '..', 'cong_cu', 'du_lieu.js')).tasks;
const lay = (...ma) => ma.map(m => K.sao(goc.find(t => t.id === m) || { id: m, title: 'Việc thêm ' + m, due: null, done: false }));
const ca = [
  ['Cả danh sách T1-T8', lay('T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'), 'T1,T2,T4,T6,T7,T8,T3,T5'],
  ['Cùng hạn giữ thứ tự cũ: [T6, T4, T2]', lay('T6', 'T4', 'T2'), 'T2,T6,T4'],
  ['Việc chưa có hạn xếp sau việc có hạn: [T8, T1, T9 chưa có hạn]', lay('T8', 'T1', 'T9'), 'T1,T8,T9'],
  ['Nhóm đã xong cũng theo hạn: [T5, T3, T1]', lay('T5', 'T3', 'T1'), 'T1,T3,T5'],
  ['Việc đã xong chưa có hạn: [T9 đã xong, T5, T2]',
    [{ id: 'T9', title: 'Việc thêm T9', due: null, done: true }, ...lay('T5', 'T2')], 'T2,T5,T9'],
  ['Danh sách rỗng', [], ''],
];
for (const [ten, ds, mong] of ca) {
  const truoc = JSON.stringify(ds);
  const r = K.goi(mod.sortByDue, ds);
  const that = r.loi ? 'lỗi ' + K.tenLoi(r.loi) : K.ids(r.kq);
  k.muc(`${ten}: mong đợi ${mong || '(rỗng)'}`, !r.loi && that === mong, 'Thực tế: ' + that);
  if (ten.startsWith('Cả danh sách')) {
    k.muc('Danh sách gốc giữ nguyên thứ tự và từng việc', JSON.stringify(ds) === truoc, 'Sau khi gọi, gốc là ' + K.ids(ds));
    k.muc('Trả về mảng mới, không phải chính danh sách gốc', Array.isArray(r.kq) && r.kq !== ds, 'Hàm trả lại đúng mảng đã nhận.');
    k.muc('Mỗi việc trong kết quả giữ nguyên nội dung', Array.isArray(r.kq) && r.kq.length === ds.length &&
      r.kq.every(t => JSON.stringify(t) === JSON.stringify(goc.find(x => x.id === t.id))), 'Có việc bị đổi nội dung hoặc bị thêm, bớt.');
  }
}
k.ketLuan();
