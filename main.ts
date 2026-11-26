// One Star, Written in Sap — entry for the make.fun bounty
// u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4.
//
// A single one-line 1-star review, written in the voice of a houseplant
// about the human who owns it. The program writes the review to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and checks
// it against the gate: UTF-8 text, 1 to 279 characters, not only
// whitespace, a single line.
//
// The review: the plant's grievance is drowning. Its owner waters it
// only when his ex texts, so the watering schedule is set by a woman who
// left in March — and the owner calls the whole thing self-care Sunday.
// Node 22, standard library only, no network, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: my owner waters me only when his ex texts, so I drown on a schedule set by a woman who left in March — and he calls the whole thing self-care Sunday.";

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  // Create the output directory if it is missing; never remove it.
  mkdirSync(outDir, { recursive: true });

  const text = REVIEW.trim();
  if (text.length < 1 || text.length > 279) {
    throw new Error(`entry is ${text.length} characters, must be 1-279`);
  }
  if (/\n/.test(text)) {
    throw new Error("entry must be a single line");
  }

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} characters)`);
}

main();
