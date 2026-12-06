// u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2: one line,
// no mercy. This program writes that single roast to /output/entry.txt,
// where the gate reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The roast: three specific, instantly recognizable sins of a messy
// codebase, stacked in one sentence. A 2,000-line utils.py (the junk
// drawer every repo grows), a function called do_stuff() that does
// everything except the thing you called it for (the name lies), and
// a README that still says TODO: write README (the docs were never
// written). Specific target, hard hit, true criticism — no filler.
const MAX_CHARS = 180;

const LINE =
  'This codebase has a 2,000-line utils.py, a function called do_stuff() that does everything except the thing you called it for, and a README that still says TODO: write README.';

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.includes('\n')) {
  console.error(
    `entry line must be a single line of 1-${MAX_CHARS} chars (got ${LINE.length})`,
  );
  process.exit(1);
}

// No trailing newline: the file is exactly the one line, so no reader can
// count a second (empty) line.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE);
console.log(`wrote ${LINE.length} chars to ${join(OUTPUT_DIR, 'entry.txt')}`);
