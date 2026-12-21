// Chimney authentication failed since 1823; deliver the apology instead.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(target, { recursive: true });
copyFileSync(join(root, "entry.txt"), join(target, "entry.txt"));
console.log("Ho ho, delivered at last — no verification code required.");
