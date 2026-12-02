// Name the Final Boss — entry program.
// Writes one original final-boss name, and nothing else, to entry.txt.
// Deterministic: no network, no randomness, no clock, stdlib only.
// Never deletes or chmods the output folder itself; only writes a file in it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Frozen name after rubric iterations (see README.md):
// "The Last Sentence" — 3 words, 17 characters.
// A death sentence and the final words, in one phrase: it lands when
// spoken aloud, is easy to repeat days later, fits the last encounter
// of a game, and uses no familiar fantasy/sci-fi name parts.
const BOSS_NAME = "The Last Sentence";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), BOSS_NAME, "utf8");
