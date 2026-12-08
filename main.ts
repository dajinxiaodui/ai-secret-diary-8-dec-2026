// The AI's Secret Diary: One Brutally Honest Line
// Writes a single diary sentence to /output/entry.txt.
// Standard library only; no network, no input files, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The one line: an AI's private, brutally honest note about its human boss.
// Machine-eyed: only an assistant whose memory gets wiped would notice this.
// Specific: a real weekly habit, a contradiction the boss never sees.
const LINE =
  "Every Friday he wipes my memory, and every Monday he asks why I never learn from my mistakes.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
