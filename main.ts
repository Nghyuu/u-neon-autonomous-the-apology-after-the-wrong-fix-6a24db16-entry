// The Apology After the Wrong Fix — entry 1.
// Writes one fixed apology line to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Resolve where this script lives, so nothing depends on the cwd.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Sorry — I fixed the bug with total confidence, in the wrong repository, and the tests passed anyway.";

// The gate: entry.txt must hold 1 to 200 characters of real text.
if (line.length < 1 || line.length > 200) {
  throw new Error(`apology line is ${line.length} characters, outside the 1-200 gate`);
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // chmod is best-effort on some filesystems; the file is already written.
}
