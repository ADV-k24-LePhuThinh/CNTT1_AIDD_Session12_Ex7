const test = require('node:test');
const assert = require('node:assert/strict');
const tasks = require('../data/tasks.json');
const { parseTaskFilter, filterTasks } = require('../src/utils/task-filter');

// Lọc trên data/tasks.json (chỉ đọc), so mảng số việc đếm tay từ spec.
const ids = s => filterTasks(tasks, parseTaskFilter(new URLSearchParams(s)).filter).map(t => t.id);

test('filterTasks: tìm theo một phần tên, không phân biệt hoa thường (tiêu chí 1, 2)', () => {
  assert.deepStrictEqual(ids('q=đăng nhập'), [1, 5]);
  assert.deepStrictEqual(ids('q=ĐĂNG Nhập'), [1, 5]);
});

test('filterTasks: tìm không phân biệt dấu, chữ đ gõ thành d (tiêu chí 3, 4)', () => {
  assert.deepStrictEqual(ids('q=dang nhap'), [1, 5]);
  assert.deepStrictEqual(ids('q=dat phong'), [4]);
});

test('filterTasks: bỏ khoảng trắng thừa trong ô tìm (tiêu chí 5)', () => {
  assert.deepStrictEqual(ids('q=  đăng   nhập '), [1, 5]);
});

test('filterTasks: ô tìm rỗng trả đủ sáu việc theo thứ tự gốc (tiêu chí 6)', () => {
  assert.deepStrictEqual(ids('q='), [1, 2, 3, 4, 5, 6]);
});

test('filterTasks: không có kết quả trả mảng rỗng (tiêu chí 7)', () => {
  assert.deepStrictEqual(ids('q=thanh toán'), []);
});

test('filterTasks: lọc theo người phụ trách (tiêu chí 8)', () => {
  assert.deepStrictEqual(ids('assignee_id=3'), [1, 5]);
});

test('filterTasks: kết hợp người phụ trách và done, kết hợp thêm ô tìm (tiêu chí 9, 10)', () => {
  assert.deepStrictEqual(ids('assignee_id=3&done=false'), [5]);
  assert.deepStrictEqual(ids('q=bao cao&assignee_id=2&done=false'), [3]);
});

test('filterTasks: khoảng hạn tính cả hai đầu, bỏ việc chưa có hạn (tiêu chí 11)', () => {
  assert.deepStrictEqual(ids('due_from=2026-12-10&due_to=2026-12-14'), [2, 3, 5]);
});

test('filterTasks: chỉ một đầu khoảng hạn, bỏ việc chưa có hạn (tiêu chí 12)', () => {
  assert.deepStrictEqual(ids('due_to=2026-12-31'), [1, 2, 3, 5, 6]);
  assert.deepStrictEqual(ids('due_from=2026-12-13'), [3, 5, 6]);
});

test('filterTasks: thành viên không có trong nhóm trả mảng rỗng (tiêu chí 13)', () => {
  assert.deepStrictEqual(ids('assignee_id=9'), []);
});
