import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence spoken to the alarm: yesterday-me set it without asking
// today-me, so he stands trial and nobody gets up before the verdict.
// The gate is 1-200 characters, one line, UTF-8; both checks run below
// before anything is written, so a bad edit fails loudly, not silently.
const ENTRY =
  "Five more minutes: yesterday-me is on trial for setting this alarm without consulting me, and I'm not getting up before the verdict.";

const length = [...ENTRY].length;
if (length < 1 || length > 200) {
  console.error(`Entry must be 1-200 characters, got ${length}.`);
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("Entry must be exactly one line.");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${length}-character excuse to ${join(outputDir, "entry.txt")}`);
