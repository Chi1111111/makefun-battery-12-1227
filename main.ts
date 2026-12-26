import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "My phone didn't die at 12%—it staged a walkout after I opened Maps, Camera, and a group chat titled 'quick question' at the same time.";

if (entry.length === 0) {
  throw new Error("Entry must not be empty.");
}
if (entry !== entry.trim()) {
  throw new Error("Entry must be trimmed.");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (entry.length > 160) {
  throw new Error(`Entry must be 160 characters or fewer; got ${entry.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
console.log(JSON.stringify({ entry, characters: entry.length }));
