// One Sentence, One Unpopular Truth — make.fun entry
// Bounty: https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// Writes the single-sentence unpopular truth to /output/entry.txt (UTF-8, 1-200 chars).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Nobody reads the terms and conditions; we just scroll to the bottom and lie about it with a checkbox.";

const MAX_CHARS = 200;

if (ENTRY.length === 0) {
  throw new Error("ENTRY must not be empty");
}
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`ENTRY is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}
const SENTENCE_ENDS = (ENTRY.match(/[.!?]/g) ?? []).length;
if (SENTENCE_ENDS !== 1 || !/[.!?]$/.test(ENTRY)) {
  throw new Error("ENTRY must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${ENTRY.length} characters)`);
