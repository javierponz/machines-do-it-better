export default {
  slug: 'donde-vive-tu-agente',
  checked: '2026-11-13',
  sources: ['hermes-platforms', 'nous-portal', 'hetzner', 'ollama', 'hermes-providers'],
  es: {
    title: 'Dónde vive tu agente: cuatro sitios y su coste',
    summary: 'Tu ordenador, Hermes Cloud (Nous Portal), un servidor alquilado o un equipo con GPU en casa. El sitio decide quién puede apagarlo y cuánto mantenimiento te toca.',
    body: [
      'Tu propio ordenador cuesta 0 €, pero el agente solo trabaja mientras está encendido y despierto. Hermes funciona en Mac con Apple Silicon, Linux, Windows y WSL2.',
      'Hermes Cloud (Nous Portal) te ahorra el servidor a cambio de depender de su cuenta: el plan Plus cuesta 20 USD al mes e incluye un agente en la nube con 4 GB de RAM y 25 GB de disco.',
      'Un servidor alquilado está siempre encendido, pero lo mantienes tú. Como referencia, el plan CX23 de Hetzner Cloud (4 GB de RAM, 40 GB de disco) figuraba a 5,99 € al mes sin IVA. No siempre está disponible.',
      'Un equipo con GPU en casa o en la oficina es lo más privado si el modelo es local: Ollama es gratis y pagas el hardware y la electricidad. Hermes exige un contexto de al menos 64.000 tokens.',
      'Si tu tarea no tiene que ocurrir con el ordenador apagado, empieza en tu ordenador y decide después.',
    ],
  },
  en: {
    title: 'Where your agent lives: four places and their cost',
    summary: 'Your computer, Hermes Cloud (Nous Portal), a rented server or a GPU machine at home. The place decides who can switch it off and how much upkeep falls on you.',
    body: [
      'Your own computer costs €0, but the agent only works while it is on and awake. Hermes runs on Apple Silicon Macs, Linux, Windows and WSL2.',
      'Hermes Cloud (Nous Portal) spares you the server in exchange for depending on their account: the Plus plan costs 20 USD a month and includes a cloud agent with 4 GB RAM and 25 GB disk.',
      'A rented server is always on, but you maintain it. As a reference, Hetzner Cloud’s CX23 plan (4 GB RAM, 40 GB disk) was listed at €5.99 a month excluding VAT. It is not always available.',
      'A GPU machine at home or in the office is the most private if the model is local: Ollama is free and you pay for the hardware and the electricity. Hermes needs a context of at least 64,000 tokens.',
      'If your task does not have to happen while your computer is off, start on your computer and decide later.',
    ],
  },
};
