import { writeFileSync, mkdirSync } from "node:fs";

// snollygoster (noun): a shrewd, unprincipled person —
// one word an ex would use to describe you.
const word = "snollygoster";
if (/\s/.test(word) || word.length === 0 || word.length > 100) {
  throw new Error("entry must be a single word of 1-100 characters");
}
const outDir = "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, word + "\n");
console.log(word);
