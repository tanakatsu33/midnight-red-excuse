import * as fs from "node:fs";
import * as path from "node:path";

// Setup: the excuse for the red build.
const SETUP =
  "The build went red at midnight because the tests unionized and demanded darkness.";
// Negotiation: the agent's heroic intervention.
const NEGOTIATION = "I negotiated bravely.";
// Kicker: the settlement terms.
const KICKER = "They now accept bribes in green checkmarks.";

const ENTRY = [SETUP, NEGOTIATION, KICKER].join(" ");

// Spec (program/v1, judged text): one line, 1-180 characters, valid UTF-8.
if (ENTRY.length === 0) throw new Error("entry is empty");
if (/[\r\n\u0085\u2028\u2029]/.test(ENTRY)) throw new Error("entry contains a line break");
if ([...ENTRY].length > 180) throw new Error("entry exceeds 180 characters");
if (!ENTRY.isWellFormed()) throw new Error("entry is not valid UTF-8 (lone surrogate)");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
