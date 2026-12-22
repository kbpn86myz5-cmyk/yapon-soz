"""JMdict.gz -> dict.txt. python3 -I make_dict.py JMdict.gz dict.txt
Manba: http://ftp.edrdg.org/pub/Nihongo/JMdict.gz
Qator: so'z TAB o'qilishi TAB boshqa yozilishlari TAB til TAB tarjima; ko'p ishlatiladiganlar oldinda."""
import gzip, html, re, sys, unicodedata
common, rest, e = [], [], []
def clean(t): return re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', html.unescape(t))).strip()
def split_ru(t):  # "1) a; {~no} b" -> a, b
    t = re.sub(r'\{[^{}]*\}', '', clean(t))
    return [p for p in (re.sub(r'^\W*(\d+\)|[а-я]\))\s*', '', p).strip(' ,;:') for p in t.split(';')) if re.search(r'\w', p)]
for line in gzip.open(sys.argv[1], 'rt', encoding='utf8'):
    if line.startswith('<entry>'): e = []
    e.append(line)
    if not line.startswith('</entry>'): continue
    x = ''.join(e)
    keb, reb = [[clean(k).replace(' ', '') for k in re.findall(r, x)] for r in (r'<keb>(.+?)</keb>', r'<reb>(.+?)</reb>')]
    ru = re.findall(r'<gloss xml:lang="rus"[^>]*>(.+?)</gloss>', x)
    en = re.findall(r'<gloss(?: g_type="\w+")?>(.+?)</gloss>', x)
    kana = '&uk;' in x.split('</sense>')[0]
    w = reb[0] if kana or not keb else keb[0]
    others = [k for k in keb + reb[1:] if k != w]
    g = [p for t in ru for p in split_ru(t)]
    lang = 'ru' if g else 'en'
    g = list(dict.fromkeys(g or map(clean, en)))[:4]
    if not g: continue
    (common if '_pri>' in x else rest).append('\t'.join([w, reb[0], ' '.join(others), lang, '; '.join(g)]))
open(sys.argv[2], 'w', encoding='utf8').write('\n'.join(common + rest))
print(len(common), len(rest))
