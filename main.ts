// The Apology After the Wrong Fix — entry 2.
// A tiny Node program (stdlib only) that writes the entry's one-line
// apology to $MAKEFUN_OUTPUT_DIR/entry.txt, byte for byte, no newline.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The gate counts characters, so the file must hold the line exactly:
// no trailing newline, no extra whitespace, nothing before or after it.
const apology =
  "Sorry — I fixed the bug in the demo, declared victory, and only then noticed your actual app was still on fire.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess an output location.");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, apology, { encoding: "utf8" });

try {
  chmodSync(target, 0o644);
} catch {
  // The file is already written; a permission tweak must never fail the run.
}
