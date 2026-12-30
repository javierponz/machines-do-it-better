import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LANGS, copy, pathFor } from './i18n.ts';
import { LANGS as ROUTE_LANGS, pageOf } from './routes.mjs';

// src/i18n.ts exports LANGS, pathFor and copy (plus types). It is data and a one-line wrapper: no
// interpolation, pluralisation, locale detection, fallback chain or global state. The risk is drift between
// the two languages, so these tests pin the contract that "never add a string to one language only".

const PAGES = ['home', 'about', 'manifesto', 'products', 'guide', 'newsletter', 'legal', 'advisor', 'point', 'wiki'];

// Walk both trees together; report every path where shape, type or array length differs.
function diff(a, b, path = 'copy', out = []) {
  const ta = Array.isArray(a) ? 'array' : a === null ? 'null' : typeof a;
  const tb = Array.isArray(b) ? 'array' : b === null ? 'null' : typeof b;
  if (ta !== tb) return out.push(`${path}: ${ta} vs ${tb}`), out;
  if (ta === 'array') {
    if (a.length !== b.length) out.push(`${path}: length ${a.length} vs ${b.length}`);
    for (let i = 0; i < Math.min(a.length, b.length); i++) diff(a[i], b[i], `${path}[${i}]`, out);
  } else if (ta === 'object') {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (!(k in a)) out.push(`${path}.${k}: missing in es`);
      else if (!(k in b)) out.push(`${path}.${k}: missing in en`);
      else diff(a[k], b[k], `${path}.${k}`, out);
    }
  }
  return out;
}

function strings(v, path = 'copy', out = []) {
  if (typeof v === 'string') out.push([path, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${path}[${i}]`, out));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) strings(x, `${path}.${k}`, out);
  return out;
}

test('LANGS lists es then en and matches the routes module', () => {
  assert.deepEqual([...LANGS], ['es', 'en']);
  assert.deepEqual([...LANGS], [...ROUTE_LANGS]);
});

test('copy has exactly one entry per language', () => {
  assert.deepEqual(Object.keys(copy).sort(), [...LANGS].sort());
});

test('pathFor gives the Spanish default at / and English under /en/', () => {
  assert.equal(pathFor('es', 'home'), '/');
  assert.equal(pathFor('en', 'home'), '/en/');
  assert.equal(pathFor('es', 'products'), '/productos/');
  assert.equal(pathFor('en', 'products'), '/en/products/');
  assert.equal(pathFor('es', 'advisor'), '/donde-vive/');
  assert.equal(pathFor('en', 'advisor'), '/en/where-it-lives/');
});

test('pathFor resolves every page in every language, with a trailing slash, and round-trips through pageOf', () => {
  for (const lang of LANGS) for (const page of PAGES) {
    const path = pathFor(lang, page);
    assert.ok(path.startsWith(lang === 'es' ? '/' : '/en/'), path);
    assert.ok(path.endsWith('/'), path);
    assert.deepEqual(pageOf(path), { lang, page });
  }
});

test('pathFor gives distinct paths per (language, page)', () => {
  const all = LANGS.flatMap((l) => PAGES.map((p) => pathFor(l, p)));
  assert.equal(new Set(all).size, all.length);
});

test('pathFor with an unknown page or language does not return a valid page', () => {
  // The TypeScript types forbid these; at runtime the wrapper just concatenates, so pin what happens.
  assert.equal(pageOf(pathFor('es', 'nope')), null);
  assert.throws(() => pathFor('fr', 'home'), TypeError); // SLUGS.fr is undefined
});

test('es and en have the same keys, types and array lengths', () => {
  assert.deepEqual(diff(copy.es, copy.en), []);
});

test('each language declares its own html lang, og locale and og image', () => {
  assert.deepEqual([copy.es.htmlLang, copy.en.htmlLang], ['es', 'en']);
  assert.equal(copy.es.ogLocale, 'es_ES');
  assert.match(copy.en.ogLocale, /^en_[A-Z]{2}$/);
  assert.notEqual(copy.es.og, copy.en.og);
  for (const lang of LANGS) assert.match(copy[lang].og, /^\/og-.+\.png$/);
});

test('no copy string is empty, whitespace-only or a leftover placeholder', () => {
  for (const lang of LANGS) for (const [path, s] of strings(copy[lang])) {
    // letter.langNote is '' in Spanish on purpose: NewsletterPage.astro renders it only when truthy.
    if (path !== 'copy.letter.langNote') assert.notEqual(s.trim(), '', `${lang} ${path} is empty`);
    assert.doesNotMatch(s, /\b(TODO|FIXME|TBD)\b|[Ll]orem ipsum|undefined|\[object Object\]|\{\{|\$\{/, `${lang} ${path}: ${s}`);
  }
});

test('copy values are plain data: no functions, so nothing interpolates or pluralises at runtime', () => {
  const walk = (v, path) => {
    assert.notEqual(typeof v, 'function', path);
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
  };
  walk(copy, 'copy');
});

test('nav items and more-links point at real pages, with a label, and are not duplicated', () => {
  for (const lang of LANGS) {
    const { items, more } = copy[lang].nav;
    const pages = [...items, ...more].map(([p]) => p);
    for (const [page, label] of [...items, ...more]) {
      assert.ok(PAGES.includes(page), `${lang} nav page ${page}`);
      assert.ok(label.trim(), `${lang} nav label for ${page}`);
    }
    assert.equal(new Set(pages).size, pages.length, `${lang} nav repeats a page`);
  }
  // Both languages list the same pages in the same order.
  assert.deepEqual(copy.es.nav.items.map(([p]) => p), copy.en.nav.items.map(([p]) => p));
  assert.deepEqual(copy.es.nav.more.map(([p]) => p), copy.en.nav.more.map(([p]) => p));
});

test('status and who labels cover every enum value', () => {
  for (const lang of LANGS) {
    assert.deepEqual(Object.keys(copy[lang].status).sort(), ['available', 'building', 'planned']);
    assert.deepEqual(Object.keys(copy[lang].who).sort(), ['agent', 'agent+person', 'person', 'you']);
  }
});

test('the advisor has a name for each place, in both languages', () => {
  for (const lang of LANGS) {
    const places = copy[lang].advisor.places;
    assert.deepEqual(Object.keys(places).sort(), ['gpu', 'pc', 'portal', 'vps']);
    for (const p of Object.values(places)) for (const v of Object.values(p)) assert.ok(String(v).trim());
  }
});

test('home questions each offer at least one option leading to a known path', () => {
  for (const lang of LANGS) for (const q of copy[lang].home.questions) {
    assert.ok(q.q.trim());
    assert.ok(q.options.length > 0);
    for (const [label, path] of q.options) {
      assert.ok(label.trim());
      assert.ok(['strategy', 'launch', 'custom'].includes(path), path);
    }
  }
});

test('layer names stay Spanish in both languages (AGENTS.md rule 9)', () => {
  const blob = (lang) => JSON.stringify(copy[lang]);
  for (const name of ['Plano', 'Forja', 'Guardia', 'Puente']) assert.ok(blob('en').includes(name), `en lacks ${name}`);
});

test('letter.langNote is empty in Spanish and set in English (the page renders it only when truthy)', () => {
  assert.equal(copy.es.letter.langNote, '');
  assert.ok(copy.en.letter.langNote.trim());
});

test('copy is not mutated by reading it (module state is stable across imports)', async () => {
  const before = JSON.stringify(copy);
  const again = await import('./i18n.ts');
  assert.equal(again.copy, copy);
  assert.equal(JSON.stringify(again.copy), before);
});
