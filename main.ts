// Entry for "The Solana One-Liner Open" (make.fun).
// One original line pitching Solana to someone who has never used the
// network: money should move like a message, not a letter — and on
// Solana it does. The contrast is the hook (a letter is slow and costs
// a stamp; a message is instant), and the second half names two real
// things the network does well: a payment lands in under a second and
// costs less than a cent. Plain language, no coin, no price, no promised
// return, and short enough to repeat to a friend.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// reads it back to confirm the write, and prints it with its character
// count. The gate is 1-200 characters (the competition's sealed scorer),
// and this entry is 134 characters, so it passes with room to spare.
// Run with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your money should move like a message, not a letter. On Solana it does — a payment lands in under a second and costs less than a cent.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry line");
  }
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
