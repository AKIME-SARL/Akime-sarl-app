const test = require('node:test');
const assert = require('node:assert/strict');
const sanitizeMongoInput = require('../api/utils/mongoSanitize');

test('MongoDB sanitizer supports getter-only query objects', () => {
  const query = { '$where': '1 === 1', safe: 'value' };
  const req = {};
  Object.defineProperty(req, 'query', {
    enumerable: true,
    configurable: true,
    get: () => query
  });

  let nextCalled = false;
  sanitizeMongoInput(req, {}, () => { nextCalled = true; });

  assert.equal(nextCalled, true);
  assert.equal('$where' in query, false);
  assert.equal(query.safe, 'value');
});
