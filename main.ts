import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping.
//
// Told from the router's side of the story: 47 devices all chose
// the same moment to update, the microwave is shouting over the
// same frequency, and even network hardware deserves a break.
const apology =
  "I dropped because 47 devices asked for updates at once and the microwave started screaming in my frequency; even routers need a union break.";

const budget = 200; // characters allowed by the gate
const used = [...apology].length;

if (used < 1 || used > budget) {
  throw new Error(`apology uses ${used} chars, budget is ${budget}`);
}

if (apology.includes("\n") || apology.includes("\r")) {
  throw new Error("the excuse has to fit on one line");
}

mkdirSync("/output", { recursive: true });
const path = "/output/entry.txt";
writeFileSync(path, apology, "utf8");

// Final guard: re-read the file and insist it matches the string
// above exactly before this run counts as successful.
const check = readFileSync(path, "utf8");
if (check !== apology) {
  throw new Error("entry.txt is not the apology from source");
}
if (!check.endsWith("union break.")) {
  // The closing punchline should survive the round trip intact.
  throw new Error("entry.txt lost its closing punchline");
}

console.log(`${used}/${budget} chars written to ${path}`);
console.log(apology);
