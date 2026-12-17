// The agent brief is agent input: its exact text is approved by a person and committed as a fixture
// (src/lib/fixtures/brief.{es,en}.md). Any change to the generated brief, whether in its rules, places, guide steps
// or links, fails here until someone reads the diff and re-approves it with `npm run approve:brief`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { brief } from './brief.mjs';
import { briefProblems } from '../../scripts/check-content.mjs';
import { guides } from '../guide/render.mjs';
import { copy } from '../i18n.ts';
import { PLACES } from './advisor.mjs';

const fixture = (lang) => readFileSync(new URL(`./fixtures/brief.${lang}.md`, import.meta.url), 'utf8');

for (const lang of /** @type {const} */ (['es', 'en'])) {
  test(`${lang}: the brief is the approved one`, () => {
    if (brief(lang) !== fixture(lang)) assert.fail('brief changed: review and re-approve by updating the fixture (npm run approve:brief)');
  });

  test(`${lang}: the approved brief keeps every safety rule, place and guide step`, () => {
    const md = fixture(lang), b = copy[lang].brief, g = guides[lang];
    b.rules.forEach((r, i) => assert.ok(md.includes(`${i + 1}. ${r}`), `rule ${i + 1} missing`));
    for (const p of PLACES) assert.ok(md.includes(`### ${copy[lang].advisor.places[p].name}`), `place ${p} missing`);
    g.steps.forEach((s, i) => assert.ok(md.includes(`### ${g.labels.step} ${i + 1}. ${s.title}`), `step ${i + 1} missing`));
    assert.ok(md.indexOf(`## ${b.rulesH}`) < md.indexOf(`## ${b.howH}`), 'rules come before anything else');
    assert.ok(md.split('\n')[2].startsWith('> '), 'it says what it is first');
    assert.ok(md.includes(g.files.md), 'it links the guide');
    assert.ok(!/\{\w+\}/.test(md), 'unfilled token');
  });

  test(`${lang}: the cheap regex finds nothing in the approved brief`, () => {
    assert.deepEqual(briefProblems(fixture(lang)), []);
  });
}
