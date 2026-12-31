const test = require('node:test');
const assert = require('node:assert/strict');
const { foldText } = require('../src/utils/text');

test('foldText: bỏ khoảng trắng thừa và đưa về chữ thường (tiêu chí 2, 5)', () => {
  assert.equal(foldText('  ĐĂNG   Nhập '), 'dang nhap');
  assert.equal(foldText('  đăng   nhập '), 'dang nhap');
});

test('foldText: bỏ dấu tiếng Việt (tiêu chí 3)', () => {
  assert.equal(foldText('đăng nhập'), 'dang nhap');
  assert.equal(foldText('Gửi báo cáo tuần'), 'gui bao cao tuan');
});

test('foldText: chữ đ gõ thành d (tiêu chí 4)', () => {
  assert.equal(foldText('Đặt phòng họp'), 'dat phong hop');
  assert.equal(foldText('Đặt phòng họp tầng 3'), 'dat phong hop tang 3');
});

test('foldText: ô tìm rỗng hoặc chỉ khoảng trắng ra chuỗi rỗng (tiêu chí 6)', () => {
  assert.equal(foldText(''), '');
  assert.equal(foldText('   '), '');
});

test('foldText: không phải chuỗi ra chuỗi rỗng', () => {
  assert.equal(foldText(undefined), '');
  assert.equal(foldText(null), '');
  assert.equal(foldText(42), '');
});
