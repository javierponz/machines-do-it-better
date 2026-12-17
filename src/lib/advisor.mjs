// The infra advisor (/donde-vive/, /en/where-it-lives/): four questions, each answer pointing at one or more places
// where an agent can live. Most points wins; ties go to the first place in PLACES, the simplest start (the guide,
// step 2: start with what you already have). Data that must not leave home or office rules out both clouds.
// Runs in the browser; nothing is stored or sent. Labels live in src/i18n.ts under the same ids.
export const PLACES = /** @type {const} */ (['pc', 'portal', 'vps', 'gpu']);
const CLOUD = ['portal', 'vps'];

/** @type {{ id: string, answers: Record<string, string[]> }[]} */
export const QUESTIONS = [
  { id: 'always', answers: { no: ['pc'], yes: ['portal', 'vps', 'gpu'] } },
  { id: 'upkeep', answers: { none: ['portal'], guided: ['pc', 'vps'], tinker: ['vps', 'gpu'] } },
  { id: 'data', answers: { open: ['pc', 'portal'], some: ['pc', 'vps'], local: ['gpu', 'pc'] } },
  { id: 'spend', answers: { nothing: ['pc'], little: ['vps'], fee: ['portal'], hardware: ['gpu'] } },
];

/** Where each place's facts come from: ids in the guide's `sources` (src/guide/), checked on the guide's date. */
export const SOURCES = { pc: ['hermes-platforms'], portal: ['nous-portal'], vps: ['hetzner', 'hermes-security'], gpu: ['ollama', 'hermes-providers'] };

/** The session that sets each place up with Javier (src/catalog.mjs products). */
export const PATH = { pc: 'launch', portal: 'launch', vps: 'launch', gpu: 'custom' };

/** The official Hermes Agent phone app: a dated third-party fact, cited, never an affiliation. */
export const MOBILE = {
  date: '2026-12-16',
  sources: [
    { label: 'Hermes Mobile (hermesagent.com)', url: 'https://hermesagent.com/mobile' },
    { label: 'Nous Research (X)', url: 'https://x.com/NousResearch/status/2133245112713109840' },
    { label: 'Thurrott.com', url: 'https://www.thurrott.com/a-i/345016/hermes-agent-1-0-comes-to-mobile' },
  ],
};

/** @param {Record<string, string>} answers question id → answer id @returns {typeof PLACES[number]} */
export function advise(answers) {
  const score = Object.fromEntries(PLACES.map((p) => [p, 0]));
  for (const q of QUESTIONS) for (const p of q.answers[answers[q.id]] ?? []) score[p]++;
  const allowed = answers.data === 'local' ? PLACES.filter((p) => !CLOUD.includes(p)) : PLACES;
  return allowed.reduce((best, p) => (score[p] > score[best] ? p : best), allowed[0]);
}
