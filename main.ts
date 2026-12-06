// One Perfect Dish: The Indonesian Recipe Bounty
// Entry: Rendang Daging (West Sumatra) — a slow-braised beef rendang,
// written to /output/entry.txt (or $OUTPUT_DIR/entry.txt when set).
// The gate requires UTF-8 text of 1 to 1000 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "RENDANG DAGING — West Sumatra",
  "Slow-braised beef in spiced coconut milk until the sauce turns dark, oily and clinging, and the kitchen smells of lemongrass, galangal and toasted coconut. Serves 4.",
  "",
  "Ingredients: 600 g beef chuck, cubed; 400 ml coconut milk; 2 lemongrass stalks, bruised; 3 kaffir lime leaves; 1 turmeric leaf; 2 tbsp tamarind water; salt.",
  "Bumbu (blend smooth): 8 shallots, 5 garlic cloves, 3 red chillies, 2 cm ginger, 2 cm galangal, 1 tsp ground coriander, 1/2 tsp cumin.",
  "",
  "1. Simmer coconut milk, bumbu, lemongrass and leaves for 10 minutes on medium heat until fragrant and the oil splits.",
  "2. Add beef, tamarind and salt; keep at the barest simmer for 2.5–3 hours, stirring now and then, until the sauce darkens and coats the meat.",
  "3. Rest 10 minutes. Serve with steamed rice — the beef shreds under a spoon, rich, spicy and deeply savoury.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe is ${RECIPE.length} characters; the gate needs 1–1000.`);
}
if (!RECIPE.trim()) {
  throw new Error("Recipe must not be only whitespace.");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");

// Read back and confirm what landed on disk matches byte for byte.
const written = readFileSync(outPath, "utf8");
if (written !== RECIPE) {
  throw new Error("Read-back mismatch: entry.txt does not match the recipe.");
}
console.log(`Wrote ${RECIPE.length} characters to ${outPath}`);
