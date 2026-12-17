// The path finder on the home page: three answers, each pointing at a path. The path most answers point at wins;
// with no majority (one answer each), Launch, the middle path. Every combination is worked out at build time
// (outcomes) and shown by CSS alone, so it needs no JavaScript; nothing is stored or sent.
const PATHS = /** @type {const} */ (['strategy', 'launch', 'custom']);

/** @param {('strategy'|'launch'|'custom')[]} answers @returns {'strategy'|'launch'|'custom'} */
export function recommend(answers) {
  const votes = {};
  for (const a of answers) votes[a] = (votes[a] ?? 0) + 1;
  const top = Object.entries(votes).find(([, n]) => n >= 2);
  return /** @type {any} */ (top ? top[0] : 'launch');
}

/** Every combination of answers to `questions` (each offers the three paths) and the path it gives. */
export function outcomes(questions = 3) {
  /** @type {string[][]} */
  let combos = [[]];
  for (let i = 0; i < questions; i++) combos = combos.flatMap((c) => PATHS.map((p) => [...c, p]));
  return combos.map((answers) => ({ key: answers.join('.'), answers, path: recommend(/** @type {any} */ (answers)) }));
}
