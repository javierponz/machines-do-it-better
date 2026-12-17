export default {
  slug: 'telegram-solo-para-ti',
  checked: '2026-11-13',
  sources: ['hermes-telegram', 'hermes-security', 'telegram-bots'],
  es: {
    title: 'Un bot de Telegram que solo te responde a ti',
    summary: 'La lista de usuarios permitidos es lo que separa tu agente de un bot abierto a cualquiera. Y el token del bot se trata como una contraseña.',
    body: [
      'Sin lista de usuarios permitidos (`TELEGRAM_ALLOWED_USERS`), Hermes no atiende a nadie. No lo «arregles» activando `GATEWAY_ALLOW_ALL_USERS`.',
      'Tu número de usuario de Telegram es un número, no tu nombre de usuario.',
      'Quien tenga el token controla el bot. Si se filtra, revócalo con `/revoke` en @BotFather.',
      'Prueba rápida: pide a alguien que le escriba desde su cuenta y comprueba que no le responde.',
    ],
  },
  en: {
    title: 'A Telegram bot that answers only you',
    summary: 'The allowed-users list is what separates your agent from a bot open to anyone. And the bot token is treated like a password.',
    body: [
      'With no allowed-users list (`TELEGRAM_ALLOWED_USERS`), Hermes serves nobody. Don’t “fix” it by turning on `GATEWAY_ALLOW_ALL_USERS`.',
      'Your Telegram user ID is a number, not your username.',
      'Whoever holds the token controls the bot. If it leaks, revoke it with `/revoke` in @BotFather.',
      'Quick test: ask someone to write to it from their account and check that it does not answer them.',
    ],
  },
};
