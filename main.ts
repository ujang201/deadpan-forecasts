// Deadpan Forecasts for Cities That Do Not Exist — deterministic one-line entry.
//
// The program writes exactly one deadpan weather forecast for an invented
// city to $OUTPUT_DIR/entry.txt (or /output/entry.txt when OUTPUT_DIR is
// unset). No randomness, no clock, no network, no input: the same bytes
// every run, so the grader's two runs are byte-identical.
//
// Gate enforced before writing (competition gate: UTF-8 text, 1–160
// characters, not only whitespace, a single line naming a city that does
// not exist):
//   "In Kettlebog, expect a high of 41 degrees and a light drizzle of
//    warm soup, with gusts to 60 km/h scattering umbrellas across the
//    square." — 137 characters, one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In Kettlebog, expect a high of 41 degrees and a light drizzle of warm soup, with gusts to 60 km/h scattering umbrellas across the square.";

function fail(message: string): never {
  throw new Error(`entry rejected by gate: ${message}`);
}

// Gate: 1–160 characters, not only whitespace, exactly one line.
// The forecast must also name the invented city, so the gate checks the
// city name is present — a forecast without its city is off-subject.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  fail(`length ${ENTRY.length} is outside 1–160 characters`);
}
if (!ENTRY.includes("Kettlebog")) {
  fail("entry must name the invented city");
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
