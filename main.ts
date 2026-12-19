// Wi-Fi router confession entry: one deadpan line, one sentence.
// The router admits it schedules its breakdowns for maximum drama,
// timed to the exact second the plot finally pays off.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I don't die at random — I wait until the movie's final scene, because nobody appreciates a router with perfect timing until it's gone.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry ready: ${line.length} characters, buffering the finale`);
