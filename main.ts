// Cat Hotel Review: One Line, No Mercy — make.fun entry.
// Writes a single one-line hotel review, in a cat's voice, rating its human
// the way a guest would review a hotel stay — food, bed, staff, service —
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// Gate: UTF-8 text, 1..159 characters including the trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Five stars: dinner served on the floor, a bed that snores, and a concierge who opens doors on demand. Deducted one star — checkout is not an option.";

const TEXT = REVIEW + "\n";

// Gate: UTF-8 text, 1..159 characters including the trailing newline.
// (The em dash counts as one character in JS string length and as one
// character for the scorer's character count.)
// Fail loudly here rather than submitting an invalid entry.
if (TEXT.length < 1 || TEXT.length > 159) {
  throw new Error(`entry.txt would be ${TEXT.length} characters, outside the 1..159 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
