// The home path finder and the infra advisor show their result with CSS alone: every full set of answers is in the
// page as a hidden result, and one :has() rule per set shows it when those radios are checked. No JavaScript,
// nothing stored or sent. scripts/check-content.mjs checks the built pages against src/lib/{finder,advisor}.mjs.
import { QUESTIONS, outcomes as placeOutcomes } from './advisor.mjs';
import { outcomes as pathOutcomes } from './finder.mjs';

export const advisorInput = (question, answer) => `a-${question}-${answer}`;
export const finderInput = (question, path) => `f-${question}-${path}`;

/** @param {string} form @param {string[]} names @param {{ key: string, ids: string[] }[]} list */
const css = (form, names, list) => [
  ...list.map(({ key, ids }) => `${form}${ids.map((id) => `:has(#${id}:checked)`).join('')} [data-combo="${key}"]{display:flex}`),
  `${form}${names.map((n) => `:has([name="${n}"]:checked)`).join('')} .quiz-pending{display:none}`,
].join('\n');

export const advisorCss = () => css('.advisor', QUESTIONS.map((q) => q.id),
  placeOutcomes().map((o) => ({ key: o.key, ids: QUESTIONS.map((q) => advisorInput(q.id, o.answers[q.id])) })));

export const finderCss = () => css('.finder', ['q0', 'q1', 'q2'],
  pathOutcomes().map((o) => ({ key: o.key, ids: o.answers.map((p, i) => finderInput(i, p)) })));
