const root = document.documentElement;
const data = window.QURAN_DATA;
const audio = new Audio();
audio.preload = 'none';
const banglaAudio = new Audio();
banglaAudio.preload = 'none';

const translations = {
  bn: {
    documentTitle: 'আল কুরআন বাংলা', appName: 'আল কুরআন বাংলা', homeTitle: 'পবিত্র কুরআন', homeSubtitle: '১১৪ সূরা · ৩০ পারা · ৬,২৩৬ আয়াত',
    lastRead: 'লাস্ট রিড', search: 'সার্চ', audioMenu: 'অডিও', settingsMenu: 'সেটিংস', donateMenu: 'ডোনেট',
    home: 'কুরআন', bookmark: 'বুকমার্ক', para: 'পারা', favorites: 'পছন্দ', downloads: 'ডাউনলোড',
    back: 'ফিরে যান', searchTitle: 'খুঁজুন', searchPlaceholder: 'সূরা বা আয়াত খুঁজুন', audioTitle: 'অডিও', audioDesc: 'প্রতিটি আয়াতের আলাদা audio, Play/Pause/Next/Previous, Repeat Ayah ও Repeat Surah।',
    settingsTitle: 'সেটিংস', languageLabel: 'ভাষা', themeLabel: 'Theme', fontLabel: 'Font size', donateTitle: 'ডোনেট', donateDesc: 'Donation channel শীঘ্রই যুক্ত হবে।',
    bookmarkTitle: 'বুকমার্ক', paraTitle: 'আল কুরআন ৩০ পারা', paraArabicNote: 'কুরআন লেখা (আরবি)', surahLabel: 'সূরাঃ', paraLabel: 'পারাঃ', pageLabel: 'পৃষ্ঠাঃ', intro: 'সূচনা', translatorBadge: 'অনুবাদ: আবু বকর যাকারিয়া · QuranEnc', arabicFont: 'আরবি ফন্ট', banglaFont: 'বাংলা ফন্ট', pronunciation: 'বাংলা উচ্চারণ', translation: 'বাংলা অনুবাদ', favoritesTitle: 'পছন্দের আয়াত', downloadsTitle: 'ডাউনলোড', downloadsDesc: 'Surah অনুযায়ী Quran data download করুন।',
    ayahs: 'আয়াত', meccan: 'মাক্কি', medinan: 'মাদানি', playSurah: 'সূরা চালান', repeatAyah: 'আয়াত পুনরাবৃত্তি', repeatSurah: 'সূরা পুনরাবৃত্তি',
    pronunciationAlt: 'বাংলা উচ্চারণ', englishTranslation: 'ইংরেজি অনুবাদ', tafsirFootnote: 'তাফসির / Footnotes', noFootnote: 'এই আয়াতের জন্য কোনো footnote নেই।',
    playAyah: 'চালান', previous: 'আগেরটি', pause: 'বিরতি', next: 'পরেরটি', audioSource: 'Islamic Network CDN · Alafasy 128kbps', playBanglaAudio: 'বাংলা অনুবাদ চালান', banglaAudioSource: 'বাংলা অনুবাদ অডিও: banglaquran.net',
    audioReady: 'অডিও প্রস্তুত · Alafasy 128kbps', playing: 'চালছে…', paused: 'বিরতিতে', audioError: 'Audio পাওয়া যায়নি। Connection বা reciter source check করুন।',
    lastReadBadge: 'শেষ পড়া', favoriteSurah: 'পছন্দের সূরা', bookmarkAyah: 'বুকমার্ক', favoriteAyah: 'পছন্দের আয়াত', open: 'খুলুন', remove: 'মুছুন',
    noBookmarks: 'কোনো bookmark নেই।', noFavorites: 'কোনো favorite নেই।', noResults: 'কোনো ফলাফল পাওয়া যায়নি।', favoriteSurahs: 'পছন্দের সূরা', favoriteAyahsList: 'পছন্দের আয়াত', bookmarkedAyahs: 'বুকমার্ক করা আয়াত',
    ayah: 'আয়াত', surah: 'সূরা', paraRange: 'পারা', download: 'Download',
    adminPanel: 'এডমিন প্যানেল', adminTitle: 'এডমিন প্যানেল', adminDesc: 'App-এর সব text, menu label customize করুন। Changes শুধু এই device-এ save হয়।', appTexts: 'App Texts', menuLabels: 'Menu Labels', saveAdmin: 'Save করুন', resetAdmin: 'Default-এ ফিরান', exportAdmin: 'Export JSON', importAdmin: 'Import JSON', adminSaved: 'Save হয়েছে ✓', adminReset: 'Reset হয়েছে',
    moreOptions: 'আরও অপশন', stopAudio: 'বন্ধ করুন', listenFull: 'সম্পূর্ণ শোনান (আরবি+বাংলা+তাফসীর)'
  },
  en: {
    documentTitle: 'Al Quran Bangla', appName: 'Al Quran Bangla', homeTitle: 'The Holy Quran', homeSubtitle: '114 Surahs · 30 Paras · 6,236 Ayahs',
    lastRead: 'Last Read', search: 'Search', audioMenu: 'Audio', settingsMenu: 'Settings', donateMenu: 'Donate',
    home: 'Quran', bookmark: 'Bookmark', para: 'Para', favorites: 'Favorites', downloads: 'Downloads',
    back: 'Back', searchTitle: 'Search', searchPlaceholder: 'Search surah or ayah', audioTitle: 'Audio', audioDesc: 'Per-ayah audio, Play/Pause/Next/Previous, Repeat Ayah and Repeat Surah.',
    settingsTitle: 'Settings', languageLabel: 'Language', themeLabel: 'Theme', fontLabel: 'Font size', donateTitle: 'Donate', donateDesc: 'Donation channel coming soon.',
    bookmarkTitle: 'Bookmarks', paraTitle: 'Al Quran 30 Paras', paraArabicNote: 'Quran text (Arabic)', surahLabel: 'Surah:', paraLabel: 'Para:', pageLabel: 'Page:', intro: 'Intro', translatorBadge: 'Translation: Abu Bakr Zakaria · QuranEnc', arabicFont: 'Arabic font', banglaFont: 'Bangla font', pronunciation: 'Bangla pronunciation', translation: 'Bangla translation', favoritesTitle: 'Favorite Ayahs', downloadsTitle: 'Downloads', downloadsDesc: 'Download Quran data by surah.',
    ayahs: 'ayahs', meccan: 'Meccan', medinan: 'Medinan', playSurah: 'Play Surah', repeatAyah: 'Repeat Ayah', repeatSurah: 'Repeat Surah',
    pronunciationAlt: 'Bangla pronunciation', englishTranslation: 'English Translation', tafsirFootnote: 'Tafsir / Footnotes', noFootnote: 'No footnote for this ayah.',
    playAyah: 'Play', previous: 'Previous', pause: 'Pause', next: 'Next', audioSource: 'Islamic Network CDN · Alafasy 128kbps', playBanglaAudio: 'Play Bangla Translation', banglaAudioSource: 'Bangla translation audio: banglaquran.net',
    audioReady: 'Audio ready · Alafasy 128kbps', playing: 'Playing…', paused: 'Paused', audioError: 'Audio unavailable. Check connection or reciter source.',
    lastReadBadge: 'Last read', favoriteSurah: 'Favorite surah', bookmarkAyah: 'Bookmark', favoriteAyah: 'Favorite ayah', open: 'Open', remove: 'Remove',
    noBookmarks: 'No bookmarks yet.', noFavorites: 'No favorites yet.', noResults: 'No results found.', favoriteSurahs: 'Favorite surahs', favoriteAyahsList: 'Favorite ayahs', bookmarkedAyahs: 'Bookmarked ayahs',
    ayah: 'Ayah', surah: 'Surah', paraRange: 'Para', download: 'Download',
    adminPanel: 'Admin Panel', adminTitle: 'Admin Panel', adminDesc: 'Customize all app texts and menu labels. Changes are saved on this device only.', appTexts: 'App Texts', menuLabels: 'Menu Labels', saveAdmin: 'Save', resetAdmin: 'Reset to default', exportAdmin: 'Export JSON', importAdmin: 'Import JSON', adminSaved: 'Saved ✓', adminReset: 'Reset done',
    moreOptions: 'More options', stopAudio: 'Stop', listenFull: 'Listen all (Arabic+Bangla+Tafsir)'
  }
};

