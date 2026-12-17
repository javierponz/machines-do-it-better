import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recommend, outcomes } from './finder.mjs';
import { copy } from '../i18n.ts';

test('majority wins; no majority falls back to Launch', () => {
  assert.equal(recommend(['strategy', 'strategy', 'custom']), 'strategy');
  assert.equal(recommend(['custom', 'launch', 'custom']), 'custom');
  assert.equal(recommend(['strategy', 'launch', 'custom']), 'launch');
});

test('every one of the 27 combinations follows the rule, whichever path has the majority', () => {
  const list = outcomes();
  assert.equal(list.length, 27);
  for (const o of list) {
    const top = ['strategy', 'launch', 'custom'].find((p) => o.answers.filter((a) => a === p).length >= 2);
    assert.equal(o.path, top ?? 'launch', o.key);
  }
});

test('every question offers each path once, in both languages', () => {
  for (const lang of ['es', 'en']) for (const q of copy[lang].home.questions)
    assert.deepEqual(q.options.map(([, p]) => p).sort(), ['custom', 'launch', 'strategy']);
});
