import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const text = "BTC pushes toward $49,500 tomorrow as shorts cover into a thin holiday book after a 21% weekly washout and spot ETF outflows stall; the call dies on an hourly close below $45,800.";
if (text.length > 400) throw new Error(`entry too long: ${text.length} > 400`);
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
