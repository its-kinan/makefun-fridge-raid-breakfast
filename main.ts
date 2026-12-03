// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein student breakfast recipe
// to /output/entry.txt. Deterministic: fixed text, no network, no clock,
// no randomness. The recipe text is the entry; this program only writes it.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `One-Pan Cheesy Egg & Veg Scramble

Ingredients (1 serving): 2 eggs, 80 g frozen mixed veg, 1 slice bread, 30 g grated cheese, 1 tsp oil or a knob of butter, salt, pepper, a pinch of chilli flakes.

1. Toast the bread in a dry pan over medium heat, 1 minute a side, and set it aside.
2. Heat the oil in the same pan and tip in the frozen veg. Fry 3 minutes until hot and starting to brown.
3. Beat the eggs with a pinch of salt and pepper, pour over the veg, and stir gently until just set, about 2 minutes.
4. Sprinkle the cheese on top, take the pan off the heat, and let it melt for 1 minute.
5. Serve the scramble on the toast with chilli flakes.

About 10 minutes. Roughly 24 g protein per serving.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
