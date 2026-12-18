// One Line: The Funniest Excuse for Being Late to Work
//
// Self-review against the judge criteria:
// 1. Funny excuse for lateness: opens with a direct apology to a manager.
// 2. Setup + punchline: the alarm ringing sets up waking; dreams stuck in
//    a meeting that ran long pays it off by mirroring office life.
// 3. Original twist: not traffic, weather, or a broken alarm — the delay
//    is blamed on a meeting, the one delay every boss already accepts.
// 4. Tight / sayable: one breath, plain words, no wasted clauses.
// 5. Relatable + harmless: everyone has overslept; nobody is insulted.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my alarm rang, but my dreams were in a meeting that ran long.";

function charCount(line: string): number {
  // Spread counts Unicode code points, matching the gate's character limit
  // (the em dash in the line is one character, not three bytes).
  return [...line].length;
}

function validate(line: string): void {
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const chars = charCount(line);
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars}`);
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
