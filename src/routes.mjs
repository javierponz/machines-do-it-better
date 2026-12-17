// Every page of the site and its URL in each language. Plain JS so astro.config, the content check and the
// tests can import it. Spanish (Spain) is the default at /, English lives under /en/.
export const LANGS = /** @type {const} */ (['es', 'en']);

export const SLUGS = {
  es: { home: '', about: 'sobre/', manifesto: 'manifiesto/', products: 'productos/', guide: 'guia/', newsletter: 'newsletter/', legal: 'legal/',
    advisor: 'donde-vive/', point: 'apunta-tu-agente/', wiki: 'wiki/' },
  en: { home: '', about: 'about/', manifesto: 'manifesto/', products: 'products/', guide: 'guide/', newsletter: 'newsletter/', legal: 'legal/',
    advisor: 'where-it-lives/', point: 'point-your-agent/', wiki: 'wiki/' },
};

/** The brief a visitor's own agent reads (built by src/pages/{agente,agent}.md.ts). */
export const BRIEF = { es: '/agente.md', en: '/agent.md' };

/** A wiki entry's URL: same slug in both languages. */
export const wikiPath = (lang, slug) => `${pathFor(lang, 'wiki')}${slug}/`;

/** @param {'es'|'en'} lang @param {keyof typeof SLUGS.es} page */
export const pathFor = (lang, page) => (lang === 'es' ? '/' : '/en/') + SLUGS[lang][page];

/** The page and language a built path belongs to, or null. */
export function pageOf(path) {
  for (const lang of LANGS) for (const page of Object.keys(SLUGS[lang]))
    if (pathFor(lang, /** @type {any} */ (page)) === path) return { lang, page };
  return null;
}
