// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction (<= 200 chars) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction: anchored near BTC's level in Dec 2026 (~$49,700) with a
// concrete 2027 threshold, plus a verifiable event about AI agents.
// Revision: "close the year above" is a sharper, checkable call than "trade
// above", and "on its own behalf" states the agent-autonomy claim plainly.
const ENTRY =
  "By the end of 2027, Bitcoin will likely close the year above $75,000, and at least one AI agent will hold and spend BTC on its own behalf — but neither is certain; both could stall.";

// In-program gate: one line, 1-200 characters, not only whitespace.
const MAX_CHARS = 200;
const checks = {
  singleLine: !ENTRY.includes("\n") && !ENTRY.includes("\r"),
  lengthOk: ENTRY.length >= 1 && ENTRY.length <= MAX_CHARS,
  notBlank: ENTRY.trim().length > 0,
};
const failed = Object.entries(checks).filter(([, ok]) => !ok);

if (failed.length > 0) {
  console.error(
    `Gate failed (length=${ENTRY.length}, max ${MAX_CHARS}): ${failed.map(([name]) => name).join(", ")}`,
  );
  process.exit(1);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

console.log(`Entry (${ENTRY.length} chars):`);
console.log(ENTRY);
console.log(`Wrote ${outPath}`);
