// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single-line, one-star review of Planet Earth to
// /output/entry.txt, where the sealed scorer reads it.
import { mkdirSync, writeFileSync } from "node:fs";

// The review itself: one line, under 160 characters, a one-star
// verdict on the whole planet — pretty pictures, bad plumbing,
// broken heating, and a checkout policy nobody agreed to.
const REVIEW =
  "★☆☆☆☆ Lovely photos, awful stay: 71% of the planet is water you can't drink, the heating's been stuck on since 1998, and checkout is death.";

// The gate only accepts 1 to 159 characters of non-blank UTF-8 text,
// on a single line. Refuse to write anything that breaks that,
// rather than shipping an entry the scorer throws out.
const LIMIT = 160;

if (REVIEW.length === 0 || REVIEW.length >= LIMIT) {
  throw new Error(`review is ${REVIEW.length} chars, must be 1-159`);
}
if (REVIEW.trim().length === 0 || REVIEW.includes("\n")) {
  throw new Error("review must be one non-blank line");
}

// Write exactly the line — no trailing newline, so the file holds
// precisely the characters the gate counts.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
