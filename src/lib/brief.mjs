// The brief a visitor's own AI assistant reads (/agente.md, /agent.md): what it is, its safety rules, how to help,
// where the agent can live (the advisor's places) and the guide's steps in short. Built from src/guide/ and
// src/i18n.ts at build time. Step commands are left out on purpose: the brief sends the person to the guide and the
// official docs to read them first. The approved output is committed in src/lib/fixtures/; the test and the content
// check fail when the built brief differs (re-approve with `npm run approve:brief` after reading the diff).
import { guides, fill, sourceOf, dateLabel as day } from '../guide/render.mjs';
import { copy } from '../i18n.ts';
import { SITE, NEWSLETTER_SUBSCRIBE } from '../site.ts';
import { pathFor } from '../routes.mjs';
import { PLACES, SOURCES, MOBILE } from './advisor.mjs';

/** The day this brief was last reviewed and approved by Javier: shown in its header. */
const UPDATED = '2026-12-17';

/** @param {'es'|'en'} lang */
export function brief(lang) {
  const g = guides[lang], c = copy[lang], b = c.brief, a = c.advisor, L = g.labels;
  const url = (path) => new URL(path, SITE).href;
  const t = (s, vars = {}) => fill(s, g).replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);
  const link = (id) => { const s = sourceOf(g, id); return `[${s.label}](${s.url})`; };
  const checked = day(lang, g.checked);
  const vars = { site: SITE, checked, updated: day(lang, UPDATED), guide: url(g.files.md), paths: url(pathFor(lang, 'home')),
    advisor: url(pathFor(lang, 'advisor')), wiki: url(pathFor(lang, 'wiki')), letter: NEWSLETTER_SUBSCRIBE,
    app: `${url(pathFor(lang, 'point'))}#app` };
  const out = [`# ${b.h1}`, '', `> ${t(b.what, vars)}`, '>', `> ${t(b.edition, vars)}`, ''];
  out.push(`## ${b.rulesH}`, '', ...b.rules.map((r, i) => `${i + 1}. ${r}`), '');
  out.push(`## ${b.howH}`, '', ...b.how.map((h, i) => `${i + 1}. ${t(h, vars)}`), '');
  out.push(`## ${b.placesH}`, '', t(b.placesIntro, vars), '');
  for (const p of PLACES) {
    const pl = a.places[p], k = a.keys;
    out.push(`### ${pl.name}`, '', `- **${k.suits}:** ${pl.suits}`, `- **${k.cost}:** ${pl.cost}`, `- **${k.privacy}:** ${pl.privacy}`,
      `- **${k.upkeep}:** ${pl.upkeep}`, `- **${k.catch}:** ${pl.catch}`, `- **${L.sourcesTitle}:** ${SOURCES[p].map(link).join(' · ')} (${checked})`, '');
  }
  out.push(`**${a.phoneK}.** ${c.mobile.fact} ${c.mobile.sources}: ${MOBILE.sources.map((s) => `[${s.label}](${s.url})`).join(' · ')} (${day(lang, MOBILE.date)}).`, '');
  out.push(`## ${b.stepsH}`, '', b.stepsIntro, '');
  g.steps.forEach((s, i) => {
    out.push(`### ${L.step} ${i + 1}. ${s.title}`, '', `**${L.why}.** ${t(s.why)}`, '', `**${L.exercise} (${s.exercise.minutes} ${L.minutes}).** ${t(s.exercise.text)}`, '');
    if (s.sources.length) out.push(`${L.sourcesTitle}: ${s.sources.map(link).join(' · ')}`, '');
  });
  out.push(`## ${b.moreH}`, '', `- ${t(b.wiki, vars)}`, `- ${t(b.app, vars)}`, `- ${t(b.letter, vars)}`, '');
  out.push(`## ${b.aboutH}`, '', ...g.hood.map((p) => t(p)).flatMap((p) => [p, '']));
  return out.join('\n');
}
