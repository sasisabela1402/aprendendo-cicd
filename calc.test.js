import { test } from 'node:test';
import assert from 'node:assert';
import { somar, subtrair } from './calc.js';

test('somar 2 + 3 dá 5', () => {
  assert.strictEqual(somar(2, 3), 5);
});

test('subtrair 10 - 4 dá 6', () => {
  assert.strictEqual(subtrair(10, 4), 6);
});
