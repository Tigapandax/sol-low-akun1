import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const ENTRY = `$57.40 — SOL sits on the $60 shelf with thin bids; one BTC dip to $46.5K sweeps the low into the $57.4 demand pocket before buyers defend it.`;

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) throw new Error(`gate chars ${chars}`);
  if (!text.trim()) throw new Error("gate whitespace");
  if (text !== text.trim()) throw new Error("gate trim");
  if (!/^\$57\.40\b/.test(text)) throw new Error("missing price call");
  if (!text.includes("SOL")) throw new Error("missing SOL");
  if (!text.includes("$60")) throw new Error("missing level");
}

function selfTest(): void {
  const bad = ["", "   ", "x".repeat(181), "SOL goes down maybe"];
  for (const b of bad) {
    let threw = false;
    try { validate(b); } catch { threw = true; }
    if (!threw) throw new Error("selfTest bad case passed");
  }
  validate(ENTRY);
}

selfTest();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${[...ENTRY].length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
