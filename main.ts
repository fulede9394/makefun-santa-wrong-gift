// Santa's apology, built from interchangeable template parts: greeting,
// mix-up, alibi, and the elves taking the fall.
import { mkdirSync, writeFileSync } from "node:fs";

const parts = {
  greeting: "Ho ho ho — sorry, kiddo:",
  mixup: "your brother's list said 'pony' and yours said 'piano,'",
  alibi: "and at 3 a.m. over Ohio those looked identical.",
  fallout: "The elves have been docked cocoa.",
};

const entry = [parts.greeting, parts.mixup, parts.alibi, parts.fallout].join(" ");
if (entry.length > 200) throw new Error(`entry too long: ${entry.length}`);
if (!entry.startsWith("Ho ho ho")) throw new Error("Santa must sound like Santa");
if (!entry.includes("elves")) throw new Error("someone must take the fall");

try {
  writeFileSync("/output/entry.txt", entry + "\n");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry + "\n");
}
console.log(entry);
console.log(`chars: ${entry.length}`);
