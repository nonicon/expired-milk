// Expired Milk — The Funniest Sick-Day Excuse
//
// Writes a single-line sick-day excuse to the output file.
// The line is a fixed, hand-crafted string: the program is fully
// deterministic and performs no I/O besides writing the output file.
// Run with `node main.ts`; running it twice yields byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The excuse itself: exactly 90 characters, one line, no trailing newline.
// Keep this string byte-identical — it is the entry being judged.
const EXCUSE =
  "Sorry, can't come in — my fridge just warned me the milk expired, and honestly, so have I.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
