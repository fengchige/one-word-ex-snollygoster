import { writeFileSync, mkdirSync } from "node:fs";

const word = "snollygoster";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word + "\n");



