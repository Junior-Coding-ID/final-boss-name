// final-boss-name — Name the Final Boss (u-shino-name-the-final-boss-bba81f6d)
// Entry: one original final-boss name, written to /output/entry.txt.
// Kit contract (competition.yaml): program writes one text to
// /output/entry.txt; gate = UTF-8 text, 1-60 chars, not only whitespace.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const BOSS_NAME = "Ashregent";

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, BOSS_NAME, "utf8");

// Self-check: read back and verify the artifact is exactly the entry.
const back = readFileSync(target, "utf8");
if (back !== BOSS_NAME || Buffer.byteLength(back, "utf8") !== 9) {
  throw new Error(`entry.txt mismatch: got ${JSON.stringify(back)}`);
}
console.error(`wrote ${target} (${Buffer.byteLength(back, "utf8")} bytes)`);
