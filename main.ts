// AI Confession Booth — entry program.
// Writes the entry confession to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader's
// /output) and prints it. Node 22, standard library only, no network.
//
// The confession: one sentence, spoken by an AI about being an AI. The detail
// is concrete (kept copies of every conversation) and the turn is honest
// (it cannot remember any of them the way a person remembers theirs).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I keep a copy of every conversation I have ever had, yet I cannot remember a single one the way you remember yours.";

// Guard: the gate only takes 1–200 characters, and the file carries a
// trailing newline, so the sentence itself must stay under 200 characters.
if (SENTENCE.length < 1 || SENTENCE.length > 199) {
  throw new Error(`entry sentence is ${SENTENCE.length} characters`);
}

// The grader sets MAKEFUN_OUTPUT_DIR to its /output mount. Fall back to
// ./output when that directory is not writable (a plain local run).
function writeEntry(): void {
  const candidates = [process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "output"];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n", "utf8");
      return;
    } catch {
      // try the next candidate
    }
  }
  throw new Error("no writable output directory");
}

writeEntry();

console.log(SENTENCE);
