'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { quoteShipping } = require('./app');

test('charges standard shipping below the threshold', () => {
  assert.deepEqual(quoteShipping(4999), { subtotalCents: 4999, shippingCents: 599 });
});

test('ships free at the threshold', () => {
  assert.deepEqual(quoteShipping(5000), { subtotalCents: 5000, shippingCents: 0 });
});

test('keeps free shipping for subtotals above the threshold', () => {
  assert.deepEqual(quoteShipping(12500), { subtotalCents: 12500, shippingCents: 0 });
});

test('rejects negative or fractional subtotals', () => {
  for (const subtotal of [-1, 2.5]) {
    assert.throws(() => quoteShipping(subtotal), RangeError);
  }
});
