class Surah {
  const Surah({required this.id, required this.nameArabic, required this.nameBangla, required this.ayahCount, required this.revelationType});
  final int id;
  final String nameArabic;
  final String nameBangla;
  final int ayahCount;
  final String revelationType;
}

class Ayah {
  const Ayah({required this.surahId, required this.ayahNumber, required this.arabic, required this.banglaPronunciation, required this.banglaTranslation, required this.englishTranslation, required this.tafsir, required this.audioUrl});
  final int surahId;
  final int ayahNumber;
  final String arabic;
  final String banglaPronunciation;
  final String banglaTranslation;
  final String englishTranslation;
  final String tafsir;
  final String audioUrl;
}
