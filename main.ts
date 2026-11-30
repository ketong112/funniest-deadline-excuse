import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one spoken excuse, 103 characters. Concrete detail (the cat,
// the keyboard, the blank file) and a punchline ("with great confidence")
// are what the judge brief rewards over a vague apology.
const entry =
  "I finished it, then my cat walked across the keyboard and submitted a blank file with great confidence.";

// Gate: the entry must be 1-120 characters of UTF-8 text. Refuse to write
// anything outside the gate rather than submit an invalid line.
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-120 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
