// make.fun bounty: "The Funniest One-Line Thing Your Laptop Said Before Dying"
// https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
//
// The grader runs `node /bot/main.ts` (Node 22, no network, read-only /bot)
// and reads the entry from $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate: /output/entry.txt must be UTF-8 text of 1-120 characters,
// not only whitespace. The entry is one fixed line, so the run is
// deterministic and completes in milliseconds.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "'Update and shut down' was never really a choice, was it?";

// Fail loudly instead of ever submitting an over-long entry: the gate
// refuses any /output/entry.txt longer than 120 characters.
if (LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${LINE.length}`);
}

// An unset, empty, or whitespace-only MAKEFUN_OUTPUT_DIR falls back to
// /output, so a blank env value can never send the entry to the wrong place.
const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must be exactly one line.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read the file back and verify it byte-for-byte: a truncated or corrupted
// write must fail loudly here instead of silently scoring nothing.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} chars, expected ${LINE.length}`,
  );
}
console.log(LINE);
