// Tests for the pure helpers in mac/share.js (the poster itself needs a
// browser canvas and is checked by rendering it, not here).
//
// Run:  node --test tests/test_mac_share.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const Share = require('../mac/share.js');

test('fill replaces named tokens and leaves unknown ones alone', () => {
  assert.equal(Share.fill('{name} 的 {n} 个 App', { name: 'James', n: 55 }), 'James 的 55 个 App');
  assert.equal(Share.fill('{a} {missing}', { a: 1 }), '1 {missing}');
});

test('fill never treats a value as a replacement pattern', () => {
  assert.equal(Share.fill('hi {name}', { name: '$& $1' }), 'hi $& $1');
});

test('fill ignores inherited properties', () => {
  assert.equal(Share.fill('{toString}', {}), '{toString}');
});

test('xUrl builds an encoded x.com intent', () => {
  const u = new URL(Share.xUrl('微信 & Ghostty #1', 'https://jamesai.dev/mac/u/?h=a&lang=en', 'JamesAI'));
  assert.equal(u.origin + u.pathname, 'https://x.com/intent/post');
  assert.equal(u.searchParams.get('text'), '微信 & Ghostty #1');
  assert.equal(u.searchParams.get('url'), 'https://jamesai.dev/mac/u/?h=a&lang=en');
  assert.equal(u.searchParams.get('via'), 'JamesAI');
});

test('xUrl omits via when not given', () => {
  assert.ok(!new URL(Share.xUrl('t', 'https://x.test')).searchParams.has('via'));
});

test('topNames joins per language and caps the count', () => {
  assert.equal(Share.topNames(['A', 'B', 'C', 'D'], 3, 'en'), 'A, B, C');
  assert.equal(Share.topNames(['微信', 'Ghostty'], 3, 'zh-Hans'), '微信、Ghostty');
  assert.equal(Share.topNames([], 3, 'en'), '');
});
