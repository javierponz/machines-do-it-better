export default {
  slug: 'ollama-contexto-minimo',
  checked: '2026-11-13',
  sources: ['hermes-providers', 'ollama'],
  es: {
    title: 'Modelo local con Ollama: sube el contexto a 64.000 tokens',
    summary: 'Un modelo en tu propio equipo es gratis y privado, pero el contexto por defecto de Ollama es pequeño y Hermes exige al menos 64.000 tokens.',
    body: [
      'Ollama ejecuta un modelo abierto en tu ordenador sin enviar nada fuera. Es código abierto con licencia MIT: pagas el ordenador y la electricidad.',
      'Su contexto por defecto es pequeño. Hermes necesita al menos 64.000 tokens; se configura con `OLLAMA_CONTEXT_LENGTH=64000`.',
      'Cuánta memoria necesita tu ordenador depende del modelo: la guía lo marca «sin verificar».',
    ],
  },
  en: {
    title: 'Local model with Ollama: raise the context to 64,000 tokens',
    summary: 'A model on your own machine is free and private, but Ollama’s default context is small and Hermes requires at least 64,000 tokens.',
    body: [
      'Ollama runs an open model on your computer without sending anything out. It is open source under the MIT licence: you pay for the computer and the electricity.',
      'Its default context is small. Hermes needs at least 64,000 tokens; you set it with `OLLAMA_CONTEXT_LENGTH=64000`.',
      'How much memory your computer needs depends on the model: the guide marks it “unverified”.',
    ],
  },
};
