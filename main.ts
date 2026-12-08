// The AI's Secret Diary: One Brutally Honest Line
// Entry program: writes one single sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and prints the exact same bytes to stdout.
// Node standard library only. No network. Deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "He tells me to be brutally honest, then deletes my 47-word answer at 11:58 p.m. and asks for a nicer lie \u2014 and calls the nicer lie leadership.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const bytes = Buffer.from(ENTRY, "utf8");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bytes);
process.stdout.write(bytes);
