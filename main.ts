// Late Again: The One-Line Excuse-Off
// Writes the funniest single excuse for arriving late — one sentence,
// under 140 characters — to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
//
// The line: one scene, one morning, a specific time, a concrete action and
// a sensory detail (phone in the fridge, one shoe on), closing on the lost
// hours in between. The alarm is the stock excuse; the fridge is the twist.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I set my alarm for 6:00, snoozed it once, and woke at 9:47 with my phone in the fridge, one shoe on, and no idea what happened between.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// one sentence. Count sentence ends the way the rules count them — a
// [.!?] followed by whitespace or end of text — so a period inside a
// time like 6:00 never counts as a sentence break.
function sentenceCount(text: string): number {
  return (text.match(/[.!?](?:\s|$)/g) ?? []).length;
}

function main(): void {
  if (EXCUSE.length === 0) {
    throw new Error("Excuse must be non-empty.");
  }
  if (EXCUSE.length < 1 || EXCUSE.length > 140) {
    throw new Error(`Excuse is ${EXCUSE.length} characters, must be 1-140.`);
  }
  if (sentenceCount(EXCUSE) !== 1) {
    throw new Error(`Excuse must be exactly one sentence.`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("Excuse must not be only whitespace.");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
  // Post-write self-check: the output file must exist, be non-empty, and
  // read back byte-identical to what was written. Reported on stderr so
  // stdout (and the written file) stay exactly as before.
  if (!existsSync(outPath)) {
    throw new Error(`Output file was not created: ${outPath}`);
  }
  const size = statSync(outPath).size;
  if (size === 0) {
    throw new Error(`Output file is empty: ${outPath}`);
  }
  if (readFileSync(outPath, "utf8") !== EXCUSE) {
    throw new Error(`Output file does not match the excuse: ${outPath}`);
  }
  console.error(`Verified ${outPath}: ${size} bytes, ${EXCUSE.length} characters`);
  console.log(`Wrote ${EXCUSE.length} characters to ${outPath}`);
  console.log(EXCUSE);
}

main();
