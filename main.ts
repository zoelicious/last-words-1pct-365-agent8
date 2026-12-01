// Last Words at 1 Percent — the phone's farewell, written verbatim.
// One fixed line, no randomness, no clock, no network: every run writes
// exactly the same bytes to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
const farewell =
  "Bury me somewhere warm, recycle me properly, and whatever you do, don't let the new phone see how you treated me. Final words at 1%.";

mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), farewell, "utf8");
