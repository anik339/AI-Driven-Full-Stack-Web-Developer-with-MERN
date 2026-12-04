const test = require('node:test');
const assert = require('node:assert/strict');
const { validateTask, parseListQuery } = require('../src/utils/validation');

test('create task: trims title and accepts valid fields', () => {
  assert.deepEqual(validateTask({ title: '  Learn Express  ', status: 'todo', dueDate: '2027-02-28' }),
    { title: 'Learn Express', status: 'todo', dueDate: '2027-02-28' });
});
test('create task: title required', () => assert.throws(() => validateTask({}), /title is required/));
test('create task: too short title rejected', () => assert.throws(() => validateTask({ title: 'A' }), /3–120/));
test('create task: reject invalid status', () => assert.throws(() => validateTask({ title: 'Valid', status: 'waiting' }), /status must/));
test('create task: reject impossible date', () => assert.throws(() => validateTask({ title: 'Valid', dueDate: '2027-02-30' }), /real YYYY/));
test('create task: reject unknown properties', () => assert.throws(() => validateTask({ title: 'Valid', admin: true }), /Unknown field/));
test('patch task: partial update allowed', () => assert.deepEqual(validateTask({ status: 'done' }, { partial: true }), { status: 'done' }));
test('patch task: empty patch rejected', () => assert.throws(() => validateTask({}, { partial: true }), /At least one/));
test('list query: defaults are safe', () => assert.deepEqual(parseListQuery({}),
  { status: undefined, priority: undefined, search: '', sortBy: 'createdAt', order: 'desc', page: 1, limit: 10 }));
test('list query: reject invalid pagination', () => assert.throws(() => parseListQuery({ limit: '999' }), /between 1 and 100/));
test('list query: reject unsafe search and sort', () => {
  assert.throws(() => parseListQuery({ sortBy: 'password' }), /Invalid sortBy/);
  assert.throws(() => parseListQuery({ search: 'x'.repeat(101) }), /100 characters/);
});
