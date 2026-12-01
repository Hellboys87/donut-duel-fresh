const fs = require("fs");
const path = require("path");

const recipe = `High-Protein Donuts (1 kg flour)
Ingredients: 1000 g high-protein bread flour, 14 g instant yeast, 120 g sugar, 4 eggs (200 g), 300 g milk at 35C, 100 g soft butter, 18 g salt.
Steps: 1) Mix flour, yeast, sugar and salt. Add eggs and milk, stir to a shaggy dough. 2) Knead 12 minutes, add butter, knead 3 more minutes until smooth, elastic and passing a windowpane test. 3) Cover and proof 60 minutes at 28-30C until doubled. 4) Roll to 1 cm thick, cut rings, rest 30 minutes until puffy. 5) Fry in oil at 170C, 90 seconds per side, until golden; don't crowd the pan. Drain on a rack.
Glaze A Vanilla: mix 200 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip warm donuts.
Glaze B Chocolate: mix 150 g melted dark chocolate with 50 g warm cream; dip and let set.
Tips: 1) Not greasy: keep oil at 170C; too cool soaks oil, too hot burns. 2) Rise fully: use fresh yeast, proof warm and draft-free until doubled. 3) Stay soft: do not add extra flour, knead until elastic, and store airtight once cool.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), recipe, "utf8");
