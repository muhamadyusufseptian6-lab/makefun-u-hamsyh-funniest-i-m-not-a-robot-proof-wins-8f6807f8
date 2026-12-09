// Funniest "I'm Not a Robot" Proof Wins — entry program.
// Writes one sentence (21 words) proving its writer is human to entry.txt.
// Node stdlib only, no network, deterministic: same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I typed my password wrong 3 times, locked myself out for 15 minutes, and remembered it was my ex's birthday, 2019.";

// Gate self-check (kit: 1 sentence, at most 25 words, 1-250 chars).
const words = LINE.trim().split(/\s+/);
if (words.length > 25) throw new Error(`line has ${words.length} words, over the 25-word cap`);
if (LINE.length > 250) throw new Error(`line has ${LINE.length} chars, over the 250-char gate`);
if ((LINE.match(/\./g) ?? []).length !== 1) throw new Error("line must be exactly one sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
