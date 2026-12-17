// The wiki: one file per entry in entries/, both languages in each, every claim with a dated source (an id from
// the guide's `sources`, or one of the phone app's dated sources in src/lib/advisor.mjs). Newest first by `checked`.
// scripts/check-content.mjs fails an entry without them, or with a checked date that is not real or over a year old.
import { guides, sourceOf } from '../guide/render.mjs';
import { MOBILE } from '../lib/advisor.mjs';
import appMovilHermes from './entries/app-movil-hermes.mjs';
import dondeViveTuAgente from './entries/donde-vive-tu-agente.mjs';
import ollamaContextoMinimo from './entries/ollama-contexto-minimo.mjs';
import capasGratuitas from './entries/capas-gratuitas.mjs';
import telegramSoloParaTi from './entries/telegram-solo-para-ti.mjs';
import aprobacionesYPermisos from './entries/aprobaciones-y-permisos.mjs';
import memoriaYTareasProgramadas from './entries/memoria-y-tareas-programadas.mjs';

export const entries = [appMovilHermes, dondeViveTuAgente, ollamaContextoMinimo, capasGratuitas, telegramSoloParaTi, aprobacionesYPermisos, memoriaYTareasProgramadas]
  .sort((a, b) => b.checked.localeCompare(a.checked));

/** A wiki source by id: the guide's list first, then the phone app's. */
export const wikiSource = (lang, id) => sourceOf(guides[lang], id) ?? MOBILE.sources.find((s) => s.id === id);
