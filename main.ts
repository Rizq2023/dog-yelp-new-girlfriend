// A dog reviews the newest person in the house the only way that
// matters to a dog: what she smells of, what she drops, and whether
// she has learned whose side of the sofa is whose.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "★★★★★ My human's new girlfriend: smells of bacon, drops toast " +
  "crusts, and after two visits she brings them on purpose and waits " +
  "for me to leave my side of the sofa.";

// The gate wants one line of 1-200 characters that is not only
// whitespace, so refuse to write anything that would fail it.
const trimmed = review.trim();
if (trimmed.length === 0) {
  throw new Error("review is only whitespace");
}
if (trimmed.length > 200) {
  throw new Error(`review is ${trimmed.length} characters, gate is 200`);
}
if (/[\r\n]/.test(trimmed)) {
  throw new Error("review must stay on one line");
}

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, trimmed + "\n", "utf8");

// Read the file back and confirm the bytes on disk are the review
// we meant to enter, newline and all.
const written = readFileSync(destination, "utf8");
if (written !== trimmed + "\n") {
  throw new Error("entry.txt does not match the review after writing");
}
