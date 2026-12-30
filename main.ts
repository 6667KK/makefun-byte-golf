import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"))!;
const bytes = readFileSync(join(inputDir, inputName));

for (let i = 0; i < bytes.length; i++) {
  const b = bytes[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) bytes[i] = b ^ 32;
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, inputName.replace(/\.in$/, ".out")), bytes);
