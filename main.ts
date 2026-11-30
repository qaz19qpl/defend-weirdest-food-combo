// Defend Your Weirdest Food Combo in One Line — one line, written to /output/entry.txt.
// Deterministic: same line on every run.
//
// The line: "Pickles in a milkshake: the brine cuts the sweet, the crunch wakes up the cream, and every sip tastes like a dare you already won."
// Why this one: it names the pairing and argues it three ways — flavor contrast
// (brine cuts sweet), texture (crunch wakes up cream), and nerve (a dare already
// won) — a tight, vivid single sentence at 130 characters.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Pickles in a milkshake: the brine cuts the sweet, the crunch wakes up the cream, and every sip tastes like a dare you already won.";

// Gate: entry must be UTF-8 text of 1 to 199 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`Line length ${LINE.length} is outside 1-199 characters.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length}-character line to /output/entry.txt`);
