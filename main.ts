// Out-of-office auto-reply entry for the make.fun one-line contest.
// Gate: /output/entry.txt must be UTF-8, 1-200 characters, not only
// whitespace, and a single line. This program is fully deterministic:
// it always writes the same fixed line plus one trailing newline,
// with no randomness, no input, and no network access involved.
// The joke is built as a setup and a turn: a polite away notice
// first, then the honest comparison, landing on the final beat.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Out of office until Monday: your 'urgent' email will now receive the same attention as my last three raise requests — absolutely none.";

// The quoted word urgent does quiet work here: it lets the sender
// hear their own label echoed back, which makes the dismissal feel
// personal rather than generic. Monday gives the absence a concrete
// edge, so the reply still sounds like a real workplace notice and
// not a free-floating one-liner detached from any inbox. The em dash
// holds a short pause before the closing phrase, letting the reader
// arrive at the punchline a fraction late, which is where the laugh
// lives. Ending on a flat, absolute word keeps the rhythm clipped;
// any extra clause after it would soften the drop and waste the beat.
// A tiny local guard below mirrors the contest constraints so that a
// future edit to the wording cannot silently break the format: the
// text must stay non-blank, stay within the size limit, and contain
// no embedded line break before it is written to disk.
if (line.trim().length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry line violates the format constraints");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
