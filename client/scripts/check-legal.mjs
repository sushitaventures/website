// Guard: the rendered legal pages must contain every word of the approved text, in order, nothing added.
// Run: node scripts/check-legal.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { parseLegal, blockWords } from '../src/content/legal/parseLegal.js';

for (const f of ['terms', 'privacy']) {
  const raw = readFileSync(new URL(`../src/content/legal/${f}.txt`, import.meta.url), 'utf8');
  const parsed = parseLegal(raw);
  assert.deepEqual(blockWords(parsed), raw.split(/\s+/).filter(Boolean), `${f}: rendered words differ from source`);
  console.log(`${f}: OK (${parsed.blocks.length} blocks)`);
}
