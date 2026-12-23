import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 180;

// Final: consensus upgrade (chili crisp fried egg), fried IN the oil
// rather than spooned on top; sensory verbs only, no measured amounts
// (rule 21: sensory field, not a recipe card), short payoff ending.
const ENTRY =
  "Fry one egg in chili crisp until the edges shatter into lacy, crackling crunch; spoon the garlicky sediment over the jammy, molten yolk. Heat, salt, crunch, gold.";

function check(text: string): number {
  const length = [...text].length;
  if (length === 0) throw new Error("entry is empty");
  if (length > LIMIT) throw new Error(`entry is ${length} chars, limit ${LIMIT}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be one line");
  if (text.trim() !== text) throw new Error("entry has edge whitespace");
  if (/https?:|www\.|#/.test(text)) throw new Error("entry must have no URLs or hashtags");
  return length;
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || join(here, "output");
const length = check(ENTRY);
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${length}/${LIMIT} characters`);
