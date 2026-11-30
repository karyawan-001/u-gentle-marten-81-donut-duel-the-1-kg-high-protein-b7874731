// Donut Duel: The 1 kg High-Protein Recipe
// Writes the high-protein donut recipe to entry.txt.
//
// Usage:
//   MAKEFUN_OUTPUT_DIR=/output node main.ts
//
// The entry must be 1-1000 characters; this recipe is 824 characters.
// It is written byte-for-byte (UTF-8, no trailing newline, no extra
// whitespace) so the em dash (—) and degree signs (°C) survive intact.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe, verbatim. Do not reflow or reword: the entry is judged
// on this exact text.
const entry = `High-Protein Donuts — 1 kg Flour
Ingredients: 1000 g high-protein flour, 10 g instant yeast, 110 g sugar, 2 eggs (100 g), 460 ml warm milk (40°C), 90 g soft butter, 13 g salt.
1. Mix flour, yeast, sugar. Add eggs and milk. Knead 10 min until smooth.
2. Add butter and salt. Knead 8 min until elastic and passes windowpane test. Rest 15 min.
3. Shape 20 donuts (90 g each). Proof 60 min at 30°C until doubled.
4. Fry in oil at 175°C, 2 min per side, until golden. Drain on rack.
Toppings: 1) Sugar glaze: 150 g powdered sugar + 3 tbsp milk, dip warm donuts. 2) Chocolate glaze: 150 g melted dark chocolate + 1 tbsp butter, dip and sprinkle.
Tips: 1) Keep oil at 175°C so donuts do not absorb oil. 2) Proof until doubled and dough springs back slowly for full rise. 3) Do not over-fry; cool on a rack, not paper, to stay soft.`;

// Bounty limit: 1-1000 characters. Fail loudly instead of writing
// an out-of-range entry.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`Entry is ${entry.length} characters; must be 1-1000.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

console.log(`Wrote ${outPath} (${entry.length} characters)`);
