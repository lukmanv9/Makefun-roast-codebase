// Roast Your Codebase one-liner: writes the entry line to /output/entry.txt.
// Revised: line verified against the kit gate (UTF-8, within the 1-180 cap).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The only thing this codebase has in abundance is commented-out code from 2019 and a README that says 'TODO: write README.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