let language = 'bn';
try { language = localStorage.getItem('aqb-language') || 'bn'; } catch {}
if (!translations[language]) language = 'bn';
let fontScale = 1;
try { fontScale = Number(localStorage.getItem('aqb-font-scale')) || 1; } catch {}
let theme = 'light';
try { theme = localStorage.getItem('aqb-theme') || 'light'; } catch {}
let favoriteSurahs = new Set();
let bookmarks = new Set();
let favoriteAyahs = new Set();
let lastRead = null;
try {
  favoriteSurahs = new Set(JSON.parse(localStorage.getItem('aqb-favorite-surahs') || '[]'));
  bookmarks = new Set(JSON.parse(localStorage.getItem('aqb-bookmarks') || '[]'));
  favoriteAyahs = new Set(JSON.parse(localStorage.getItem('aqb-favorite-ayahs') || '[]'));
  lastRead = JSON.parse(localStorage.getItem('aqb-last-read') || 'null');
} catch {}

let playback = { mode: 'ayah', surahId: null, ayahNumber: null, repeat: 'off' };
let currentSurahId = null;
let currentParaId = 1;
let audioState = 'ready';
let arabicScale = 1, banglaScale = 1, showPronunciation = true, showTranslation = true;
try {
  arabicScale = Number(localStorage.getItem('aqb-arabic-scale')) || 1;
  banglaScale = Number(localStorage.getItem('aqb-bangla-scale')) || 1;
  showPronunciation = localStorage.getItem('aqb-show-pronunciation') !== '0';
  showTranslation = localStorage.getItem('aqb-show-translation') !== '0';
} catch {}

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
function t(key) { return translations[language]?.[key] ?? translations.bn[key] ?? key; }
function bnDigits(value) { return String(value).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]); }
function num(value) { return language === 'bn' ? bnDigits(value) : String(value); }
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
function ayahKey(surahId, ayahNumber) { return `${surahId}:${ayahNumber}`; }
function getSurah(id) { return data.surahs.find((surah) => surah.id === id); }
function surahName(surah) { if (!surah) return ''; return language === 'bn' ? (surah.banglaName || surah.englishName) : surah.englishName; }
function getAyah(surahId, ayahNumber) { return data.ayahs.find((ayah) => ayah.surahId === surahId && ayah.ayahNumber === ayahNumber); }
function surahOffset(surahId) { return data.surahs.filter((surah) => surah.id < surahId).reduce((sum, surah) => sum + surah.ayahCount, 0); }
function ayahUrl(surahId, ayahNumber) { return `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${surahOffset(surahId) + ayahNumber}.mp3`; }
function banglaPronunciationUrl(surahId, ayahNumber) { return `https://www.quran.gov.bd/quran/bengaliP/${surahId}/${surahId}-${ayahNumber}.png`; }
function banglaAudioUrl(surahId) { return `https://audio.banglaquran.net/${String(surahId).padStart(3, '0')}.mp3`; }
function globalAyahNumber(surahId, ayahNumber) { return surahOffset(surahId) + ayahNumber; }
function pageFor(surahId, ayahNumber) {
  const pages = window.QURAN_PAGES || [];
  if (!pages.length) return 1;
  const target = globalAyahNumber(surahId, ayahNumber);
  let low = 0, high = pages.length - 1, answer = pages[0].page;
  while (low <= high) {
    const mid = (low + high) >> 1;
    const start = surahOffset(pages[mid].sura) + pages[mid].aya;
    if (start <= target) { answer = pages[mid].page; low = mid + 1; } else high = mid - 1;
  }
  return answer;
}
function juzFor(surahId, ayahNumber = 1) {
  const target = { surahId, ayahNumber };
  const para = data.paras.find((item) => item.surahIds.includes(surahId) && (surahId > item.startSurahId || (surahId === item.startSurahId && ayahNumber >= item.startAyah)) && (surahId < item.endSurahId || (surahId === item.endSurahId && ayahNumber <= item.endAyah)));
  return para?.id || 1;
}
function esc(value) { return String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }

function icon(name) {
  const icons = {
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    audio: '<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6l-5 4H4Z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>',
    settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14 3h-4l-.6 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2L10 21h4l.6-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2Z"/></svg>',
    donate: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="m4 11 8-7 8 7v9H4v-9Z"/><path d="M9 20v-6h6v6"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24"><path d="M6 4h12v16l-6-4-6 4V4Z"/></svg>',
    para: '<svg viewBox="0 0 24 24"><path d="M4 5h16M4 12h16M4 19h10"/></svg>',
    favorites: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 16.8 6.5 19.7l1.2-6.1L3.2 9.4l6.1-.8L12 3Z"/></svg>',
    downloads: '<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 19h16"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 16.8 6.5 19.7l1.2-6.1L3.2 9.4l6.1-.8L12 3Z"/></svg>'
  };
  return icons[name] || icons.home;
}

