import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "BTC $104,275 on Friday, Dec 18: quarterly options expiry pins price near max pain as dealer gamma hedging in thin holiday liquidity mutes breakouts.";

function validateLine(candidate: string): number {
  const characterCount = [...candidate].length;
  if (!candidate) {
    throw new Error("entry line must not be empty");
  }
  if (characterCount > 160) {
    throw new Error(`entry line exceeds 160 characters: ${characterCount}`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (candidate !== candidate.trim()) {
    throw new Error("entry line must not have leading or trailing spaces");
  }
  return characterCount;
}

const characterCount = validateLine(line);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(`${characterCount} characters`);
console.log(line);
console.log(`Wrote ${outputPath}`);
