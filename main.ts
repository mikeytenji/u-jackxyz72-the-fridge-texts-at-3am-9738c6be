// The Fridge Texts at 3AM
// One deadpan line, written as if the fridge itself is texting back.
// The joke lands in two beats: the sleepy human who forgot why the
// door is open, and the leftovers quietly organising behind them.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";

// The entry line. Kept as a single named constant so every check
// below measures exactly the text that will be written out.
const ENTRY_LINE =
  "3am: forgot why you opened me. Leftovers formed a union.";

// Guard rails for the bounty format: one short line, stamped with
// the 3am moment, and unmistakably spoken in the fridge voice.
function checkEntryLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error("entry line must be 1-160 characters");
  }
  if (!line.includes("3am")) {
    throw new Error("entry line must carry the 3am marker");
  }
  const fridgeVoiceMarkers = ["opened me", "Leftovers"];
  for (const marker of fridgeVoiceMarkers) {
    if (!line.includes(marker)) {
      throw new Error("entry line is missing fridge voice: " + marker);
    }
  }
  // Exactly one line: no newline, carriage return, or tab hiding
  // inside the text, and no padding or doubled spaces around it.
  const lineBreakCodes = [10, 13, 9];
  for (const code of lineBreakCodes) {
    if (line.includes(String.fromCharCode(code))) {
      throw new Error("entry line must be a single line");
    }
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  if (line.includes("  ")) {
    throw new Error("entry line must not contain doubled spaces");
  }
  // Plain printable ASCII only, so the line survives any grader
  // encoding unchanged, and it must close like a finished text.
  for (const char of line) {
    const code = char.codePointAt(0) as number;
    if (code < 32 || code > 126) {
      throw new Error("entry line must be printable ASCII");
    }
  }
  if (!line.endsWith(".")) {
    throw new Error("entry line must end with a full stop");
  }
}

// The grader hands us an output directory through the environment.
// Absolute paths are used as given, relative paths resolve against
// the working directory, and /output is the plain fallback.
function resolveOutputDir(): string {
  const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!rawOutputDir) {
    return resolve("/output");
  }
  if (isAbsolute(rawOutputDir)) {
    return resolve(rawOutputDir);
  }
  return resolve(process.cwd(), rawOutputDir);
}

function main(): void {
  checkEntryLine(ENTRY_LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const newline = String.fromCharCode(10);
  writeFileSync(resolve(outputDir, "entry.txt"), ENTRY_LINE + newline, "utf8");
}

main();
