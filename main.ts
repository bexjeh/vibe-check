import fs from "node:fs";
import path from "node:path";

// Vibe Check entry: one line, one sentence, about this very repo.
const LINE = "A lone TypeScript file writes a single sentence about itself and calls it a codebase, like a hermit leaving a five-star review of his own cave.";

// Deterministic by design: the same line on every run, no randomness, no I/O beyond the single write.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
