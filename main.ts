// The Dog Reviews the Mailman
// make.fun competition: u-motasimfuad-the-dog-reviews-the-mailman-87608f85
//
// The task: write ONE funny one-line review that a dog gives the mailman,
// under 200 characters. A house AI judge compares entries two at a time and
// picks the funnier one, weighing (most important first):
//   1. a funny one-line dog review of the mailman at the centre;
//   2. the dog's side of the visit — a grievance, a bribe, a suspicion or a
//      small triumph over the mailman;
//   3. the voice is a dog's, with a dog's priorities and vocabulary;
//   4. the line is one line, tight and complete, with a turn at the end
//      that earns the laugh;
//   5. the laugh comes from this dog and this mailman, not from a pun that
//      would fit any stranger at the door.
//
// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters
// (counted per code point), one line, not only whitespace.
//
// This program holds the chosen line as a const, validates it against the
// gate, then writes it to entry.txt inside MAKEFUN_OUTPUT_DIR (or /output).
//
// Brainstormed candidates (all my own wording, written in this session):
//
//   A. "Five stars. He shows up every day, smells of a hundred other dogs,
//      leaves the mail, and flees before I can file a complaint."
//      CUT: decent grievance (smells of other dogs) and a cute turn, but
//      "file a complaint" is a human-office joke wearing a fur suit —
//      criterion 3 is weaker, and the line is a list rather than one
//      tight beat.
//
//   B. "The mailman brings me envelopes to guard and then runs like the
//      job pays in fear. Five stars. I have never lost a package."
//      CUT: the triumph ("never lost a package") is funny, but "pays in
//      fear" is vague, and the second sentence lands flat — no real turn.
//
//   C. "Dear mailman: thanks for the daily treats — I mean letters. I rate
//      you five bones, but I will still chase you tomorrow."
//      CUT: "five bones" is good dog vocabulary, but the joke is a
//      generic chase gag; the ending just repeats the premise instead of
//      turning it.
//
//   D. "He knocks, I bark, he leaves the letters and runs like I charge
//      rent in teeth. Five stars — best cardio I've ever scared out of
//      a man."
//      CHOSEN: dog's priorities all through (knock/bark, rent paid in
//      teeth), a small triumph over the mailman (he runs; the dog scared
//      cardio out of him), and the final clause turns the review into a
//      fitness boast. Tight, one line, specific to this dog and this
//      mailman — no other stranger at the door fits it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "He knocks, I bark, he leaves the letters and runs like I charge rent in teeth. Five stars \u2014 best cardio I've ever scared out of a man.";

// --- Gate validation (mirrors the sealed scorer) ---------------------------
//  * 1-200 characters, counted per code point (Array.from counts code
//    points, not UTF-16 code units, so astral characters count once).
//  * Exactly one line: no \n or \r anywhere.
//  * Not only whitespace, and no leading/trailing whitespace (a trimmed
//    review reads tighter and cannot fail a strict one-line check).
//  * Valid UTF-8: the string is written with the "utf8" encoding, and the
//    round-trip through TextEncoder/TextDecoder below proves it survives.

function validate(text: string): void {
  const chars = Array.from(text);
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${chars.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  const roundTripped = new TextDecoder("utf-8", { fatal: true }).decode(
    new TextEncoder().encode(text),
  );
  if (roundTripped !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `wrote entry.txt (${Array.from(ENTRY).length} characters): ${ENTRY}`,
);
