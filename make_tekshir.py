"""Avtomatik tarjimani orqaga o'girib tekshirish. python make_tekshir.py : tarjimalar keshi uz-kesh.tsv ga yoziladi (juftlik TAB matn TAB tarjima).
en-kop.json: {dict.txt qatori: [inglizcha ma'nolar]}. To'xtab qolsa, davom etadi. Natijani make_avto.py -y ishlatadi."""
import json, os, re, sys
from make_avto import here, rows, keys, manolar, tozala, KOP
F = here + 'uz-kesh.tsv'
LANG = {'ru': 'rus_Cyrl', 'en': 'eng_Latn', 'uz': 'uzn_Latn'}
def engl(l):  # inglizcha ma'nolarning ikkitasi, qavssiz
    return list(dict.fromkeys(t for g in l if (t := re.sub(r'\s+', ' ', re.sub(r'\([^()]*\)', ' ', g)).strip(' ,;')) and len(t) < 80))[:2]
STOP = set('быть the and for with что как или для при one from into not чего кого'.split())
def ozak(t): return {w[:5] for w in re.findall(r"[^\W\d_]{3,}", t.lower().replace('ё', 'е')) if w not in STOP}
TR = dict(zip('абвгдежзийклмнопрстуфхцчшщъыьэюя', 'a b v g d e j z i y k l m n o p r s t u f x s ch sh sh _ i _ e yu ya'.replace('_', '').split(' ')))
def translit(t): return ''.join(TR.get(c, c) for c in t.lower())
def baholash(R, by, T):
    """i -> [(o'zbekcha, manba tili, orqaga o'girilganda asl ma'noga mos keldimi)]"""
    E = {int(k): v for k, v in json.load(open(here + 'en-kop.json')).items()}; K = {}
    for l in open(F, encoding='utf8'):
        p = l.rstrip('\n').split('\t')
        if len(p) == 3: K[p[0], p[1]] = p[2]
    def f(i):
        lang, g = manolar(i, R, by); out = []; src = ozak(' '.join([*g, R[i][4]])); es = ozak(' '.join(E.get(i, [])))
        l = [(lang, t, T.get(t, ''), ozak(t) if lang == 'en' else src) for t in g]
        if i < KOP and lang == 'ru': l += [('en', t, T.get(t) or K.get(('enuz', t), ''), es) for t in engl(E.get(i, []))]
        for til, t, u, asl in l:
            u = tozala(t, u)
            if not u or re.match(r'\W*(англ|нем|франц|гол)\.', t) or re.search(r'\b(angl|ingl|nem|inglizcha)\b', u): continue
            ok = bool(ozak(K.get(('uz' + til, u), '')) & asl)
            if til == 'en' and u.lower() == t.lower() and re.search(r'( |ss|tion|ing|ight|ck|wh|th|ee|oo|c[aeoul]|y$|w)', u.lower()): ok = False  # tarjima qilinmay qolgan
            if til == 'ru' and set(re.findall(r"[a-z']{4,}", u.lower())) & {w for w in translit(t).split() if re.search(r'(at|it|yat|et|ut|sya|iy)$', w)}: ok = False
            out.append((u, til, ok))
        return out
    return f

if __name__ == '__main__':
    import torch
    from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
    name = 'tahrirchi/dilmash-til'; tok = AutoTokenizer.from_pretrained(name)
    m = AutoModelForSeq2SeqLM.from_pretrained(name, dtype=torch.float16).to('mps').eval()
    K = {}
    if os.path.exists(F):
        for l in open(F, encoding='utf8'):
            p = l.rstrip('\n').split('\t')
            if len(p) == 3: K[p[0], p[1]] = p[2]
    f = open(F, 'a', encoding='utf8')
    def tarjima(a, b, texts):
        l = sorted({t for t in texts if t and (a + b, t) not in K}, key=len); tok.src_lang = LANG[a]; print(a, b, len(l), flush=True)
        for k in range(0, len(l), 256):
            s = l[k:k + 256]; x = tok(s, return_tensors='pt', padding=True).to('mps')
            with torch.inference_mode(): o = m.generate(**x, forced_bos_token_id=tok.convert_tokens_to_ids(LANG[b]), num_beams=1, max_new_tokens=min(60, x['input_ids'].shape[1] + 10))
            for t, u in zip(s, tok.batch_decode(o, skip_special_tokens=True)):
                u = re.sub(r'\s+', ' ', u).strip(); K[a + b, t] = u; f.write(f'{a}{b}\t{t}\t{u}\n')
            f.flush()
    R = rows(); by = keys(R); E = {int(k): v for k, v in json.load(open(here + 'en-kop.json')).items()}
    T = dict(l.rstrip('\n').split('\t') for l in open(here + 'uz-avto.txt', encoding='utf8'))
    kop = [i for i in range(KOP) if R[i][6] == 'a']
    tarjima('en', 'uz', [g for i in kop if R[i][3] == 'ru' for g in engl(E.get(i, [])) if g not in T])
    for part in (kop, [i for i in range(KOP, len(R)) if R[i][6] == 'a']):
        back = {'ru': set(), 'en': set()}
        for i in part:
            lang, g = manolar(i, R, by)
            for t in g: back[lang].add(tozala(t, T.get(t, '')))
            if i < KOP:
                for t in engl(E.get(i, [])): back['en'].add(tozala(t, T.get(t) or K.get(('enuz', t), '')))
        for lang in back: tarjima('uz', lang, back[lang])
