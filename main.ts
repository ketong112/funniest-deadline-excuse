import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I finished it, then my cat walked across the keyboard and submitted a blank file with great confidence.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
