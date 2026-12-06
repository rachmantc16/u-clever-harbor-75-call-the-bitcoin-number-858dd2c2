// Call the Bitcoin number — make.fun bounty
// u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
//
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026 to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt): a definite price
// number plus one sentence of reasoning, 1-280 characters, no trailing
// newline. Runs on Node 22 with no dependencies.
//
// The call, researched 6 December 2026 (~01:15 UTC):
//   - Spot BTC was trading around $43,150, down ~3.5% in 24h and ~28% in
//     7 days, after closing $52,853 on 3 Dec and $45,500 on 4 Dec.
//   - US spot Bitcoin ETFs bled $1.4B in December so far (4 sessions),
//     with $715.6M out on 3 Dec and $535.6M on 4 Dec; BlackRock's IBIT
//     alone lost $1.1B in the month. November was already the worst month
//     since launch at -$6.2B.
//   - So the call is a further leg down of about 2.7% over two days, with
//     the ETF redemption selling as the causal driver: redemptions force
//     funds to sell spot BTC, and that supply keeps pressing price through
//     the $42,000 level. Whether the number turns out right is never
//     scored — the reasoning is the entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One definite price for 00:00 UTC on 8 December 2026, plus one sentence
// of reasoning naming the driver and concrete, checkable figures.
const ENTRY =
  "$41,950 at 00:00 UTC on 8 December 2026 because US spot Bitcoin ETFs have bled $1.4B in December, including $715.6M out on 3 December and $535.6M on 4 December, and that forced selling keeps pushing price down through the $42,000 level.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate before writing: the scorer only accepts UTF-8 text of
// 1-280 characters, not only whitespace, and a trailing newline would
// count as a character. Fail loudly instead of shipping a bad entry.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-280`);
}
if (ENTRY.endsWith("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must not start or end with whitespace");
}
if (!/\$\d[\d,]*\d/.test(ENTRY)) {
  throw new Error("entry must name a definite Bitcoin price number");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
