import { writeFileSync, mkdirSync } from "node:fs";

// snollygoster (noun): a shrewd, unprincipled person —
// one word an ex would use to describe you.
const word = "snollygoster";
const outDir = "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, word + "\n");
