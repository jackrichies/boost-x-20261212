// Boost X daily edition of 12 December 2026 (boost-x-daily-20261212-2000).
// Run log: prep build — copies the post list through unchanged; the live
// quote-post addresses replace the placeholder before submission.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const destinationPath = join(outputDir, "POSTS.json");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, destinationPath);
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`Could not copy POSTS.json from ${sourcePath} to ${destinationPath}: ${detail}`);
  process.exit(1);
}
