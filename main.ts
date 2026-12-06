import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const searchResult = 'I ran your search in every universe at once.';
const timelineOutcome = 'In 99.7% of them you still typed it wrong, so I collapsed us into the one timeline where autocorrect takes the blame.';
const entry = `${searchResult} ${timelineOutcome}`;

const characterCount = Array.from(entry).length;
if (entry.trim().length === 0 || characterCount > 280) {
  throw new Error('Entry must be non-empty and at most 280 characters.');
}

const outputDirectory = '/output';
const outputPath = join(outputDirectory, 'entry.txt');
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(outputPath, entry, 'utf8');
