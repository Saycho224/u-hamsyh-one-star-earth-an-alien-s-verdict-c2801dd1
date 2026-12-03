// SPDX-License-Identifier: MIT
// One-Star Earth: An Alien's Verdict
// Writes the entry — a deadpan one-star review of Earth from a
// disappointed alien tourist — to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star: the vending machine took my coins, kept my snack, and hummed like it had won.";

// Enforce the competition gate: 1–250 UTF-8 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 250 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the 1-250 character gate (${ENTRY.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