const topItems = [
  { id: 'lastread', icon: 'clock', bn: 'লাস্ট রিড', en: 'Last Read' },
  { id: 'search', icon: 'search', bn: 'সার্চ', en: 'Search' },
  { id: 'audio', icon: 'audio', bn: 'অডিও', en: 'Audio' },
  { id: 'para', icon: 'para', bn: 'আল কুরআন ৩০ পারা', en: 'Al Quran 30 Para' },
  { id: 'settings', icon: 'settings', bn: 'সেটিংস', en: 'Settings' }
];
const bottomItems = [
  { id: 'home', icon: 'home', bn: 'কুরআন', en: 'Quran' },
  { id: 'bookmark', icon: 'bookmark', bn: 'বুকমার্ক', en: 'Bookmark' },
  { id: 'para', icon: 'para', bn: 'পারা', en: 'Para' },
  { id: 'favorites', icon: 'favorites', bn: 'পছন্দ', en: 'Favorites' },
  { id: 'downloads', icon: 'downloads', bn: 'ডাউনলোড', en: 'Downloads' }
];

const defaultTranslations = { bn: { ...translations.bn }, en: { ...translations.en } };
const defaultMenus = {
  top: topItems.map((item) => ({ ...item })),
  bottom: bottomItems.map((item) => ({ ...item }))
};

function applyOverrides() {
  let text = {}, menus = {};
  try {
    text = JSON.parse(localStorage.getItem('aqb-text-overrides') || '{}');
    menus = JSON.parse(localStorage.getItem('aqb-menu-overrides') || '{}');
  } catch {}
  ['bn', 'en'].forEach((lang) => {
    if (text[lang]) Object.keys(text[lang]).forEach((key) => { translations[lang][key] = text[lang][key]; });
  });
  ['top', 'bottom'].forEach((section) => {
    const source = menus[section] || {};
    (section === 'top' ? topItems : bottomItems).forEach((item) => {
      const override = source[item.id];
      if (override) {
        if (override.bn) item.bn = override.bn;
        if (override.en) item.en = override.en;
      }
    });
  });
}
applyOverrides();

function applyStaticText() {
  root.lang = language === 'bn' ? 'bn' : 'en';
  document.title = t('documentTitle');
  root.dataset.theme = theme;
  root.style.setProperty('--font-scale', fontScale);
  root.style.setProperty('--arabic-scale', arabicScale);
  root.style.setProperty('--bangla-scale', banglaScale);
  $('#language-select').value = language;
  const pronunciationToggle = $('#toggle-pronunciation'); if (pronunciationToggle) pronunciationToggle.checked = showPronunciation;
  const translationToggle = $('#toggle-translation'); if (translationToggle) translationToggle.checked = showTranslation;
  $$('.menu-item').forEach((el) => {
    const item = topItems.find((entry) => entry.id === el.dataset.view);
    if (item) {
      el.querySelector('.menu-bn').textContent = item.bn;
      el.querySelector('.menu-en').textContent = item.en;
    }
  });
  $$('.bottom-item').forEach((el) => {
    const item = bottomItems.find((entry) => entry.id === el.dataset.view);
    if (item) el.querySelector('span').textContent = language === 'bn' ? item.bn : item.en;
  });
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  updateAudioStatus();
}

function renderNav() {
  $('#top-menu').innerHTML = topItems.map((item) => `<button class="menu-item" type="button" data-view="${item.id}">${icon(item.icon)}<span class="menu-bn">${item.bn}</span><span class="menu-en">${item.en}</span></button>`).join('');
  $('#bottom-nav').innerHTML = bottomItems.map((item) => `<button class="bottom-item" type="button" data-view="${item.id}">${icon(item.icon)}<span>${language === 'bn' ? item.bn : item.en}</span></button>`).join('');
}

