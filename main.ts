// Router confession, take two: the box on the shelf finally talks.
// It owns up to timing every outage for the worst possible moment,
// right when the film lands its biggest reveal.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = [
  "I don't die at random — I wait until the movie's final scene,",
  "because nobody appreciates a router with perfect timing until it's gone.",
].join(" ");

const limit = 200;
if (confession.length === 0 || confession.length > limit) {
  throw new Error(`confession must be 1-${limit} chars, got ${confession.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, confession + "\n", "utf8");
console.log(`confession filed: ${confession.length} chars, buffering the finale`);
