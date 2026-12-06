// One Emoji for the Market Today — Sunday 6 Dec 2026.
// Live market baked in at build time (CoinGecko, 2026-12-06 06:39 WIB / 2026-12-05 23:39 UTC):
//   BTC $42,673 — down 5.4% in 24h, down 27.5% in 7 days, down 43.3% in 30 days.
//   ETH $1,316 (-6.8% in 24h); SOL $55.99 (-1.1% in 24h).
// A month-long bleed that accelerated into a Sunday selloff: the market is bleeding.
// Pick: a single drop of blood — deadpan, legible at a glance, and true only on
// a day like today. Not a chart (everyone submits the chart); the blood is the joke.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// U+1FA78 DROP OF BLOOD — the market today, in one glyph.
const EMOJI = "\u{1FA78}";

// Grader default is /output; MF_OUTPUT_DIR exists only so local test runs
// do not touch the shared /output used by other live jobs.
const outDir = process.env.MF_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EMOJI, "utf8");
// Read back and refuse to pass silently if the file is anything but the one emoji.
if (readFileSync(outPath, "utf8") !== EMOJI) {
  throw new Error("entry.txt is not exactly one emoji");
}
