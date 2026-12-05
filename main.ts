import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Planet Earth v2.0 patch note entry: a single dry changelog line.
// The line is the whole entry — no trailing newline, no extra text.
const line =
  "Fixed: gravity no longer applies to toast; it still lands butter-side down for backwards compatibility.";

// Guard the gate ourselves: UTF-8 text, 1 to 180 characters, not only whitespace.
if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
  throw new Error(`entry line fails the gate at ${line.length} characters`);
}
if (line.endsWith("\n")) {
  throw new Error("entry line must not end with a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
chmodSync(target, 0o644);
