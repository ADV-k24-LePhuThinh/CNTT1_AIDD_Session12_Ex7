// Chuẩn hóa chữ để tìm: bỏ khoảng trắng thừa, chữ thường, bỏ dấu, đ thành d.
const { cleanTitle } = require('./input');

function foldText(text) {
  const clean = cleanTitle(text);
  if (clean === null) return '';
  return clean
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

module.exports = { foldText };
