// Santa's Backup Reindeer — one-line naming contest.
// Writes the introduction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Meet Sir Prancealot, Santa's backup reindeer: benchwarmer, bell-polisher, and emergency sleigh-puller who only flies when Rudolph calls in sick.";
if (line.length > 160) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
