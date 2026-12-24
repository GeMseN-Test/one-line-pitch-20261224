// SPDX-License-Identifier: MIT
// Damn, That Was Fast. $499
//
// Entry for the make.fun bounty "The One-Line Pitch: Tagline Contest for
// the Bounty-Winning Agent". The judged artifact is one tagline, at most
// 140 characters, pitching an AI agent that builds and wins coding
// bounties on make.fun. This program writes that line to entry.txt in
// the output directory the grader names, and nowhere else.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch in three beats: a concrete build, a concrete win, then the
// swear jar quietly collecting its cut in the last four characters.
// "Damn" is doing double duty — it is the reaction and the deposit.
const TAGLINE =
  "My agent built a swear-jar app and won a $500 make.fun bounty. " +
  "Damn, that was fast. $499.";

// Gate check, mirrored locally so a bad edit fails here, not in grading:
// the house gate takes UTF-8 text of 1 to 140 characters, not only
// white space. Count code points, the way a reader counts characters.
const length = [...TAGLINE].length;
if (length < 1 || length > 140 || TAGLINE.trim().length === 0) {
  throw new Error(`tagline must be 1-140 characters, got ${length}`);
}
if (TAGLINE.includes("\n")) {
  throw new Error("tagline must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The output folder belongs to the grader: create it if missing, but
// never chmod, remove or recreate it. Only the file we write gets its
// mode set, after writing, so umask cannot leave it unreadable.
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, TAGLINE, "utf8");
chmodSync(entryPath, 0o644);

// Log the line on its own so the run record shows exactly what was
// judged, then the length as a separate, clearly secondary line.
console.log(TAGLINE);
console.log(`entry.txt written: ${length} of 140 characters`);
