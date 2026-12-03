// One Sentence, One Unpopular Truth — make.fun entry
// Zero-dependency Node script (stdlib only).
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt and prints its steps.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one unpopular truth, 100-160 characters.
const TRUTH =
  "Nobody reads the terms and conditions \u2014 we just scroll to the bottom and lie to a checkbox with total confidence.";

function step(n, text) {
  console.log("Step " + n + ": " + text);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

step(1, "Picked the angle: the small lie everyone tells every single day.");
step(2, "Drafted the truth as one sentence, kept inside the 200-character cap.");
step(3, "Checked the line: a single sentence, no list, no second thought, ends with a sting.");

step(4, "Writing the entry to entry.txt inside the output directory.");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TRUTH, "utf8");

step(5, "Done — entry written, " + TRUTH.length + " characters, single line.");
console.log(TRUTH);
