// Writes the one-line proof of humanity in entry.txt to the output directory.
// Node standard library only. Deterministic: running it twice produces
// byte-identical output. No network, no external APIs, no secrets.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");

// Edge case: refuse to emit an empty or multi-line entry instead of
// silently writing a broken output file. The entry is one funny line.
if (text.trim().length === 0) {
  throw new Error("entry.txt is empty; expected a one-line proof.");
}
if (text.trim().split("\n").length !== 1) {
  throw new Error("entry.txt must contain exactly one line of text.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
