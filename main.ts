import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BTC $104,275 on Friday, Dec 18: quarterly options expiry pins price near max pain as dealer gamma hedging in thin holiday liquidity mutes breakouts.";

if (!line) {
  throw new Error("entry line must not be empty");
}
if ([...line].length > 160) {
  throw new Error(`entry line exceeds 160 characters: ${[...line].length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("entry line must not have leading or trailing spaces");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`${[...line].length} characters`);
console.log(line);
