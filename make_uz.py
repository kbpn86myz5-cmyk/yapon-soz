"""O'zbekcha qidiruv: uz.txt. python3 -I make_uz.py JMdict.gz uz.jsonl ru-uz.jsonl
uz.jsonl, ru-uz.jsonl: kaikki.org (Wiktionary, CC BY-SA 4.0). uz-n5.txt: qo'lda yozilgan oddiy so'zlar.
Qator: so'z TAB o'qilishi TAB o'zbekcha TAB x (tarjima sifatida ko'rsatiladi) yoki har bir so'zga raqam (faqat qidirish uchun; 0: eng yaqin ma'no)."""
import collections, gzip, html, json, os, re, sys, unicodedata
here = os.path.dirname(os.path.abspath(__file__)) + '/'
def clean(t): return re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', html.unescape(t))).strip()
CYR = dict(zip('абвгдежзийклмнопрстуфхцчшъэқғҳўыь', ['a','b','v','g','d','e','j','z','i','y','k','l','m','n','o','p','r','s','t','u','f','x','s','ch','sh',"'",'e','q',"g'",'h',"o'",'i',''])) | {'ё': 'yo', 'ю': 'yu', 'я': 'ya'}
def latin(t):
    t = re.sub("[‘’ʻʼ`´]", "'", clean(t).lower())
    return ''.join(CYR.get(c, c) for c in re.sub(r'(^|[\sаеёиоуўэюя])е', r'\1ye', t))
def terms(g):  # "мед. полнокровие, гиперемия (о крови)" -> ikkita atama
    g = re.sub(r'\([^()]*\)', '', clean(g).lower().replace('ё', 'е'))
    g = re.sub(r'^((перен|разг|устар|прост|книжн|[а-я]{2,8})\. )+', '', g)
    return [p for p in (re.sub(r'^(a|an|the) ', '', x.strip(' .!?')) for x in re.split('[,;]', g)) if p and len(p.split()) <= 3]

rows = [l.rstrip('\n').split('\t') for l in open(here + 'dict.txt', encoding='utf8')]
order = {(r[0], r[1], r[2]): i for i, r in enumerate(rows)}
gloss = {'en': collections.defaultdict(dict), 'ru': collections.defaultdict(dict)}   # atama -> {qator: nechanchi ma'no}
def add(lang, i, pos, text):
    for t in terms(text): gloss[lang][t].setdefault(i, pos)
e = []
for line in gzip.open(sys.argv[1], 'rt', encoding='utf8'):
    if line.startswith('<entry>'): e = []
    e.append(line)
    if not line.startswith('</entry>'): continue
    x = ''.join(e)
    keb, reb = [[clean(k).replace(' ', '') for k in re.findall(r, x)] for r in (r'<keb>(.+?)</keb>', r'<reb>(.+?)</reb>')]
    w = reb[0] if '&uk;' in x.split('</sense>')[0] or not keb else keb[0]
    i = order.get((w, reb[0], ' '.join(k for k in keb + reb[1:] if k != w)))
    if i is None: continue
    for n, t in enumerate(re.findall(r'<gloss(?: g_type="\w+")?>(.+?)</gloss>', x)): add('en', i, n, t)
for i, r in enumerate(rows):
    if r[3] == 'ru':
        for n, t in enumerate(r[4].split('; ')): add('ru', i, n, t)

out, by = {}, collections.defaultdict(list)
for i, (w, r, alt, *_) in enumerate(rows):
    for k in {w, r, *alt.split()}: by[k].append(i)
for l in open(here + 'uz-n5.txt', encoding='utf8'):
    w, uz = l.rstrip('\n').split('|')
    c = by.get(w) or by.get(re.sub('(する|と)$', '', w))
    if not c: sys.exit('lug\'atda yo\'q: ' + w)
    out[min(c, key=lambda i: (rows[i][0] != w, i))] = uz.replace(';', ',')
pairs = collections.defaultdict(dict)   # (til, atama) -> o'zbekcha
for l in open(sys.argv[2], encoding='utf8'):
    d = json.loads(l)
    for n, s in enumerate(d.get('senses', [])):
        if 'form_of' in s or 'alt_of' in s: continue
        for g in s.get('glosses', [])[-1:]:
            for t in terms(g): pairs['en', t].setdefault(latin(d['word']), n)
for l in open(sys.argv[3], encoding='utf8'):
    d = json.loads(l)
    if d.get('lang_code') == 'uz':
        for n, s in enumerate(d.get('senses', [])):
            for g in s.get('glosses', [])[-1:]:
                for t in terms(g): pairs['ru', t].setdefault(latin(d['word']), n)
    elif d.get('lang_code') == 'ru':
        for t in d.get('translations', []):
            if t.get('lang_code') == 'uz' and t.get('word'):
                for u in re.split('[,;/]', t['word']): pairs['ru', d['word'].lower().replace('ё', 'е')].setdefault(latin(re.sub(r'\(.*?\)', '', u)), 0)
for (lang, t), uzs in pairs.items():
    hits = sorted(gloss[lang].get(t, {}).items(), key=lambda h: (min(h[1], 2), h[0]))[:6]
    for u in sorted(uzs):
        if not re.fullmatch(r"[a-z' -]{2,40}", u): continue
        for i, pos in hits:
            o = out.setdefault(i, {})
            if isinstance(o, dict): o[u] = min(o.get(u, 9), min(pos, 4) + min(uzs[u], 4))
open(here + 'uz.txt', 'w', encoding='utf8').write('\n'.join('\t'.join([*rows[i][:2], *((o, 'x') if isinstance(o, str) else (', '.join(o), ''.join(map(str, o.values()))))]) for i, o in sorted(out.items())))
print(len(out), sum(isinstance(o, str) for o in out.values()))
