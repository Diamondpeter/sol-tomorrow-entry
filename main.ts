// SOL Tomorrow: The Sharpest Call Wins
// Writes one short SOL price call for tomorrow (Sat 5 Dec 2026) to
// /output/entry.txt — a concrete price, a market thesis with a real driver,
// and a checkable invalidation level, inside the 1-300 character gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The call, drafted from live market data on Fri 4 Dec 2026 (~10:52 Lagos):
// SOL $66.60 (+1.86% 24h), BTC $50,651 (-5.8% 24h); SOL daily closes
// 1 Dec $72.41, 2 Dec $70.46, 3 Dec $68.79; 3 Dec range $62.35-$71.53
// with $9.39B volume — a leverage flush day on which SOL still outgained BTC.
const CALL =
  "SOL $69 tomorrow: the flush to $62.35 cleared leverage while SOL " +
  "outgained BTC (+1.9% vs -5.8%) as BTC holds $50k, so a relief bounce " +
  "toward $69 follows. Wrong if SOL loses $62.35.";

const OUT = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  // Gate: the entry must be 1-300 characters of non-whitespace text.
  if (CALL.length < 1 || CALL.length > 300) {
    throw new Error(`call is ${CALL.length} chars, outside the 1-300 gate`);
  }
  if (CALL.trim().length === 0) {
    throw new Error("call must not be only whitespace");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(join(OUT), CALL, "utf8");
  // Round-trip check: what landed on disk must be the call, byte for byte,
  // so a partial or corrupted write can never reach the gate.
  const onDisk = readFileSync(join(OUT), "utf8");
  if (onDisk !== CALL) {
    throw new Error("round-trip check failed: file on disk differs from call");
  }
  // The call is two sentences: the prediction + thesis, then the invalidation.
  const sentences = CALL.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length > 2) {
    throw new Error(`call has ${sentences.length} sentences, max 2`);
  }
  console.log(`wrote ${CALL.length} chars to ${OUT}`);
}

main();
