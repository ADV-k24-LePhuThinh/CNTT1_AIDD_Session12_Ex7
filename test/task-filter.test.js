const test = require('node:test');
const assert = require('node:assert/strict');
const { parseTaskFilter } = require('../src/utils/task-filter');

const parse = s => parseTaskFilter(new URLSearchParams(s));

test('parseTaskFilter: không có tham số thì lọc rỗng, q là chuỗi rỗng (tiêu chí 6, 19)', () => {
  assert.deepStrictEqual(parse(''), { filter: { q: '', done: null, assigneeId: null, dueFrom: null, dueTo: null } });
});

test('parseTaskFilter: đọc đủ năm tham số (tiêu chí 1, 8, 9, 11)', () => {
  assert.deepStrictEqual(parse('q=bao cao&done=false&assignee_id=3&due_from=2026-12-10&due_to=2026-12-14'), {
    filter: { q: 'bao cao', done: false, assigneeId: 3, dueFrom: '2026-12-10', dueTo: '2026-12-14' },
  });
});

test('parseTaskFilter: q rỗng hợp lệ, done=false đọc đúng (tiêu chí 6, 9)', () => {
  assert.deepStrictEqual(parse('q=&done=false'), { filter: { q: '', done: false, assigneeId: null, dueFrom: null, dueTo: null } });
});

test('parseTaskFilter: assignee_id sai dạng hoặc rỗng là lỗi (tiêu chí 14, 17)', () => {
  for (const s of ['assignee_id=abc', 'assignee_id=', 'assignee_id=0']) {
    const r = parse(s);
    assert.ok(r.error, `${s} phải có trường error`);
    assert.equal(r.filter, undefined);
  }
});

test('parseTaskFilter: ngày không có thật là lỗi (tiêu chí 15)', () => {
  for (const s of ['due_from=2026-02-30', 'due_to=2026-13-01', 'due_from=10/12/2026']) {
    const r = parse(s);
    assert.ok(r.error, `${s} phải có trường error`);
    assert.equal(r.filter, undefined);
  }
});

test('parseTaskFilter: khoảng hạn ngược là lỗi, bằng nhau thì hợp lệ (tiêu chí 11, 16)', () => {
  const bad = parse('due_from=2026-12-14&due_to=2026-12-10');
  assert.ok(bad.error);
  assert.equal(bad.filter, undefined);
  assert.deepStrictEqual(parse('due_from=2026-12-10&due_to=2026-12-10').filter.dueFrom, '2026-12-10');
});

test('parseTaskFilter: tham số lạ là lỗi, kể cả khi đi cùng tham số đúng (tiêu chí 18)', () => {
  for (const s of ['assignee=3', 'q=x&assignee=3', 'done=true&foo=1']) {
    const r = parse(s);
    assert.ok(r.error, `${s} phải có trường error`);
    assert.equal(r.filter, undefined);
  }
});

test('parseTaskFilter: done sai giá trị là lỗi (tiêu chí 19)', () => {
  for (const s of ['done=maybe', 'done=']) {
    const r = parse(s);
    assert.ok(r.error, `${s} phải có trường error`);
    assert.equal(r.filter, undefined);
  }
});
