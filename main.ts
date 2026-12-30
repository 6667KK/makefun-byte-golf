import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const bytes = readFileSync(input + "/" + name);
for (let i = 0; i < bytes.length; i++) {
  const byte = bytes[i];
  if ((byte | 32) > 96 && (byte | 32) < 123) bytes[i] = byte ^ 32;
}
writeFileSync(output + "/" + name.replace(".in", ".out"), bytes);
