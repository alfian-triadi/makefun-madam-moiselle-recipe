import { mkdirSync, writeFileSync } from "node:fs";

// Original inspired-by recreation from public notes; not the proprietary formula.
// Gate (RULES.txt): /output/entry.txt must be UTF-8, 1-280 characters.
const entry =
  "Madam Moiselle-inspired 30ml:drops base>heart>top patchouli8 white musk10 vanilla6 vetiver4 tonka5 opoponax4;Turkish rose12 jasmine8 ylang-ylang6 mimosa5;bergamot12 orange10 mandarin8 orange blossom6.+25.5ml 96% alcohol;macerate dark 3wk,shake daily.Patch-test;obey IFRA;flammable";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1-280`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
