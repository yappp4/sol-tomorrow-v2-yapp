// SOL Tomorrow — entry 2 (clean-room rebuild).
// Writes one short SOL price call for tomorrow to /output/entry.txt.
// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Live levels behind this call (CoinGecko, 5 Dec 2026 ~09:52 WIB):
// SOL $55.29, -18.6% in 24h, 24h low $53.49 / high $68.87;
// BTC $43,507, -16.1% in 24h — a market-wide capitulation flush,
// not a SOL-specific breakdown. SOL already bounced off its $53.49 low.
const CALL_TEXT =
  "SOL lands at $58\u2013$60 tomorrow: today's -18.6% flush to the $53.49 low " +
  "was market-wide capitulation \u2014 BTC fell 16.1% too \u2014 that exhausted " +
  "sellers, so an oversold bounce off $53.50 support reclaims $58. " +
  "Invalid if SOL breaks below $53.";

function repoRootDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return resolve(fromEnv);
  return "/output";
}

function main(): void {
  void repoRootDir();
  const chars = [...CALL_TEXT].length;
  if (chars < 1 || chars > 300) {
    throw new Error(`entry.txt must be 1-300 chars, got ${chars}`);
  }
  // Split only on a terminator followed by whitespace, so decimal
  // points inside prices (53.49, 18.6%) never count as sentence ends.
  const sentences = CALL_TEXT.split(/(?<=[.!?])\s+/).filter(
    (part) => part.trim().length > 0,
  );
  if (sentences.length > 2) {
    throw new Error(`entry must be one or two sentences, got ${sentences.length}`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, CALL_TEXT, "utf8");
  chmodSync(target, 0o644);
  console.log(`wrote ${target} (${chars} chars, ${sentences.length} sentences)`);
}

main();
