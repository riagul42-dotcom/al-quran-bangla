import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(process.cwd());
const datasetPath = resolve(root, 'data', 'quran', 'dataset.json');
if (!existsSync(datasetPath)) {
  console.log('No imported Quran dataset yet; validation skipped.');
  process.exit(0);
}
const dataset = JSON.parse(readFileSync(datasetPath, 'utf8'));
const actualSurahs = dataset.surahs.length;
const actualAyahs = dataset.ayahs.length;
if (actualSurahs !== 114 || actualAyahs !== 6236 || dataset.paras?.length !== 30) {
  throw new Error(`Invalid Quran dataset: ${actualSurahs} surahs, ${actualAyahs} ayahs, ${dataset.paras?.length || 0} paras.`);
}
if (dataset.surahs.some((surah) => !surah.banglaName)) {
  throw new Error('Missing Bangla surah name.');
}
console.log('Quran dataset structure is valid.');
