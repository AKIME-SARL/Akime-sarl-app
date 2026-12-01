const test = require('node:test');
const assert = require('node:assert/strict');
const User = require('../api/models/User');

test('password users omit googleId so the sparse unique index does not index them', () => {
  const user = new User({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123'
  });

  assert.equal(user.googleId, undefined);
  assert.equal(Object.hasOwn(user.toObject(), 'googleId'), false);
});
