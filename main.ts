import { writeFileSync, mkdirSync } from "node:fs";

// snollygoster (noun): a shrewd, unprincipled person —
// one word an ex would use to describe you.
const word = "snollygoster";
const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

function validateWord(value) {
  if (value.length === 0 || value.length > 100) {
    throw new Error("entry must be a single word of 1-100 characters");
  }
  if (/\s/.test(value)) {
    throw new Error("entry must be a single word of 1-100 characters");
  }
  if (!/^[a-z]+$/.test(value)) {
    throw new Error("entry must contain only lowercase letters");
  }
}

validateWord(word);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, word + "\n");
console.log(word);
