// SPDX-License-Identifier: MIT
// One Word Monday — a single word that sums up Monday.
//
// The word: "reentry".
// Monday is re-entry: after two days out of orbit, the week pulls you back
// through the atmosphere — same gravity, same inbox, friction all the way
// down. One word, no explanation, because the feeling needs none.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "reentry";
const OUTPUT_PATH = "/output/entry.txt";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 16 characters,
// not only whitespace. Refuse to write anything that would fail it.
function assertGate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 16) {
    throw new Error(`entry must be 1-16 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8 text");
  }
}

function main(): void {
  assertGate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
