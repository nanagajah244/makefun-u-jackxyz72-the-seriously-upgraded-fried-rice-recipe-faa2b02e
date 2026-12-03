import { mkdirSync, writeFileSync } from "node:fs";

// The Seriously Upgraded Fried Rice Recipe — make.fun program/v1 entry.
// Writes one complete fried rice recipe as UTF-8 text to /output/entry.txt.
// The recipe's upgrade: chilli crisp folded through brown butter, finished
// with a 60-second "wok-kiss" that chars the grains — five steps, each with
// its own heat level and time, so a first-time cook never has to guess.
// Deterministic: the same text on every run, no randomness, no network,
// no input files.
// Entry: 981 UTF-8 characters, 995 bytes — inside the 1–1000 gate.
const ENTRY = `SMOKY CHILLI-CRISP BUTTER FRIED RICE: brown butter, chilli crisp, a 60-sec wok-kiss.
2 cups day-old rice. Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar. Protein: 120g chicken thigh, diced. Veg: 70g carrot, 60g sweetcorn. Egg: 2, beaten. Aromatics: 3 garlic cloves, 1 tbsp ginger, 3 spring onions, 1 tbsp chilli crisp.
1. Wok on highest heat 1 min; add 1 tbsp oil.
2. Chicken in, 2 min till golden; push aside.
3. Egg in, scramble 30 sec; garlic, ginger, carrot, sweetcorn, 1 min.
4. Rice in; press flat, leave 60 sec untouched — the wok-kiss — then toss with sauce, 2 min on high.
5. Off heat; fold in 1 tbsp butter — leftover heat browns it in 30 sec — chilli crisp, spring onions.
Variations: swap chicken for prawns; add 1 tsp gochujang to the sauce.
Tips: 1. Day-old rice only — warm rice steams and clumps. 2. Don't crowd the wok — small batches fry, a crowd steams. 3. Don't stir during the kiss — smoke is flavour, not burning.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
