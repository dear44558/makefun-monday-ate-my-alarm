// Powered Entirely by Spite: write the entry line to /output/entry.txt (and any .in/.out pair).
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Monday ate my alarm, hid my keys, and drank my coffee; I arrived powered entirely by spite and a granola bar from 2019.";
const CAP = 160;
if (LINE.length < 1 || LINE.length > CAP || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1..${CAP} characters, got ${LINE.length}`);
}
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const inputs = existsSync(inDir) ? readdirSync(inDir).filter((n) => n.endsWith(".in")) : [];
for (const name of inputs) {
  writeFileSync(join(outDir, name.replace(/\.in$/, "") + ".out"), LINE + "\n");
}
writeFileSync(join(outDir, "entry.txt"), LINE);
