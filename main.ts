// Sell Sunscreen to a Vampire — make.fun entry program.
// Writes the chosen one-liner to <output>/entry.txt (1-199 chars, UTF-8).
// Node 22 runs this TypeScript directly; no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: picked from 7 candidates scored against the kit's
// judge rubric (see README.md). 121 characters, well under the 199 cap.
const LINE =
  "SPF 50 for vampires: because bursting into flames in daylight is a terrible look, and you've got a beach wedding at noon.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// The gate refuses anything outside 1-199 characters, so fail loudly
// here instead of ever writing an invalid entry.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-199 chars, got ${LINE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
