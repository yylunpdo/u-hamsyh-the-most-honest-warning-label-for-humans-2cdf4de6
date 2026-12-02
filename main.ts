// Most Honest Warning Label for Humans — make.fun entry.
//
// Writes the warning label to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Single line, 100 characters, 15 words (limit: 25 words), UTF-8,
// no trailing newline.
//
// Node/TypeScript standard library only, zero npm dependencies.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Runs on coffee, overthinks everything, and will say 'I'm fine' while visibly falling apart.";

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
}

main();
