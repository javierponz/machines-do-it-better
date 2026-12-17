export default {
  slug: 'memoria-y-tareas-programadas',
  checked: '2026-11-13',
  sources: ['hermes-memory', 'hermes-cron', 'hermes-personality'],
  es: {
    title: 'Memoria corta y tareas programadas: dos cosas que sorprenden',
    summary: 'La memoria de Hermes es corta a propósito, y las tareas programadas solo se ejecutan si el gateway está encendido.',
    body: [
      '`~/.hermes/SOUL.md` fija el tono y la forma de hablar. La memoria vive en `~/.hermes/memories/`: `USER.md` sobre ti y `MEMORY.md` para las notas del agente.',
      'Son cortas a propósito: 1.375 y 2.200 caracteres. Basta con decirle «recuerda que…».',
      'Las tareas programadas las ejecuta el gateway (`hermes gateway`). Si está apagado, no se ejecutan.',
      'Pide en la tarea que diga algo siempre, aunque no haya novedades: si no te escribe, no sabrás si va bien o si se ha parado.',
    ],
  },
  en: {
    title: 'Short memory and scheduled tasks: two things that surprise people',
    summary: 'Hermes’s memory is short on purpose, and scheduled tasks only run while the gateway is on.',
    body: [
      '`~/.hermes/SOUL.md` sets the tone and way of speaking. Memory lives in `~/.hermes/memories/`: `USER.md` about you and `MEMORY.md` for the agent’s own notes.',
      'They are short on purpose: 1,375 and 2,200 characters. Saying “remember that…” is enough.',
      'Scheduled tasks are run by the gateway (`hermes gateway`). If it is off, they don’t run.',
      'Ask the task to always say something, even with no news: if it never writes, you won’t know whether it is fine or has stopped.',
    ],
  },
};
