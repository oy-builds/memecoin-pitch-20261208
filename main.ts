// One-Line Memecoin Pitch — writes a single funny memecoin pitch to entry.txt.
// The pitch is a plain string: the program's whole job is to emit it, byte-stable.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Final pitch: MicrowaveCoin. The joke is the coin taking itself seriously —
// a kitchen appliance that beeps at 3 a.m. and heats nothing evenly, pitched
// with a straight face as the most reliable thing you own, with a slogan hook
// ("buy the beep") that travels with the name.
const PITCH =
  "MicrowaveCoin ($BEEP): it beeps at 3 a.m., heats nothing evenly, and is still the most reliable thing in your kitchen — buy the beep.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, PITCH, "utf8");
console.log(`Wrote ${PITCH.length} chars to ${outputPath}`);
