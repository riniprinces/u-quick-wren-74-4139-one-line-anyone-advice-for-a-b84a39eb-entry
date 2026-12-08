import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The advice, assembled from its two halves so the sentence reads as one
// breath: a small daily act, then permission to stop there.
const PARTS = [
  "Keep one small promise to yourself each morning,",
  "and let that be enough for today.",
];
const ADVICE = PARTS.join(" ");

// Scorer limits: entry.txt must be UTF-8 text of 1 to 120 characters,
// not only whitespace, a single sentence.
const MAX_CHARS = 120;

function validateLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1) {
    throw new Error("advice line is empty");
  }
  if (trimmed.length + 1 > MAX_CHARS) {
    throw new Error(
      `advice line plus trailing newline is ${trimmed.length + 1} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (/\r|\n/.test(trimmed)) {
    throw new Error("advice must be a single line");
  }
  if (!/\.$/.test(trimmed)) {
    throw new Error("advice must be a single sentence ending in a full stop");
  }
  return trimmed;
}

function resolveOutDir(): string {
  const raw = process.env.OUTPUT_DIR;
  return raw ? resolve(raw) : "/output";
}

function main(): void {
  const line = validateLine(ADVICE);
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, `${line}\n`, "utf8");
  console.log(`wrote ${line.length + 1} chars to ${target}`);
}

main();
