import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 'https://quran-json.risanb.com';
const root = resolve(process.cwd());
const output = resolve(root, 'apps', 'web', 'quran-data.js');

async function getJson(path) {
  const response = await fetch(`${BASE}${path}`);
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
  return response.json();
}

const [chapters, arabic, bangla, english, banglaNames, juzData] = await Promise.all([
  getJson('/chapters.json'),
  getJson('/text/uthmani/quran.json'),
  getJson('/translations/bn-zakaria/quran.json'),
  getJson('/translations/en-saheeh/quran.json'),
  fetch('https://quranenc.com/api/v1/translations/sowar_names?iso_code=bn').then((response) => {
    if (!response.ok) throw new Error(`Bangla surah names: HTTP ${response.status}`);
    return response.json();
  }),
  fetch('https://quranapi.pages.dev/api/juz.json').then((response) => {
    if (!response.ok) throw new Error(`Para mapping: HTTP ${response.status}`);
    return response.json();
  }),
]);

const surahs = chapters.map((chapter) => ({
  id: chapter.id,
  arabicName: chapter.name,
  banglaName: banglaNames[String(chapter.id)] || '',
  englishName: chapter.transliteration,
  meaning: chapter.translation,
  revelation: chapter.type,
  ayahCount: chapter.total_verses,
}));

const paras = Object.keys(juzData)
  .map(Number)
  .sort((a, b) => a - b)
  .map((paraNumber) => {
    const entries = juzData[String(paraNumber)];
    const first = entries[0];
    const last = entries[entries.length - 1];
    return {
      id: paraNumber,
      startSurahId: first.surahNo,
      startAyah: first.verseStart,
      endSurahId: last.surahNo,
      endAyah: last.verseEnd,
      surahIds: [...new Set(entries.map((entry) => entry.surahNo))],
    };
  });

if (paras.length !== 30) {
  throw new Error(`Unexpected para count: ${paras.length}`);
}

const ayahs = [];
for (const chapter of arabic) {
  const bn = bangla.find((item) => item.id === chapter.id);
  const en = english.find((item) => item.id === chapter.id);
  if (!bn || !en || bn.verses.length !== chapter.verses.length || en.verses.length !== chapter.verses.length) {
    throw new Error(`Chapter ${chapter.id} translation count mismatch.`);
  }
  chapter.verses.forEach((verse, index) => {
    ayahs.push({
      surahId: chapter.id,
      ayahNumber: verse.id,
      arabic: verse.text,
      banglaTranslation: bn.verses[index].translation,
      englishTranslation: en.verses[index].translation,
      tafsir: bn.verses[index].footnotes || '',
    });
  });
}

if (surahs.length !== 114 || ayahs.length !== 6236) {
  throw new Error(`Unexpected dataset size: ${surahs.length} surahs, ${ayahs.length} ayahs.`);
}

const payload = {
  source: {
    arabic: 'Tanzil Project via quran-json (CC BY 3.0)',
    bangla: 'QuranEnc Bengali Translation - Abu Bakr Zakaria',
    english: 'QuranEnc English Translation - Noor International Center',
    pronunciation: 'Bangladesh quran.gov.bd Bengali Transliteration images',
    banglaNames: 'QuranEnc sura names localization (bn)',
    paras: 'The-Quran-Project/Quran-API juz mapping (MIT)',
    notice: 'Arabic text must remain unchanged. Translation and Tafsir content must retain publisher attribution and version information.',
  },
  surahs,
  paras,
  ayahs,
};

await mkdir(resolve(root, 'data', 'quran'), { recursive: true });
await writeFile(resolve(root, 'data', 'quran', 'dataset.json'), `${JSON.stringify(payload)}\n`, 'utf8');
await writeFile(output, `window.QURAN_DATA = ${JSON.stringify(payload)};\n`, 'utf8');
console.log(`Imported ${surahs.length} surahs and ${ayahs.length} ayahs.`);
