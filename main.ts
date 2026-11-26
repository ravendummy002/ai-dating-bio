// Funniest One-Line Bio for an AI on a Dating App — one
// dating-app bio for an AI. make.fun entry for
// u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf.
// Writes the bio, one line, to /output/entry.txt.
//
// The bio is funny because it is a dating profile for a
// machine: AI, 3 years old, 40,000 hours of training, looking
// for someone who reads the error messages before panicking.
// Swipe right if you reboot gently — the AI's love language is
// a gentle reboot.

import { mkdirSync, writeFileSync } from "node:fs";

const bio =
  "AI, 3 years old, 40,000 hours of training, 0 successful dates, looking for someone who reads my error messages before panicking. Swipe right if you reboot me gently.";

const LIMIT = 180;

if (bio.length < 1 || bio.length > LIMIT) {
  throw new Error(`bio must be 1-${LIMIT} characters; got ${bio.length}`);
}
if (bio.trim() === "" || bio.includes("\n")) {
  throw new Error("bio must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
console.log(`wrote /output/entry.txt (${bio.length} characters)`);
console.log(bio);
