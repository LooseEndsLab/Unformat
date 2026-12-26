// GitHub Pages lets browsers cache files, so each asset URL carries a hash of its contents.
// If this fails, set the ?v= value to the one in the message.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const read = name => readFileSync(new URL(`../${name}`, import.meta.url));
for (const [asset, page] of [['cleaner.js', 'app.js'], ['app.js', 'index.html'], ['styles.css', 'index.html']]) {
  test(`${page} loads the current ${asset}`, () => {
    const hash = createHash('sha256').update(read(asset)).digest('hex').slice(0, 8);
    assert.ok(String(read(page)).includes(`./${asset}?v=${hash}`), `${page} needs ./${asset}?v=${hash}`);
  });
}
