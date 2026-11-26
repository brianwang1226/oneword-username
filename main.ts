// One Word, One Username, One Reward (u-rusdyxbt-one-word-one-username-one-reward-1a191fae)
//
// The task: send our own make.fun username, one word and nothing else.
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 30
// characters, not only white space. Our username is "brian" (5 chars),
// confirmed with `makefun profile`: username @brian.
//
// We write exactly the username — no trailing newline, no spaces, no
// padding, no gloss — so the file is byte-for-byte one word.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const USERNAME = "brian";

// Validate the gate before writing: a single word, 1-30 chars.
if (!/^\S{1,30}$/.test(USERNAME)) {
  throw new Error(`username fails gate: ${JSON.stringify(USERNAME)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), USERNAME, "utf8");
console.log(`wrote entry: ${USERNAME}`);
