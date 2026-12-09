# Al Quran Bangla

A secure, responsive Quran application for Web, Android, and iOS.

## Architecture

- `apps/web`: responsive website
- `apps/mobile`: Flutter Android/iOS application
- `packages/domain`: shared Quran entities
- `packages/design_system`: shared Islamic UI theme
- `packages/quran_data`: validated dataset loading and integrity checks
- `functions`: Firebase backend functions
- `data`: verified Quran content and licensed audio assets

## Non-negotiable rules

- Never display invented Quran text, translations, Tafsir, or placeholders.
- Import only verified canonical Quran data from an authorized source.
- Verify licenses before importing Bangla translation or Tafsir.
- Protect the canonical Arabic text from unauthorized modification.
- Firebase security rules must deny unauthorized Quran-content writes.
