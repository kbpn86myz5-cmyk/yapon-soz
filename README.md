# So'z daftar

Yaponcha so'zlarni o'rganish uchun ilova (N3–N1, o'zbekcha va ruscha tarjima). Internetsiz ham ishlaydi.

Manbalar:
- Lug'at (`dict.txt`): [JMdict](https://www.edrdg.org/jmdict/j_jmdict.html), EDRDG, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). `make_dict.py` bilan qisqartirilgan.
- O'zbekcha qidiruv (`uz.txt`): [Wiktionary](https://kaikki.org), CC BY-SA 4.0, va qo'lda yozilgan `uz-n5.txt`. `make_uz.py` bilan yig'ilgan.
- So'z tahlili (`tahlil.js`): JMdict, [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) (CC BY-SA 4.0) va [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) `dictionary.txt` ([LGPL](https://www.gnu.org/licenses/lgpl-3.0.html), Unihan va CJKlib asosida). `make_tahlil.py` yig'adi, ieroglif ma'nolari `kanji-uz.txt` da qo'lda yozilgan, matnlarni `izoh.js` tuzadi.
- Misol gaplarning ko'pi: [Tatoeba](https://tatoeba.org), [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/).

Test: `node test.js`

Eslatmalar: `eslatma.ics` ni `node make_ics.js` yasaydi (90 kun, 2026-12-23 dan). iPhone Taqvimi unga obuna bo'ladi.
