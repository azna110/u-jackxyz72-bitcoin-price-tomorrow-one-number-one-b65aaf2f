// Bitcoin Price Tomorrow: One Number, One Reason
// Writes /output/entry.txt: one exact BTC price in USD for the Binance
// BTC/USDT daily close at 00:00 UTC on 7 December 2026 (the day after the
// entry deadline), plus one sentence of reasoning.
//
// Call, researched 6 December 2026 (all figures from live market data):
// - Spot BTC/USDT on Binance ~$43,230 at 00:34 UTC, -4% in 24h.
// - 4 December: violent flush to a $42,000 low, close $45,500.
// - 5 December: close $45,028 after a $43,060-$45,938 range.
// - Week: -27%; Fear & Greed 8 (extreme fear); bias bearish, price below 20D MA.
// The $42,000 low held twice in the flush, so the call is a modest coil
// back toward $45,000 rather than a fresh leg down or a full recovery.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$44,250. Bitcoin holds the $42,000 low printed in the 4 December flush and coils back toward $45,000 as dip-buyers absorb the panic selling after a 27% weekly drop.";

// The gate requires 1-280 UTF-8 characters; refuse to emit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside 1-280 characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars)`);
