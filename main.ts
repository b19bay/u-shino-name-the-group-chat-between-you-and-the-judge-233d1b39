// Name the Group Chat Between You and the Judge — make.fun entry
// Writes one group-chat name to /output/entry.txt.
// Angle: the name is the dynamic itself — the author waits while the
// judge types, and the typing has lasted three days. It reads like a
// name someone actually set at 2 a.m., and the joke lands on first read.
// No stock AI gag, no meme template — just the working relationship, named.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line = "The Judge Is Typing... (It Has Been Three Days)";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
