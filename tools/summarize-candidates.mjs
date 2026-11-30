import { readFile } from 'node:fs/promises';
const candidates = JSON.parse(await readFile('tools/commons-candidates.json', 'utf8'));
for (const item of candidates.filter(candidate => /^p\d+$/.test(candidate.id))) {
  const summaries = item.candidates.slice(0, 4)
    .map(candidate => `${candidate.title}; ${candidate.description.slice(0, 60)}`);
  console.log(`${item.id} ${item.label}: ${summaries.join(' || ')}`);
}
