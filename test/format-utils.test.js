import assert from 'node:assert/strict';
import { test } from 'node:test';

const { compactNumber } = await import('../src/utils/format-utils.ts');

test('compactNumber never prints 1000K for numbers that round up to a million', () => {
  assert.equal(compactNumber(999_999), '1M');
  assert.equal(compactNumber(999_400), '999.4K');
  assert.equal(compactNumber(999_600), '999.6K');
  assert.equal(compactNumber(1_250), '1.3K');
  assert.equal(compactNumber(999_999_999), '1B');
});
