import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputFile = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + inputFile, "utf8");

const lines = text.split("\n");
if (text === "" || text.endsWith("\n")) {
  lines.pop();
}

const reversedLines = lines.map((line) => [...line].reverse().join(""));
let output = "";
if (reversedLines.length > 0) {
  output = reversedLines.join("\n") + "\n";
}

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputDirectory + "/" + inputFile.replace(/\.in$/, ".out"), output);
