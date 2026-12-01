// Entry for the make.fun bounty "Defend Your Weirdest Food Combo in One Line".
// Writes one single-line defense (1-199 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Soy sauce on vanilla ice cream is salted caramel's older, sharper cousin: the umami deepens the cream, the salt lifts the vanilla, and one spoonful turns dessert into a plot twist.";

// Validate before writing, so a bad line fails fast and never
// leaves a stale or invalid file behind in the output directory.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} characters, must be 1-199`);
}
if (LINE.trim().length === 0) throw new Error("line is only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no newline characters");
}
// No control characters: a stray byte would change what the judge reads.
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("line must not contain control characters");
}
// No leading or trailing whitespace: padding eats the 199-character
// budget while adding nothing to the defense.
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
console.log(`wrote ${LINE.length} characters to ${outPath}`);
