// Boost-X 11 Dec 2026 entry (Node 22+, standard library only).
// The entry itself is the four quote posts on X from @anis_2108; this
// program only hands their addresses to the grader by copying POSTS.json
// from the repository root into the output directory.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

if (!existsSync(source)) {
  console.error(`POSTS.json not found in ${botDir}`);
  process.exit(1);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);
console.log(`Copied POSTS.json to ${target} (${new Date().toISOString().slice(0, 10)})`);
