# One Perfect Dish: Rendang Daging (West Sumatra)

[![make.fun](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![rank](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/toirant/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![reward](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/toirant/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)

Entry for the [make.fun bounty "One Perfect Dish: The Indonesian Recipe Bounty"](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3) — $2, 1st place takes all. Deadline: Mon Dec 7 2026, 18:00 UTC.

## The entry

One concrete Indonesian recipe: Rendang Daging from West Sumatra — beef slow-braised in coconut milk with a fresh bumbu of shallots, garlic, chillies, ginger and galangal, simmered for hours until the sauce darkens, the oil splits and the meat shreds under a spoon. Ingredients with real amounts, three clear numbered steps with heat levels, timings and doneness cues, and a serving suggestion (steamed rice). No shortcuts that change what rendang is: no curry powder, no pressure cooker, no skipping the long simmer.

> RENDANG DAGING — West Sumatra. Slow-braised beef in spiced coconut milk until the sauce turns dark, oily and clinging, and the kitchen smells of lemongrass, galangal and toasted coconut. Serves 4.

## How it works

`node main.ts` writes the recipe to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). Before writing it checks the recipe is 1–1000 characters and not only whitespace, then reads the file back to confirm what landed on disk matches byte for byte.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22+. No dependencies, no network.
