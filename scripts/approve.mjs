// Re-approves what a person must read before it ships: the agent briefs (/agente.md, /agent.md) and the advisor's
// full answer → place table. Read `git diff src/lib/fixtures/` after running it; commit only what you approve.
import { writeFileSync, mkdirSync } from 'node:fs';
import { brief } from '../src/lib/brief.mjs';
import { outcomes } from '../src/lib/advisor.mjs';

const dir = new URL('../src/lib/fixtures/', import.meta.url);
mkdirSync(dir, { recursive: true });
for (const lang of ['es', 'en']) writeFileSync(new URL(`brief.${lang}.md`, dir), brief(lang));
writeFileSync(new URL('advisor-outcomes.json', dir), `${JSON.stringify(Object.fromEntries(outcomes().map((o) => [o.key, o.place])), null, 2)}\n`);
console.log('fixtures written to src/lib/fixtures/: review the diff before committing');
