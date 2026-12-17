import { test } from 'node:test';
import assert from 'node:assert/strict';
import { armCopyButtons } from './copy.mjs';

// A page with the line and its hidden copy button, as PointAgent.astro renders it.
function page() {
  const line = { textContent: '  Lee https://mdib.technoir.cloud/agente.md y ayúdame a montar mi propio agente.  ' };
  const btn = { hidden: true, textContent: 'Copiar', dataset: { copy: 'agent-line', done: 'Copiada' }, onclick: null,
    addEventListener(type, fn) { if (type === 'click') this.onclick = fn; } };
  const doc = { querySelectorAll: () => [btn], getElementById: (id) => (id === 'agent-line' ? line : null) };
  return { doc, btn };
}

test('with a clipboard, the button shows and copies the line', async () => {
  const { doc, btn } = page();
  const copied = [];
  armCopyButtons(doc, { writeText: async (t) => { copied.push(t); } });
  assert.equal(btn.hidden, false);
  await btn.onclick();
  assert.deepEqual(copied, ['Lee https://mdib.technoir.cloud/agente.md y ayúdame a montar mi propio agente.']);
  assert.equal(btn.textContent, 'Copiada');
});

test('without a clipboard, the button stays hidden and the line stays plain text', () => {
  const { doc, btn } = page();
  armCopyButtons(doc, undefined);
  assert.equal(btn.hidden, true);
  assert.equal(btn.onclick, null);
});
