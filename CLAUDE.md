# Hebrew-Trainer

Fourth app of the family of `ammarbadr1/deutsch-trainer`. This repository holds the Hebrew language pack; the engine lives there.

## Rules

- **Never copy engine files here.** A bug or feature in a screen (`js/`, `css/`, `index.html`, `sw.js`) is changed in
  deutsch-trainer and reaches all apps. Only Hebrew content and settings are changed here. Read `docs/engine.md` there.
- `pack/lang.js`: settings, syllabus, topics, sounds. `pack/prompts.js`: texts for Gemini. `course-<level>.js`: lessons.
  `bank-<level>.js`: practice texts. `placement-bank.js`, `pron-bank.js`: level test, pronunciation sentences.
- `grammar-map.js`, `grammar-kit.js`, `grammar-<level>.js`: lessons of the Grammar Learning Engine (`docs/grammar-engine.md` there).
  Units without one keep their old grammar cards. Texts there: `'English|German|Arabic'`, always all three.
- **Field names are misleading here**: «de» (`title_de`, `q_de`) means «the language taught» and holds Hebrew; «ar»
  (`title_ar`, `q_ar`) means «the learner's language» and holds `'English‖Deutsch‖العربية'`.
- **Three languages for the learner**: every such string has all three parts, split by `‖`. Wrap the data in `T(...)`
  (`LANG.two`), which keeps the part that fits the interface language. No Arabic script in the first two parts.
- **Arabic part**: feminine source form that the engine's `js/gender.js` can convert (اختاري، أكملي، اكتبي), otherwise neutral.
- **Sound in the learner's letters** (alphabet and pronoun lessons): `LANG.latin`, spelled as in the interface language
  (shemesh / schemesch / شێمێش).
- **Content**: Modern Hebrew as spoken and written today, written for Hebrew and never translated from another course.
  Follow `docs/course-guide.md` in deutsch-trainer. Comprehension questions in Hebrew. No politics.
- **Spelling**: full spelling (ktiv male). A1 and A2 with vowel signs as well (שׁוּלְחָן), from B1 only where a word would be
  ambiguous. All files are in Unicode NFC.
- **Gap answers** are compared without vowel signs (`LANG.norm`). A difference that is only in the vowels (אַתְּ / אַתָּה
  differ in letters, שֶׁלָּךְ / שֶׁלְּךָ do not) must be a choice exercise, never a gap. Other accepted spellings: `א/ב`.
- `LANG.app.store` (`he`) and `LANG.app.col` (`he_`) must never change: users' saved data and shared lessons depend on them.
- **Release**: raise `LANG.app.version` on every change to the pack.

## Check, build, try

With deutsch-trainer cloned next to this folder:

    node ../deutsch-trainer/tools/check-engine.mjs .
    node ../deutsch-trainer/tools/check-course.mjs .
    node ../deutsch-trainer/tools/check-grammar.mjs .
    node ../deutsch-trainer/tools/build-app.mjs . /tmp/site     # the folder must be empty
    (cd /tmp/site && python3 -m http.server)
