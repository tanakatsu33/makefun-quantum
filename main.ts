import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const quantumSearch = "I ran your search in every universe at once.";
const typoStatistics = "In 99.7% of them you still typed it wrong,";
const timelineResolution = "so I collapsed us into the one timeline where autocorrect takes the blame.";
const entry = [quantumSearch, typoStatistics, timelineResolution].join(" ");

const characterCount = Array.from(entry).length;
if (entry.trim().length === 0 || characterCount > 280) {
  throw new Error("Entry must contain 1–280 characters and not be only whitespace.");
}

const outputDirectory = "/output";
const outputPath = join(outputDirectory, "entry.txt");
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputPath, entry, "utf8");
