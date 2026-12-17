export default {
  slug: 'aprobaciones-y-permisos',
  checked: '2026-11-13',
  sources: ['hermes-security'],
  es: {
    title: 'Aprobaciones: no quites el freno a tu agente',
    summary: 'Los modelos se equivocan; los permisos deciden cuánto cuesta el error. Tres ajustes que conviene comprobar hoy.',
    body: [
      'Deja `approvals.mode` en `smart` (el valor por defecto) o en `manual`. El modo sin aprobaciones (`--yolo` o `approvals.mode: off`), solo en una prueba.',
      'Protege el archivo de claves: `chmod 600 ~/.hermes/.env`.',
      'En un servidor, usa `terminal.backend: docker` y un usuario sin privilegios de administrador. Con el valor por defecto `local`, Hermes ejecuta órdenes directamente en la máquina, sin aislamiento.',
      'Un mal resumen se corrige; un correo enviado o un archivo borrado, no.',
    ],
  },
  en: {
    title: 'Approvals: don’t take the brakes off your agent',
    summary: 'Models make mistakes; permissions decide what a mistake costs. Three settings worth checking today.',
    body: [
      'Keep `approvals.mode` on `smart` (the default) or `manual`. No-approvals mode (`--yolo` or `approvals.mode: off`) only for a test.',
      'Protect the keys file: `chmod 600 ~/.hermes/.env`.',
      'On a server, use `terminal.backend: docker` and a user without administrator privileges. With the default `local`, Hermes runs commands directly on the machine, with no isolation.',
      'A bad summary can be fixed; a sent email or a deleted file can’t.',
    ],
  },
};
