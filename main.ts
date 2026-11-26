// The Internet in One Word — entry program.
// Writes a single word describing the whole internet to entry.txt.
// Node stdlib only; deterministic: the same bytes on every run.
//
// The word: "feral" — the internet is wild, untamed, owned by no one,
// funny the moment you hear it and true the moment you think about it.
// Short enough to land in one beat, surprising enough not to be the
// first word anyone reaches for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "feral";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 30
// characters, not only white space — and the judge's first criterion
// is that the entry is a single word, so refuse anything else here
// rather than ship an invalid entry.
if (WORD.length < 1 || WORD.length > 30) {
  throw new Error(`word must be 1-30 characters, got ${WORD.length}`);
}
if (/\s/.test(WORD)) {
  throw new Error("word must be a single word with no whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(`wrote ${WORD.length}-character entry: ${WORD}`);
