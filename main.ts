import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Believable beats exotic: admit the real, vain reason instead of blaming
// traffic nobody believes in anymore.
const apology = "Sorry I'm late";
const confession = "I actually left on time, then went back for one";
const reason = "because I look much better arriving with a story";

const excuse = `${apology} — ${confession} ${reason}.`;
const size = [...excuse].length;
if (size > 140) throw new Error(`excuse is ${size} chars, cap is 140`);

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
  chmodSync("/output/entry.txt", 0o644);
} catch {
  writeFileSync("./entry.txt", excuse + "\n", "utf8");
  chmodSync("./entry.txt", 0o644);
}
console.log(`${excuse} (${size}/140)`);
