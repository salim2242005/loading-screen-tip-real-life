// One loading screen tip for surviving everyday adult life.
// The whole entry is this single sentence: second person, fake-helpful,
// and one clean turn at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a first draft: "overnight" keeps the loading-screen voice,
// and "probably permanent" is the turn the whole line is built to land.
const tip =
  "Tip: after thirty, your body installs updates overnight, and the patch notes just say 'knee, probably permanent.'";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tip + "\n", "utf8");
