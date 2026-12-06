// Tidemarks: a four-line game pitch written to /output/entry.txt.
// Deterministic: no randomness, no network, no dates, no environment reads.
// The pitch itself is a fixed string, so every run produces identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: Tidemarks",
  "Hook: You map a coastline that redraws itself every dawn, racing the tide to chart what no one else has seen.",
  "Core loop: In the first 30 seconds you pick a vantage point, sketch the shore with your spyglass, and flag one landmark before the water swallows it.",
  "Why replay: Every run deals you a new coastline, a new mapping tool with its own rules, and a rival cartographer racing you to the same shore, so no two charts ever match.",
].join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
