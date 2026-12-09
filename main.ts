// Late Again: The One-Line Excuse-Off
// Writes the funniest single excuse for arriving late — one sentence,
// under 140 characters — to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
//
// The line: one scene, one morning, a specific time, a concrete action and
// a sensory detail (phone in the fridge, one shoe on), closing on the lost
// hours in between. The alarm is the stock excuse; the fridge is the twist.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I set my alarm for 6:00, snoozed it once, and woke at 9:47 with my phone in the fridge, one shoe on, and no idea what happened between.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(`Wrote ${EXCUSE.length} characters to ${outPath}`);
  console.log(EXCUSE);
}

main();
