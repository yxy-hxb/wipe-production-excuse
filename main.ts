import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse a developer blurts the instant after wiping the production
// database. Original line, written for this competition.
const LINE =
  "Wait, if I deleted the whole database, technically we're GDPR compliant now, right?";

// Guard the competition contract: a single line of 1-140 characters,
// not only whitespace.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE.trim().length === 0
) {
  throw new Error(
    `entry line must be a single line of 1-140 characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
