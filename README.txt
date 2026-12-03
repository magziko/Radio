QURAN RADIO — FULL LANGUAGE PACKAGE
====================================
Build date: 3 Dec 2026.

WHAT THIS IS
------------
A drop-in replacement for the site: one index.html plus one JSON file per
language. The 13 new languages are Hindi (hi), Japanese (ja), Korean (ko),
Persian (fa), Traditional Chinese (zt), Indonesian (id), Bengali (bn),
Italian (it), Vietnamese (vi), Swahili (sw), Thai (th), Polish (pl) and
Malay (ms) — added to the existing 11: German (de), Spanish (es), French
(fr), Irish (ga), Dutch (nl), Portuguese (pt), Russian (ru), Swedish (sv),
Turkish (tr), Urdu (ur) and Chinese (zh).

FILE MAP
--------
index.html              the site, rebuilt with all 24 language codes baked in
                        (AVAIL list + re-tiered picker).
stations.js             unchanged station data (copy over the live one).
lang/                   25 files: 24 language files + index.json.
index-OLD-backup.html   snapshot of the current live index.html, kept as a
                        rollback.
README.txt              this file.

WHOLE-SITE COVERAGE
-------------------
lang/ contains 25 files (24 languages + index.json).
Every language file covers the WHOLE site from a single JSON: welcome screen,
buttons, reciter cards, station cards, settings, overlays, CSS content
strings, and the full adhkar section — 355 items, 215 source attributions,
23 grade texts and the localized grade label. Adding a language therefore
means adding ONE file; no screen falls back to another language.

HOW TO ADD A NEW LANGUAGE
-------------------------
1. Drop lang/<code>.json (same shape as any existing file) into lang/.
2. Add the code to lang/index.json.
No change to index.html is needed — the loader reads the visitor's saved
language first and fetches lang/<code>.json even when the code is not baked
into index.html. (Baking it into the AVAIL list only enables an early
prefetch; it is optional.)

NOTES
-----
- The old adhkar-lang/*.json files are no longer needed; the adhkar data now
  lives inside each lang/<code>.json. They can be dropped.
- Picker order: top block en, ar, zh, zt, hi, es, fr, bn, pt, ru, ur, id,
  de, ja, it, tr, ko, vi, fa, th — then Asia: ms; Europe: pl, nl, sv, ga;
  Africa: sw.
- Transliteration adhkar items are intentionally kept in English (same as
  the German precedent); the 170 meaning items are translated per language.
- All new translations are machine-assisted and should be reviewed by a
  native speaker before wide announcement.
- Every language was verified headless at 390px (correct localized strings,
  language table ready, picker renders).
