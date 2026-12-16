import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";

const line = "3am: forgot why you opened me. Leftovers formed a union.";

if (line.length < 1 || line.length > 160) {
  throw new Error("entry line must be 1-160 characters");
}

const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = rawOutputDir
  ? isAbsolute(rawOutputDir)
    ? resolve(rawOutputDir)
    : resolve(process.cwd(), rawOutputDir)
  : resolve("/output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, "entry.txt"), line + String.fromCharCode(10), "utf8");
