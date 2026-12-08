// One Bold Line: Crypto and AI Predictions for 2027
// Entry for the make.fun bounty
// u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e ($2 prize).
//
// main.ts writes exactly one line — a single bold, checkable prediction
// for crypto and AI in 2027 — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output, the mount the grader provides).
// Run: node main.ts   (Node 22.18+ runs this TypeScript as-is.)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction: one thesis, one date, one number, one mechanism.
// Checkable at the end of 2027: did an AI agent, acting on its own,
// move $1 billion of crypto in a single day — and could no human
// explain a single trade it made?
const PREDICTION =
  "By October 2027, an AI agent will move $1 billion of crypto in a single day on its own — and no human will be able to explain a single trade it made.";

// The gate allows 1–200 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of writing an entry the gate would refuse.
if (PREDICTION.length < 1 || PREDICTION.length > 200 || !PREDICTION.trim()) {
  throw new Error(`Prediction is ${PREDICTION.length} chars; gate requires 1–200.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PREDICTION, "utf8");