function showView(view, options = {}) {
  if (view === 'lastread') {
    if (lastRead?.surahId) openSurah(lastRead.surahId, lastRead.ayahNumber || 1);
    else showView('home');
    return;
  }
  const views = ['home', 'reading', 'search', 'audio', 'settings', 'bookmark', 'para', 'favorites', 'downloads', 'admin'];
  views.forEach((name) => $(`#view-${name}`)?.classList.toggle('hidden', name !== view));
  $$('.menu-item').forEach((el) => el.classList.toggle('active', el.dataset.view === view));
  $$('.bottom-item').forEach((el) => el.classList.toggle('active', el.dataset.view === view));
  if (view === 'home') renderHome();
  if (view === 'search') renderSearch($('#global-search')?.value || '');
  if (view === 'audio') renderAudioPage();
  if (view === 'bookmark') renderBookmarks();
  if (view === 'para') renderParaPage();
  if (view === 'favorites') renderFavorites();
  if (view === 'downloads') renderDownloads();
  if (view === 'admin') renderAdmin();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function revelationLabel(type) { return t(type === 'meccan' ? 'meccan' : 'medinan'); }

function renderHome() {
  const list = $('#surah-list');
  list.innerHTML = data.surahs.map((surah) => `
    <button class="surah-card ${lastRead?.surahId === surah.id ? 'last-read' : ''}" type="button" data-surah="${surah.id}">
      <span class="surah-num">${num(surah.id)}</span>
      <span class="surah-main">
        <strong>${esc(surahName(surah))}</strong>
        <span class="arabic-name">${esc(surah.arabicName)}</span>
        <small>${esc(surah.englishName)} · ${esc(surah.meaning)} · ${num(surah.ayahCount)} ${t('ayahs')} · ${revelationLabel(surah.revelation)}</small>
      </span>
      <span class="surah-meta">
        ${lastRead?.surahId === surah.id ? `<span class="last-badge">${t('lastReadBadge')}</span>` : ''}
        <span class="badge">${surah.ayahCount}</span>
      </span>
      <span class="heart-btn ${favoriteSurahs.has(surah.id) ? 'active' : ''}" role="button" tabindex="0" data-favorite-surah="${surah.id}" aria-label="${t('favoriteSurah')}">${icon('heart')}</span>
    </button>
  `).join('');
  renderParaNav();
}

function renderParaNav() {
  const nav = $('#para-nav');
  if (!nav) return;
  nav.innerHTML = `<h3>${t('para')}</h3>` + data.paras.map((para) => `<button class="para-btn" type="button" data-para="${para.id}"><span>${num(para.id)}</span><small>${surahName(getSurah(para.startSurahId)) || para.startSurahId}</small></button>`).join('');
}

function renderParaPage() {
  $('#para-selector').innerHTML = data.paras.map((para) => `<button class="para-btn ${para.id === currentParaId ? 'active' : ''}" type="button" data-para="${para.id}"><span>${num(para.id)}</span><small>${surahName(getSurah(para.startSurahId)) || para.startSurahId}</small></button>`).join('');
  const para = data.paras.find((item) => item.id === currentParaId) || data.paras[0];
  currentParaId = para.id;
  $('#para-content').innerHTML = renderParaContent(para);
}

function renderParaContent(para) {
  const ayahs = data.ayahs.filter((ayah) => para.surahIds.includes(ayah.surahId) && (ayah.surahId > para.startSurahId || (ayah.surahId === para.startSurahId && ayah.ayahNumber >= para.startAyah)) && (ayah.surahId < para.endSurahId || (ayah.surahId === para.endSurahId && ayah.ayahNumber <= para.endAyah)));
  const bySurah = new Map();
  ayahs.forEach((ayah) => { if (!bySurah.has(ayah.surahId)) bySurah.set(ayah.surahId, []); bySurah.get(ayah.surahId).push(ayah); });
  const firstPage = pageFor(para.startSurahId, para.startAyah) || '-';
  const lastAyah = ayahs[ayahs.length - 1];
  const lastPage = lastAyah ? (pageFor(lastAyah.surahId, lastAyah.ayahNumber) || '-') : '-';
  const surahNames = para.surahIds.map((id) => surahName(getSurah(id)) || String(id)).join(' · ');
  const banner = `<div class="surah-banner para-banner"><span class="banner-arabic" dir="rtl">سورة البقرة</span><div class="banner-title">${t('paraTitle')} · ${num(para.id)}</div><div class="banner-sub">${num(ayahs.length)} ${t('ayahs')} · ${t('pageLabel')} ${num(firstPage)}–${num(lastPage)} · ${esc(surahNames)}</div></div>`;
  const sections = para.surahIds.map((surahId) => {
    const list = bySurah.get(surahId);
    if (!list?.length) return '';
    const surah = getSurah(surahId);
    return `<section class="para-surah"><h3 class="para-surah-title"><span dir="rtl">${esc(surah.arabicName)}</span> · ${esc(surahName(surah))} <small>${num(list.length)} ${t('ayahs')}</small></h3>${list.map((ayah) => ayahCardHtml(surahId, ayah.ayahNumber)).join('')}</section>`;
  }).join('');
  return banner + sections;
}

function openSurah(surahId, ayahNumber = 1) {
  currentSurahId = surahId;
  lastRead = { surahId, ayahNumber, timestamp: Date.now() };
  save('aqb-last-read', lastRead);
  renderReading(surahId, ayahNumber);
  showView('reading');
}

function ayahCardHtml(surahId, ayahNumber) {
  const key = ayahKey(surahId, ayahNumber);
  const ayah = getAyah(surahId, ayahNumber);
  return `<article class="ayah-card" id="ayah-${surahId}-${ayahNumber}">
    <div class="ayah-top">
      <details class="ayah-menu"><summary class="ayah-menu-btn" aria-label="${t('moreOptions')}">⋯</summary>
        <div class="ayah-menu-list">
          <button type="button" data-play-ayah="${surahId}:${ayahNumber}">${t('playAyah')}</button>
          <button type="button" data-play-ayah-full="${surahId}:${ayahNumber}">${t('listenFull')}</button>
          <button type="button" data-play-bangla-surah="${surahId}">${t('playBanglaAudio')}</button>
          <button type="button" data-bookmark-ayah="${key}" class="${bookmarks.has(key) ? 'active' : ''}">${t('bookmarkAyah')}</button>
          <button type="button" data-favorite-ayah="${key}" class="${favoriteAyahs.has(key) ? 'active' : ''}">${t('favoriteAyah')}</button>
        </div>
      </details>
      <strong class="ayah-number-right">${num(ayahNumber)}</strong>
    </div>
    <p class="arabic ayah-arabic" lang="ar" dir="rtl">${esc(ayah.arabic)}</p>
    <span class="ayah-end">${num(ayahNumber)}</span>
    <figure class="bangla-pronunciation"><img src="${banglaPronunciationUrl(surahId, ayahNumber)}" alt="${t('pronunciationAlt')} ${surahId}:${ayahNumber}" loading="lazy"></figure>
    <span class="translator-badge">${t('translatorBadge')}</span>
    <p class="bangla-under-arabic" lang="bn">${esc(ayah.banglaTranslation)}</p>
    <details class="details"><summary>${t('englishTranslation')}</summary><p lang="en">${esc(ayah.englishTranslation)}</p></details>
    <details class="details tafsir"><summary>${t('tafsirFootnote')}</summary><div>${esc(ayah.tafsir) || t('noFootnote')}</div></details>
  </article>`;
}

function renderReading(surahId, focusAyah = 1) {
  currentSurahId = surahId;
  currentParaId = juzFor(surahId, focusAyah);
  const surah = getSurah(surahId);
  const ayahs = data.ayahs.filter((ayah) => ayah.surahId === surahId);
  const page = pageFor(surahId, focusAyah) || '-';
  const juz = juzFor(surahId, focusAyah) || '-';
  $('#reading-title').innerHTML = `<strong>${esc(surahName(surah))}</strong> · <span dir="rtl">${esc(surah.arabicName)}</span>`;
  $('#reading-subtitle').textContent = `${t('surahLabel')} ${num(surahId)} · ${t('paraLabel')} ${num(juz)} · ${t('pageLabel')} ${num(page)}`;
  const banner = $('#surah-banner');
  if (banner) banner.innerHTML = `<span class="banner-arabic" dir="rtl">${esc(surah.arabicName)}</span><div class="banner-title">${esc(surahName(surah))}</div><div class="banner-sub">${esc(surah.englishName)} · ${revelationLabel(surah.revelation)} · ${num(surah.ayahCount)} ${t('ayahs')} · ${t('paraLabel')} ${num(juz)} · ${t('pageLabel')} ${num(page)}</div><div class="banner-actions"><button type="button" data-play-surah="${surahId}">▶ ${t('playSurah')}</button><button type="button" data-play-bangla-surah="${surahId}">${t('playBanglaAudio')}</button></div>`;
  $('#ayah-list').innerHTML = ayahs.map((ayah) => ayahCardHtml(surahId, ayah.ayahNumber)).join('');
  updatePlayerBar();
  if (focusAyah > 1) setTimeout(() => $('#ayah-' + surahId + '-' + focusAyah)?.scrollIntoView({ block: 'center' }), 80);
}

function clearPlayingAyah() {
  $$('.ayah-card.playing-ayah').forEach((card) => card.classList.remove('playing-ayah'));
  $$('[data-play-ayah]').forEach((button) => button.classList.remove('playing'));
}

function updatePlayerBar() {
  const counter = $('#player-counter');
  if (!counter) return;
  const surah = getSurah(playback.surahId || currentSurahId);
  const total = surah?.ayahCount || 0;
  counter.textContent = playback.surahId ? `${num(playback.ayahNumber || 1)} / ${num(total)}` : (total ? `1 / ${num(total)}` : '');
  const toggle = $('#player-toggle');
  if (toggle) toggle.textContent = (!audio.paused || (banglaAudio.src && !banglaAudio.paused)) ? '⏸' : '▶';
}

function highlightAyah(surahId, ayahNumber) {
  clearPlayingAyah();
  const card = $('#ayah-' + surahId + '-' + ayahNumber);
  if (card) {
    card.classList.add('playing-ayah');
    card.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  const button = document.querySelector(`[data-play-ayah="${surahId}:${ayahNumber}"]`);
  if (button) button.classList.add('playing');
}

function updateAudioStatus() {
  const status = $('#audio-status');
  const barStatus = $('#player-status');
  let text = '';
  let isError = false;
  if (audioState === 'error' || banglaAudio.error) { text = t('audioError'); isError = true; }
  else if (!audio.src && !banglaAudio.src) text = '';
  else if ((banglaAudio.src && !banglaAudio.paused) || (!banglaAudio.src && !audio.paused)) text = t('playing');
  else text = t('paused');
  if (status) status.textContent = text || t('audioReady');
  if (barStatus) { barStatus.textContent = text; barStatus.classList.toggle('error', isError); }
}

function showPlayerBar() { $('#audio-player-bar')?.removeAttribute('hidden'); }
function hidePlayerBar() { $('#audio-player-bar')?.setAttribute('hidden', ''); }

function speakText(text, lang) {
  return new Promise((resolve) => {
    if (!text || !('speechSynthesis' in window)) { resolve(); return; }
    const utter = new SpeechSynthesisUtterance(String(text));
    utter.lang = lang || 'bn-BD';
    utter.rate = 0.92;
    utter.onend = resolve;
    utter.onerror = resolve;
    speechSynthesis.speak(utter);
  });
}

function playAyahFull(surahId, ayahNumber) {
  const ayah = getAyah(surahId, ayahNumber);
  playback = { mode: 'ayah', surahId, ayahNumber, repeat: 'off' };
  banglaAudio.pause();
  speechSynthesis.cancel();
  audio.src = ayahUrl(surahId, ayahNumber);
  highlightAyah(surahId, ayahNumber);
  lastRead = { surahId, ayahNumber, timestamp: Date.now() };
  save('aqb-last-read', lastRead);
  updatePlayerBar();
  showPlayerBar();
  updateAudioStatus();
  audio.addEventListener('ended', async () => {
    await speakText(ayah.tafsir, 'bn-BD');
    updateAudioStatus();
  }, { once: true });
  audio.play().catch(() => {});
}

function playAyah(surahId, ayahNumber, mode = 'ayah') {
  playback = { mode, surahId, ayahNumber, repeat: playback.repeat };
  banglaAudio.pause();
  speechSynthesis.cancel();
  audio.src = ayahUrl(surahId, ayahNumber);
  highlightAyah(surahId, ayahNumber);
  if (mode === 'ayah') {
    lastRead = { surahId, ayahNumber, timestamp: Date.now() };
    save('aqb-last-read', lastRead);
  }
  updatePlayerBar();
  showPlayerBar();
  updateAudioStatus();
  audio.play().catch(() => {});
}

function playSurah(surahId) {
  const surah = getSurah(surahId);
  playback = { mode: 'surah', surahId, ayahNumber: 1, repeat: playback.repeat };
  playAyah(surahId, 1, 'surah');
}

function playBanglaSurah(surahId) {
  const url = banglaAudioUrl(surahId);
  if (!url) return;
  audio.pause();
  banglaAudio.src = url;
  banglaAudio.play().catch(() => {});
  showPlayerBar();
  updateAudioStatus();
}

function stopAudio() {
  audio.pause();
  banglaAudio.pause();
  speechSynthesis.cancel();
  clearPlayingAyah();
  playback = { mode: 'ayah', surahId: null, ayahNumber: null, repeat: 'off' };
  audio.removeAttribute('src');
  audioState = 'ready';
  updateAudioStatus();
  updatePlayerBar();
  hidePlayerBar();
}

function nextAyah() {
  const surah = getSurah(playback.surahId);
  if (!surah) return;
  const nextNumber = playback.ayahNumber + 1;
  if (nextNumber <= surah.ayahCount) playAyah(playback.surahId, nextNumber, playback.mode);
  else if (playback.surahId < data.surahs.length) playAyah(playback.surahId + 1, 1, playback.mode === 'surah' ? 'ayah' : playback.mode);
}

function previousAyah() {
  if (!playback.surahId || !playback.ayahNumber) return;
  if (playback.ayahNumber > 1) playAyah(playback.surahId, playback.ayahNumber - 1, playback.mode);
  else if (playback.surahId > 1) {
    const previous = getSurah(playback.surahId - 1);
    playAyah(previous.id, previous.ayahCount, playback.mode);
  }
}

audio.addEventListener('ended', () => {
  if (playback.repeat === 'ayah' && playback.mode === 'ayah') { playAyah(playback.surahId, playback.ayahNumber, 'ayah'); return; }
  if (playback.mode === 'surah') {
    const surah = getSurah(playback.surahId);
    if (playback.ayahNumber < surah.ayahCount) { playAyah(playback.surahId, playback.ayahNumber + 1, 'surah'); return; }
    if (playback.repeat === 'surah') { playAyah(playback.surahId, 1, 'surah'); return; }
    audioState = 'paused'; updateAudioStatus(); return;
  }
  audioState = 'paused';
  updateAudioStatus();
  const ayah = playback.surahId && playback.ayahNumber ? getAyah(playback.surahId, playback.ayahNumber) : null;
  if (ayah) speakText(ayah.banglaTranslation, 'bn-BD').then(updateAudioStatus);
});
audio.addEventListener('play', () => { audioState = 'playing'; updateAudioStatus(); updatePlayerBar(); });
audio.addEventListener('pause', () => { audioState = 'paused'; updateAudioStatus(); updatePlayerBar(); });
audio.addEventListener('error', () => { audioState = 'error'; updateAudioStatus(); updatePlayerBar(); });
banglaAudio.addEventListener('play', updateAudioStatus);
banglaAudio.addEventListener('pause', updateAudioStatus);
banglaAudio.addEventListener('ended', updateAudioStatus);
banglaAudio.addEventListener('error', updateAudioStatus);

function renderAudioPage() {
  const activeSurahId = playback.surahId || currentSurahId;
  const now = activeSurahId ? `${surahName(getSurah(activeSurahId))} · ${t('ayah')} ${num(playback.ayahNumber || 1)}` : t('audioReady');
  $('#audio-now').innerHTML = `<strong>${esc(now)}</strong><br><small>${t('audioSource')}</small><br><small>${t('banglaAudioSource')}</small>`;
  $('#audio-controls').innerHTML = `
    ${activeSurahId ? `<button type="button" data-play-bangla-surah="${activeSurahId}">${t('playBanglaAudio')}</button>` : ''}
    <button type="button" data-audio-action="previous">${t('previous')}</button>
    <button type="button" data-audio-action="pause">${audio.paused ? t('playAyah') : t('pause')}</button>
    <button type="button" data-audio-action="next">${t('next')}</button>
    <button type="button" data-repeat="ayah" class="${playback.repeat === 'ayah' ? 'active' : ''}">${t('repeatAyah')}</button>
    <button type="button" data-repeat="surah" class="${playback.repeat === 'surah' ? 'active' : ''}">${t('repeatSurah')}</button>`;
}

function ayahResultItem(surahId, ayahNumber, snippet = '') {
  const surah = getSurah(surahId);
  const ayah = getAyah(surahId, ayahNumber);
  return `<div class="result-item"><div><strong>${esc(surahName(surah))} · ${t('ayah')} ${num(ayahNumber)}</strong><small>${esc(snippet).slice(0, 120)}</small></div><button type="button" data-open-ayah="${ayahKey(surahId, ayahNumber)}">${t('open')}</button></div>`;
}

function renderSearch(query = '') {
  const term = query.trim().toLowerCase();
  const box = $('#search-results');
  if (!term) { box.innerHTML = `<div class="result-item"><div><small>${t('searchPlaceholder')}</small></div></div>`; return; }
  const surahMatches = data.surahs.filter((surah) => [surah.id, surah.banglaName, surah.arabicName, surah.englishName, surah.meaning].some((value) => String(value).toLowerCase().includes(term))).slice(0, 20);
  const ayahMatches = data.ayahs.filter((ayah) => [ayah.arabic, ayah.banglaTranslation, ayah.englishTranslation].some((value) => value.toLowerCase().includes(term))).slice(0, 30);
  let html = surahMatches.map((surah) => `<div class="result-item"><div><strong>${num(surah.id)}. ${esc(surahName(surah))}</strong><small>${esc(surah.arabicName)} · ${esc(surah.englishName)} · ${num(surah.ayahCount)} ${t('ayahs')}</small></div><button type="button" data-surah="${surah.id}">${t('open')}</button></div>`).join('');
  html += ayahMatches.map((ayah) => ayahResultItem(ayah.surahId, ayah.ayahNumber, ayah.banglaTranslation || ayah.englishTranslation)).join('');
  box.innerHTML = html || `<div class="result-item"><div><small>${t('noResults')}</small></div></div>`;
}

function renderSimpleAyahList(containerId, keys, emptyText) {
  const container = $(containerId);
  const items = Array.from(keys).map((key) => {
    const [surahId, ayahNumber] = key.split(':').map(Number);
    const surah = getSurah(surahId);
    const ayah = getAyah(surahId, ayahNumber);
    if (!surah || !ayah) return '';
    return `<div class="result-item"><div><strong>${esc(surahName(surah))} · ${t('ayah')} ${num(ayahNumber)}</strong><small>${esc(ayah.banglaTranslation).slice(0, 110)}</small></div><div style="display:flex;gap:8px"><button type="button" data-open-ayah="${key}">${t('open')}</button><button type="button" data-remove-bookmark="${key}">${t('remove')}</button></div></div>`;
  }).filter(Boolean).join('');
  container.innerHTML = items || `<div class="result-item"><div><small>${emptyText}</small></div></div>`;
}

function renderBookmarks() { renderSimpleAyahList('#bookmark-list', bookmarks, t('noBookmarks')); }
function renderFavorites() {
  const favSurahs = Array.from(favoriteSurahs).map((id) => {
    const surah = getSurah(id);
    return surah ? `<div class="result-item"><div><strong>${num(surah.id)}. ${esc(surahName(surah))}</strong><small>${esc(surah.arabicName)} · ${esc(surah.englishName)}</small></div><button type="button" data-surah="${id}">${t('open')}</button></div>` : '';
  }).join('');
  const favAyahs = Array.from(favoriteAyahs).map((key) => {
    const [surahId, ayahNumber] = key.split(':').map(Number);
    const surah = getSurah(surahId); const ayah = getAyah(surahId, ayahNumber);
    return surah && ayah ? `<div class="result-item"><div><strong>${esc(surahName(surah))} · ${t('ayah')} ${num(ayahNumber)}</strong><small>${esc(ayah.banglaTranslation).slice(0, 110)}</small></div><button type="button" data-open-ayah="${key}">${t('open')}</button></div>` : '';
  }).join('');
  $('#favorites-list').innerHTML = (favSurahs ? `<h3>${t('favoriteSurahs')}</h3>` + favSurahs : '') + (favAyahs ? `<h3>${t('favoriteAyahsList')}</h3>` + favAyahs : '') || `<div class="result-item"><div><small>${t('noFavorites')}</small></div></div>`;
}

function renderDownloads() {
  $('#download-list').innerHTML = data.surahs.map((surah) => `<div class="result-item"><div><strong>${num(surah.id)}. ${esc(surahName(surah))}</strong><small>${esc(surah.arabicName)} · ${num(surah.ayahCount)} ${t('ayahs')}</small></div><button type="button" data-download-surah="${surah.id}">${t('download')}</button></div>`).join('');
}

function downloadSurah(surahId) {
  const surah = getSurah(surahId);
  const ayahs = data.ayahs.filter((ayah) => ayah.surahId === surahId).map((ayah) => ({ ...ayah, banglaPronunciationImage: banglaPronunciationUrl(surahId, ayah.ayahNumber) }));
  const blob = new Blob([JSON.stringify({ surah, ayahs }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `surah-${surahId}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function toggleFavoriteSurah(id) {
  if (favoriteSurahs.has(id)) favoriteSurahs.delete(id); else favoriteSurahs.add(id);
  save('aqb-favorite-surahs', Array.from(favoriteSurahs));
  renderHome();
}
function toggleAyahSet(setKey, storeKey, key) {
  const set = storeKey === 'aqb-bookmarks' ? bookmarks : favoriteAyahs;
  if (set.has(key)) set.delete(key); else set.add(key);
  save(storeKey, Array.from(set));
  if (currentSurahId) renderReading(currentSurahId, playback.ayahNumber || 1);
}
function removeBookmarkKey(key) {
  bookmarks.delete(key);
  save('aqb-bookmarks', Array.from(bookmarks));
  renderBookmarks(); renderFavorites();
}

function renderAdmin() {
  const wrap = $('#admin-form');
  if (!wrap) return;
  const keys = [...new Set([...Object.keys(translations.bn), ...Object.keys(translations.en)])].sort();
  const textRows = keys.map((key) => `<div class="admin-row"><div class="admin-key">${esc(key)}</div><input data-admin-key="${esc(key)}" data-lang="bn" value="${esc(translations.bn[key] ?? '')}"><input data-admin-key="${esc(key)}" data-lang="en" value="${esc(translations.en[key] ?? '')}"></div>`).join('');
  const menuRows = (list, name) => list.map((item) => `<div class="admin-row"><div class="admin-key">${name}:${item.id}</div><input data-admin-menu="${name}:${item.id}" data-lang="bn" value="${esc(item.bn)}"><input data-admin-menu="${name}:${item.id}" data-lang="en" value="${esc(item.en)}"></div>`).join('');
  wrap.innerHTML = `
    <h3>${t('appTexts')}</h3>
    <div class="admin-cols"><span></span><span>বাংলা</span><span>English</span></div>
    ${textRows}
    <h3>${t('menuLabels')}</h3>
    <div class="admin-cols"><span></span><span>বাংলা</span><span>English</span></div>
    ${menuRows(topItems, 'top')}${menuRows(bottomItems, 'bottom')}
    <div class="admin-actions">
      <button type="button" class="primary-button" data-admin-save>${t('saveAdmin')}</button>
      <button type="button" class="ghost-button" data-admin-reset>${t('resetAdmin')}</button>
      <button type="button" class="ghost-button" data-admin-export>${t('exportAdmin')}</button>
      <label class="ghost-button admin-import">${t('importAdmin')}<input type="file" id="admin-import" accept="application/json" hidden></label>
      <span id="admin-status"></span>
    </div>`;
}

function saveAdmin() {
  const bn = {}, en = {};
  $$('[data-admin-key]').forEach((el) => {
    const value = el.value;
    if (value.trim()) (el.dataset.lang === 'bn' ? bn : en)[el.dataset.adminKey] = value;
  });
  const menus = { top: {}, bottom: {} };
  $$('[data-admin-menu]').forEach((el) => {
    const [section, id] = el.dataset.adminMenu.split(':');
    menus[section][id] = menus[section][id] || {};
    menus[section][id][el.dataset.lang] = el.value;
  });
  try {
    localStorage.setItem('aqb-text-overrides', JSON.stringify({ bn, en }));
    localStorage.setItem('aqb-menu-overrides', JSON.stringify(menus));
  } catch {}
  applyOverrides();
  applyStaticText();
  renderNav();
  const current = $('.menu-item.active')?.dataset.view || 'home';
  if (current !== 'admin') showView(current); else renderAdmin();
  $('#admin-status').textContent = t('adminSaved');
}

function resetAdmin() {
  try {
    localStorage.removeItem('aqb-text-overrides');
    localStorage.removeItem('aqb-menu-overrides');
  } catch {}
  translations.bn = { ...defaultTranslations.bn };
  translations.en = { ...defaultTranslations.en };
  topItems.forEach((item, index) => { item.bn = defaultMenus.top[index].bn; item.en = defaultMenus.top[index].en; });
  bottomItems.forEach((item, index) => { item.bn = defaultMenus.bottom[index].bn; item.en = defaultMenus.bottom[index].en; });
  applyStaticText();
  renderNav();
  renderAdmin();
  $('#admin-status').textContent = t('adminReset');
}

function exportAdmin() {
  const payload = {
    bn: { ...translations.bn },
    en: { ...translations.en },
    top: topItems.map((item) => ({ id: item.id, bn: item.bn, en: item.en })),
    bottom: bottomItems.map((item) => ({ id: item.id, bn: item.bn, en: item.en }))
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'aqb-texts.json';
  link.click();
  URL.revokeObjectURL(link.href);
}

function menuListToObject(list) {
  const result = {};
  if (Array.isArray(list)) list.forEach((item) => { result[item.id] = { bn: item.bn, en: item.en }; });
  else if (list && typeof list === 'object') Object.keys(list).forEach((id) => { result[id] = list[id]; });
  return result;
}

function importAdminFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);
      const bn = {}, en = {};
      if (payload.bn) Object.keys(payload.bn).forEach((key) => { bn[key] = payload.bn[key]; });
      if (payload.en) Object.keys(payload.en).forEach((key) => { en[key] = payload.en[key]; });
      const menus = { top: menuListToObject(payload.top), bottom: menuListToObject(payload.bottom) };
      localStorage.setItem('aqb-text-overrides', JSON.stringify({ bn, en }));
      localStorage.setItem('aqb-menu-overrides', JSON.stringify(menus));
      applyOverrides();
      applyStaticText();
      renderNav();
      renderAdmin();
      $('#admin-status').textContent = t('adminSaved');
    } catch {
      $('#admin-status').textContent = 'Invalid JSON file.';
    }
  };
  reader.readAsText(file);
}

document.addEventListener('click', (event) => {
  const viewButton = event.target.closest('[data-view]');
  if (viewButton) { showView(viewButton.dataset.view); return; }
  if (event.target.closest('[data-admin-save]')) { saveAdmin(); return; }
  if (event.target.closest('[data-admin-reset]')) { resetAdmin(); return; }
  if (event.target.closest('[data-admin-export]')) { exportAdmin(); return; }
  const favoriteSurah = event.target.closest('[data-favorite-surah]');
  if (favoriteSurah) { event.stopPropagation(); toggleFavoriteSurah(Number(favoriteSurah.dataset.favoriteSurah)); return; }
  const surahButton = event.target.closest('[data-surah]');
  if (surahButton) { openSurah(Number(surahButton.dataset.surah), lastRead?.surahId === Number(surahButton.dataset.surah) ? lastRead.ayahNumber : 1); return; }
  const paraButton = event.target.closest('[data-para]');
  if (paraButton) { currentParaId = Number(paraButton.dataset.para); showView('para'); return; }
  const openAyah = event.target.closest('[data-open-ayah]');
  if (openAyah) { const [surahId, ayahNumber] = openAyah.dataset.openAyah.split(':').map(Number); openSurah(surahId, ayahNumber); return; }
  const playAyahFullButton = event.target.closest('[data-play-ayah-full]');
  if (playAyahFullButton) { const [surahId, ayahNumber] = playAyahFullButton.dataset.playAyahFull.split(':').map(Number); playAyahFull(surahId, ayahNumber); return; }
  const playAyahButton = event.target.closest('[data-play-ayah]');
  if (playAyahButton) { const [surahId, ayahNumber] = playAyahButton.dataset.playAyah.split(':').map(Number); playAyah(surahId, ayahNumber, 'ayah'); return; }
  const playSurahButton = event.target.closest('[data-play-surah]');
  if (playSurahButton) { playSurah(Number(playSurahButton.dataset.playSurah)); return; }
  const playBanglaButton = event.target.closest('[data-play-bangla-surah]');
  if (playBanglaButton) { playBanglaSurah(Number(playBanglaButton.dataset.playBanglaSurah)); return; }
  const actionButton = event.target.closest('[data-audio-action]');
  if (actionButton) {
    const action = actionButton.dataset.audioAction;
    if (action === 'stop') { stopAudio(); return; }
    if (action === 'pause') {
      const target = (banglaAudio.src && !banglaAudio.paused) ? banglaAudio : audio;
      target.paused ? target.play().catch(() => {}) : target.pause();
      updateAudioStatus(); updatePlayerBar();
    }
    if (action === 'next') nextAyah();
    if (action === 'previous') previousAyah();
    return;
  }
  const repeatButton = event.target.closest('[data-repeat]');
  if (repeatButton) {
    playback.repeat = playback.repeat === repeatButton.dataset.repeat ? 'off' : repeatButton.dataset.repeat;
    $$('[data-repeat]').forEach((button) => button.classList.toggle('active', button.dataset.repeat === playback.repeat));
    return;
  }
  const bookmarkButton = event.target.closest('[data-bookmark-ayah]');
  if (bookmarkButton) { toggleAyahSet(bookmarks, 'aqb-bookmarks', bookmarkButton.dataset.bookmarkAyah); return; }
  const favoriteButton = event.target.closest('[data-favorite-ayah]');
  if (favoriteButton) { toggleAyahSet(favoriteAyahs, 'aqb-favorite-ayahs', favoriteButton.dataset.favoriteAyah); return; }
  const removeButton = event.target.closest('[data-remove-bookmark]');
  if (removeButton) { removeBookmarkKey(removeButton.dataset.removeBookmark); return; }
  const downloadButton = event.target.closest('[data-download-surah]');
  if (downloadButton) { downloadSurah(Number(downloadButton.dataset.downloadSurah)); return; }
});

$('#global-search')?.addEventListener('input', (event) => renderSearch(event.target.value));
$('#language-select')?.addEventListener('change', (event) => {
  language = event.target.value;
  try { localStorage.setItem('aqb-language', language); } catch {}
  applyStaticText();
  renderNav();
  showView($('.menu-item.active')?.dataset.view || 'home');
});
$('#theme-toggle')?.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('aqb-theme', theme); } catch {}
  applyStaticText();
});
$('#font-up')?.addEventListener('click', () => { fontScale = Math.min(1.35, +(fontScale + 0.1).toFixed(2)); try { localStorage.setItem('aqb-font-scale', fontScale); } catch {} applyStaticText(); });
$('#font-down')?.addEventListener('click', () => { fontScale = Math.max(0.85, +(fontScale - 0.1).toFixed(2)); try { localStorage.setItem('aqb-font-scale', fontScale); } catch {} applyStaticText(); });
$('#font-reset')?.addEventListener('click', () => { fontScale = 1; try { localStorage.setItem('aqb-font-scale', fontScale); } catch {} applyStaticText(); });
$('#arabic-font-up')?.addEventListener('click', () => { arabicScale = Math.min(1.6, +(arabicScale + 0.1).toFixed(2)); try { localStorage.setItem('aqb-arabic-scale', arabicScale); } catch {} applyStaticText(); });
$('#arabic-font-down')?.addEventListener('click', () => { arabicScale = Math.max(0.8, +(arabicScale - 0.1).toFixed(2)); try { localStorage.setItem('aqb-arabic-scale', arabicScale); } catch {} applyStaticText(); });
$('#bangla-font-up')?.addEventListener('click', () => { banglaScale = Math.min(1.6, +(banglaScale + 0.1).toFixed(2)); try { localStorage.setItem('aqb-bangla-scale', banglaScale); } catch {} applyStaticText(); });
$('#bangla-font-down')?.addEventListener('click', () => { banglaScale = Math.max(0.8, +(banglaScale - 0.1).toFixed(2)); try { localStorage.setItem('aqb-bangla-scale', banglaScale); } catch {} applyStaticText(); });
$('#toggle-pronunciation')?.addEventListener('change', (event) => { showPronunciation = event.target.checked; try { localStorage.setItem('aqb-show-pronunciation', showPronunciation ? '1' : '0'); } catch {} if (currentSurahId) renderReading(currentSurahId, playback.ayahNumber || 1); });
$('#toggle-translation')?.addEventListener('change', (event) => { showTranslation = event.target.checked; try { localStorage.setItem('aqb-show-translation', showTranslation ? '1' : '0'); } catch {} if (currentSurahId) renderReading(currentSurahId, playback.ayahNumber || 1); });
$('#admin-import')?.addEventListener('change', (event) => { if (event.target.files?.[0]) importAdminFile(event.target.files[0]); event.target.value = ''; });

renderNav();
applyStaticText();
showView('home');
