// The copy button on /apunta-tu-agente/: a progressive enhancement. It stays hidden unless the browser can write
// to the clipboard; without it (or without JS) the line is plain, selectable text.
/** @param {Document} doc @param {Clipboard | undefined} clipboard */
export function armCopyButtons(doc, clipboard) {
  if (!clipboard) return;
  for (const btn of /** @type {HTMLButtonElement[]} */ ([...doc.querySelectorAll('[data-copy]')])) {
    const label = btn.textContent;
    btn.hidden = false;
    btn.addEventListener('click', async () => {
      await clipboard.writeText(doc.getElementById(btn.dataset.copy ?? '')?.textContent?.trim() ?? '');
      btn.textContent = btn.dataset.done ?? label;
      setTimeout(() => { btn.textContent = label; }, 2000);
    });
  }
}
