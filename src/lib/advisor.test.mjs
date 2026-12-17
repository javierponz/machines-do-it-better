import { test } from 'node:test';
import assert from 'node:assert/strict';
import { advise, PLACES, QUESTIONS } from './advisor.mjs';
import { copy } from '../i18n.ts';

test('each place wins when every answer points at it', () => {
  assert.equal(advise({ always: 'no', upkeep: 'guided', data: 'open', spend: 'nothing' }), 'pc');
  assert.equal(advise({ always: 'yes', upkeep: 'none', data: 'open', spend: 'fee' }), 'portal');
  assert.equal(advise({ always: 'yes', upkeep: 'guided', data: 'some', spend: 'little' }), 'vps');
  assert.equal(advise({ always: 'yes', upkeep: 'tinker', data: 'local', spend: 'hardware' }), 'gpu');
});

test('a tie goes to the simplest start, your own computer', () => {
  assert.equal(advise({}), 'pc');
  assert.equal(advise({ always: 'yes', upkeep: 'guided', data: 'open', spend: 'nothing' }), 'pc');
});

test('data that must stay home never lands in a cloud, whatever else is answered', () => {
  for (const always of ['no', 'yes']) for (const upkeep of ['none', 'guided', 'tinker']) for (const spend of ['nothing', 'little', 'fee', 'hardware'])
    assert.ok(['pc', 'gpu'].includes(advise({ always, upkeep, data: 'local', spend })));
});

test('every answer points at known places and every place is reachable', () => {
  const seen = new Set(QUESTIONS.flatMap((q) => Object.values(q.answers).flat()));
  assert.deepEqual([...seen].sort(), [...PLACES].sort());
});

test('both languages label every question, answer and place', () => {
  for (const lang of ['es', 'en']) {
    const a = copy[lang].advisor;
    for (const q of QUESTIONS) assert.deepEqual(Object.keys(a.questions[q.id].answers).sort(), Object.keys(q.answers).sort(), `${lang} ${q.id}`);
    assert.deepEqual(Object.keys(a.places).sort(), [...PLACES].sort());
  }
});
