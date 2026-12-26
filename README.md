# So'z daftar

Yaponcha so'zlarni o'rganish uchun ilova (N5–N1, o'zbekcha va ruscha tarjima). Internetsiz ham ishlaydi.

Manbalar:
- Lug'at (`dict.txt`): [JMdict](https://www.edrdg.org/jmdict/j_jmdict.html), EDRDG, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). `make_dict.py` bilan qisqartirilgan.
- O'zbekcha qidiruv (`uz.txt`): [Wiktionary](https://kaikki.org), CC BY-SA 4.0, va qo'lda yozilgan `uz-n5.txt`. `make_uz.py` bilan yig'ilgan.
- Lug'atdagi o'zbekcha tarjima (`dict.txt`, 6-ustun): ko'p uchraydigan so'zlar `uz-qol.txt` da qo'lda yozilgan (`so'z|o'qilishi|o'zbekcha`), qolgani [Dilmash](https://huggingface.co/tahrirchi/dilmash-til) modeli bilan avtomatik (`make_avto.py`, natijasi `uz-avto.txt`), ilovada «Avtomatik tarjima» deb belgilanadi. Avtomatik tarjima orqaga o'girib tekshirilgan (`make_tekshir.py`, `uz-kesh.tsv`, `en-kop.json`): mos kelmagani `s` belgisi bilan, ilovada «Taxminiy o'zbekchasi». Xato tarjimani tuzatish: so'zni `uz-qol.txt` ga yozing, `python3 make_avto.py -y` ni yurgizing va `yapon-soz-dict-N` raqamini `sw.js` hamda `index.html` da oshiring.
- So'z tahlili (`tahlil.js`): JMdict, [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) (CC BY-SA 4.0) va [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) `dictionary.txt` ([LGPL](https://www.gnu.org/licenses/lgpl-3.0.html), Unihan va CJKlib asosida). `make_tahlil.py` yig'adi, ieroglif ma'nolari `kanji-uz.txt` da qo'lda yozilgan, matnlarni `izoh.js` tuzadi.
- Misol gaplarning ko'pi: [Tatoeba](https://tatoeba.org), [CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/).
- N5 va N4 so'zlari: [open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks) (tanos.co.uk) ro'yxati bo'yicha tanlangan, unda yo'q salomlashuv, oy nomlari va sanoq so'zlar qo'shilgan. Misollarini o'zimiz tuzganmiz.

- Kitoblar (`kitob.js`): 新完全マスター N2 語彙 darslari va 漢字 回 lari tartibi. Kitoblardan faqat so'z va ieroglif ro'yxati olingan; tarjima va misollar o'zimizniki. `QISQA`: faqat qisqa ma'nosi bor so'zlar.
- Furigana (`furi.js`): `make_furi.py` [Sudachi](https://github.com/WorksApplications/SudachiPy) (Apache 2.0) bilan yasaydi, xatolari `furi-tuzat.txt` da tuzatiladi. `words.js` dagi gap o'zgarsa, qayta yurgizing. O'zlashtirish qoidasi va yashirish: `furigana.js`.

Test: `node test.js & node test-lugat.js & node grammatika/test.js & wait`

Eslatmalar: `eslatma.ics` ni `node make_ics.js` yasaydi (90 kun, 2026-12-23 dan). iPhone Taqvimi unga obuna bo'ladi.

## Grammatika

`grammatika/`: `qolip1.txt`–`qolip5.txt` matnlari: `@id|daraja|qolip|uz|ru|qo'shilishi|turi|W yoki T|nega|farqi`, misol `>Tatoeba raqami|belgilanadigan qism|uz|ru (Tatoeba'da bo'lmasa)`, o'zimiz tuzgan gap `>-|gap [belgi] bilan|uz|ru`. W: kelib chiqishi Wiktionary bilan solishtirilgan, T: so'z tarkibidan chiqarilgan izoh. `make_qolip.py` ulardan `qoliplar.js` yasaydi. `kitob.js`: スピードマスター N3 va N2 darslari qaysi qoliplardan iboratligi. Sinov: `node grammatika/test.js`. O'zgarishdan keyin `grammatika/sw.js` dagi raqamni oshiring.
