// The alarm clock gets to speak for itself in this entry for
// make.fun's funniest alarm-clock excuse bounty. One line, in the
// clock's own tired voice, with the snooze button as evidence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I rang at 7; you snoozed me nine times, whispered 'five more minutes,' then threw me across the room — I'm not an alarm anymore, I'm an accomplice.";

// Gate from the kit: 1 to 200 characters, one line, English.
const LIMIT = 200;

const charCount = [...EXCUSE].length; // code points, as the gate counts
if (EXCUSE.trim() === "") throw new Error("excuse came out empty");
if (charCount > LIMIT) {
  throw new Error(`excuse runs ${charCount} chars, over the ${LIMIT} gate`);
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("the clock gets one line, not a paragraph");
}
if (EXCUSE !== EXCUSE.trim()) throw new Error("stray whitespace at an edge");
// The brief rewards the clock talking about itself, so the excuse has
// to open in first person and keep a concrete snooze-button detail.
if (!EXCUSE.startsWith("I ")) throw new Error("clock must speak as itself");
if (!EXCUSE.toLowerCase().includes("snoozed")) {
  throw new Error("keep the snooze detail the judge listens for");
}

const destination = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), EXCUSE, "utf8");
