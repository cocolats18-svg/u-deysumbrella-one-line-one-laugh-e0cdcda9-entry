// One Line, One Laugh — entry program.
//
// Writes a single original funny line (<= 140 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The line is a self-contained joke: no setup, no picture needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL line — tightened: dropped the filler "now", swapped the flat
// "have given up on" for "have lost faith in", so the punch lands on
// "faith" and the line reads in one breath.
const LINE =
  "My GPS sighs before it reroutes me — even the satellites have lost faith in my sense of direction.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
