// Boost X daily entry — boost-x-daily-20261201-0600 ("Boost make.fun's newest posts on X").
// This entry hands in one post by @Bahkatsum quoting a make.fun pool post:
//   https://x.com/Bahkatsum/status/2127936952901173313
// The program below copies POSTS.json from the repository root to the output
// directory, exactly as the starter does, and validates the file first so a
// broken or empty list fails loudly instead of silently submitting nothing.
// Stdlib only, deterministic, no network, no clock.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${BOT_DIR}`);
  process.exit(1);
}

let parsed;
try {
  parsed = JSON.parse(readFileSync(source, 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be parsed: ${(err as Error).message}`);
  process.exit(1);
}

if (!parsed || !Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  console.error('POSTS.json must contain a non-empty "posts" array');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, target);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

// Confirm the copy really landed: the output file must exist and hold bytes,
// so a silent write failure can never pass as a successful run.
if (!existsSync(target) || statSync(target).size === 0) {
  console.error(`POSTS.json was not written to ${OUTPUT_DIR} (missing or empty)`);
  process.exit(1);
}
