import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line, No Mercy: Roast Your Wi-Fi.
// One line, 100 characters: full bars, zero internet — a five-star
// restaurant that serves nothing but the menu.
const LINE =
  "My Wi-Fi shows full bars and zero internet, a five-star restaurant that serves nothing but the menu.";

// The gate allows 1..180 characters of non-whitespace UTF-8 text, and
// the entry must be a single line. Refuse to write anything outside
// that range rather than ship an entry the gate would score 0.
if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line must be one line of 1-180 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back what was written: the grade is decided by the file on disk,
// so refuse to finish silently if the write did not land byte for byte.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the entry line after writing");
}
