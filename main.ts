// Most Honest Warning Label for Humans — make.fun entry.
//
// Writes the warning label to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Single line, 100 characters, 15 words (limit: 25 words), UTF-8,
// no trailing newline.
//
// Node/TypeScript standard library only, zero npm dependencies.

import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Runs on coffee, overthinks everything, and will say 'I'm fine' while visibly falling apart.";

// Gate (make.fun): 1–180 characters, one line, at most 25 words.
const ENTRY_WORDS = ENTRY.split(/\s+/).filter(Boolean).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 180 ||
  ENTRY.includes("\n") ||
  ENTRY_WORDS > 25
) {
  throw new Error("entry violates the bounty gate");
}

function main(): void {
  // Output dir comes from the environment, never from process.cwd():
  // the grader runs with cwd set to /.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // /output is a mount point: never remove it, only clear its contents.
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf-8");

  // Readback verify: what landed on disk must be byte-identical to ENTRY.
  const written = readFileSync(join(outDir, "entry.txt"), "utf-8");
  if (written !== ENTRY) {
    throw new Error("entry.txt readback mismatch");
  }
}

main();
