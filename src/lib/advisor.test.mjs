import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { advise, outcomes, PATH, PLACES, QUESTIONS, SOURCES } from './advisor.mjs';
import { guides } from '../guide/render.mjs';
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
  for (const o of outcomes()) if (o.answers.data === 'local') assert.ok(['pc', 'gpu'].includes(o.place), o.key);
});

// The full answer → place table, approved by Javier (src/lib/fixtures/advisor-outcomes.json). A change to the
// questions or the scoring shows up here as the exact answers whose advice moved.
test('every combination of answers gives the approved place', () => {
  const approved = JSON.parse(readFileSync(new URL('./fixtures/advisor-outcomes.json', import.meta.url), 'utf8'));
  const now = Object.fromEntries(outcomes().map((o) => [o.key, o.place]));
  const moved = Object.keys({ ...approved, ...now }).filter((k) => approved[k] !== now[k]).map((k) => `${k}: ${approved[k]} → ${now[k]}`);
  assert.deepEqual(moved, [], 'advice changed: review and re-approve by updating the fixture');
});

test('every place is reachable and every answer points at known places', () => {
  assert.deepEqual([...new Set(outcomes().map((o) => o.place))].sort(), [...PLACES].sort());
  const seen = new Set(QUESTIONS.flatMap((q) => Object.values(q.answers).flat()));
  assert.deepEqual([...seen].sort(), [...PLACES].sort());
});

test('a local model on your own GPU is set up in Custom; every other place in Launch', () => {
  for (const p of PLACES) assert.equal(PATH[p], p === 'gpu' ? 'custom' : 'launch', p);
});

test('each place cites the guide sources for what its sheet says', () => {
  const ids = (lang) => new Set(guides[lang].sources.map((s) => s.id));
  for (const p of PLACES) for (const lang of ['es', 'en']) for (const id of SOURCES[p]) assert.ok(ids(lang).has(id), `${p}: ${id} (${lang})`);
  // What each sheet claims, and where it comes from: platforms, the plan price, the server price and its upkeep
  // rules, the local model and its minimum context.
  assert.deepEqual(SOURCES, { pc: ['hermes-platforms'], portal: ['nous-portal'], vps: ['hetzner', 'hermes-security'], gpu: ['ollama', 'hermes-providers'] });
});

test('both languages label every question, answer and place', () => {
  for (const lang of ['es', 'en']) {
    const a = copy[lang].advisor;
    for (const q of QUESTIONS) assert.deepEqual(Object.keys(a.questions[q.id].answers).sort(), Object.keys(q.answers).sort(), `${lang} ${q.id}`);
    assert.deepEqual(Object.keys(a.places).sort(), [...PLACES].sort());
  }
});
