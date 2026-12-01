// The Useless Invention Pitch Tank — one-line pitch, 200 characters or fewer.
// The program writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Meet the Indoor Umbrella: it opens only inside, keeping you perfectly dry in every room it has never once rained in.";

const chars = [...PITCH].length;
if (chars < 1 || chars > 200 || PITCH.trim().length === 0) {
  console.error(`pitch is ${chars} characters, must be 1-200`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`wrote ${chars}-character pitch to ${join(outDir, "entry.txt")}`);
