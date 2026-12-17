// The agent brief is agent input: it must pass the content check's brief rules, say what it is first, and point
// only at the guide that exists. The built files are checked again after the build.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { brief } from './brief.mjs';
import { briefProblems } from '../../scripts/check-content.mjs';
import { guides } from '../guide/render.mjs';
import { copy } from '../i18n.ts';

for (const lang of ['es', 'en']) {
  test(`${lang}: the brief is safe agent input`, () => {
    assert.deepEqual(briefProblems(brief(lang)), []);
  });

  test(`${lang}: it opens with what it is and its rules, and links the guide`, () => {
    const md = brief(lang);
    const b = copy[lang].brief;
    assert.ok(md.indexOf(`## ${b.rulesH}`) < md.indexOf(`## ${b.howH}`));
    assert.ok(md.split('\n')[2].startsWith('> '));
    assert.ok(md.includes(guides[lang].files.md));
    assert.ok(!/\{\w+\}/.test(md), 'unfilled token');
  });
}
