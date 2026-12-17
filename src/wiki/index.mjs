// The wiki: one file per entry in entries/, both languages in each, every claim with a dated source (an id from
// the guide's `sources`). Newest first by `checked`. scripts/check-content.mjs fails an entry without them.
import dondeViveTuAgente from './entries/donde-vive-tu-agente.mjs';
import ollamaContextoMinimo from './entries/ollama-contexto-minimo.mjs';
import capasGratuitas from './entries/capas-gratuitas.mjs';
import telegramSoloParaTi from './entries/telegram-solo-para-ti.mjs';
import aprobacionesYPermisos from './entries/aprobaciones-y-permisos.mjs';
import memoriaYTareasProgramadas from './entries/memoria-y-tareas-programadas.mjs';

export const entries = [dondeViveTuAgente, ollamaContextoMinimo, capasGratuitas, telegramSoloParaTi, aprobacionesYPermisos, memoriaYTareasProgramadas]
  .sort((a, b) => b.checked.localeCompare(a.checked));
