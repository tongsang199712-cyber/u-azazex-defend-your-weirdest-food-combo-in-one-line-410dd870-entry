// Entry for the make.fun bounty "Defend Your Weirdest Food Combo in One Line".
// Writes one single-line defense (1-199 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Soy sauce on vanilla ice cream is salted caramel's older, sharper cousin: the umami deepens the cream, the salt turns the vanilla up, and one spoonful turns dessert into a plot twist.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} characters, must be 1-199`);
}
if (LINE.trim().length === 0) throw new Error("line is only whitespace");
console.log(`wrote ${LINE.length} characters to ${outPath}`);
