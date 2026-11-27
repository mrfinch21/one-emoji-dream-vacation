// One Emoji, One Dream Vacation — make.fun entry
// (slug: u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
//
// Writes exactly one emoji to /output/entry.txt: U+1F305 SUNRISE OVER THE
// SEA (🌅) — the sun rising over the ocean.
//
// Why this emoji: the judge picks the entry that most makes a stranger want
// to book the trip, weighing (1) one emoji landing on a dream vacation,
// (2) a vivid postcard at a glance, (3) personal and specific rather than
// generic, (4) a spark of wit or surprise, (5) instant readability across
// cultures and screens. A sunrise over the sea is a beach at dawn — the
// first morning of the trip, waking up to that view. It is a postcard in a
// single glyph, a specific moment (not a generic beach or plane), a fresher
// pick than the obvious 🏖️ / ✈️ / 🌴, and it renders clearly at small size
// everywhere. No trailing newline: the file is exactly the one emoji.
//
// Deterministic, no network, no dependencies, no environment secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single emoji, U+1F305 SUNRISE OVER THE SEA.
const ENTRY = "🌅";

// The kit gate: /output/entry.txt must be UTF-8 text of 1 to 8 characters,
// not only whitespace. One emoji is 1 character; write it byte-exact.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Guard the choice itself: exactly one Unicode code point, and it must be
// an emoji (outside the ASCII range), so a typo can never silently ship a
// word, a digit, or an empty file to the judge.
const codePoints = [...ENTRY];
if (codePoints.length !== 1) {
  throw new Error(`Entry must be exactly one emoji, got ${codePoints.length} characters`);
}
if (codePoints[0].codePointAt(0)! < 0x1f000) {
  throw new Error(`Entry must be an emoji, got U+${codePoints[0].codePointAt(0)!.toString(16)}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");

// Read back and re-check the gate on the bytes the judge will see: 1 to 8
// characters, not only whitespace, exactly the emoji chosen above.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== ENTRY || [...written].length < 1 || [...written].length > 8 || /^\s*$/.test(written)) {
  throw new Error(`Gate check failed on ${OUTPUT_FILE}: ${JSON.stringify(written)}`);
}

console.log(`Wrote entry to ${OUTPUT_FILE}: ${ENTRY}`);
