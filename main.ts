import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original four-line game pitch, written as plain text to entry.txt.
// Deterministic: no network, no clock, no randomness.
const PITCH = [
  "Humtide",
  "You are the moon's new intern, and the tide only obeys you when you hum the right note.",
  "In the first 30 seconds you hum to raise the tide, lifting a paper boat over rocks toward the lighthouse before the water drops again.",
  "Every run reshuffles the coastline, the wind, and the boat's cargo, and each rescued boat unlocks a new tide-song that changes how the water moves.",
].join("\n");

function validateEntry(value: string): string {
  if (value.length < 1 || value.length > 800) {
    throw new Error(`entry must be 1-800 characters, got ${value.length}`);
  }
  if (!/\S/.test(value)) {
    throw new Error("entry must not be only whitespace");
  }
  const lines = value.split("\n");
  if (lines.length !== 4) {
    throw new Error(`entry must be exactly 4 lines, got ${lines.length}`);
  }
  const words = value.trim().split(/\s+/).length;
  if (words > 120) {
    throw new Error(`entry must be at most 120 words, got ${words}`);
  }
  return value;
}

function main(): void {
  const text = validateEntry(PITCH);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
