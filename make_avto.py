"""Kam uchraydigan so'zlarga avtomatik o'zbekcha tarjima: dict.txt -> uz-avto.txt (izoh TAB o'zbekcha).
python make_avto.py (tarjima), keyin make_avto.py -y (dict.txt ga yig'ish). Qo'lda yozilganlari: uz-qol.txt, uz.txt.
(torch, transformers<5, sentencepiece kerak). To'xtab qolsa, qolgan joyidan davom etadi.
Model: https://huggingface.co/tahrirchi/dilmash-til (NLLB-200 asosida)."""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)) + '/'
JP = r'[\u3040-\u30ff\u3400-\u9fff々【】]'
KOP = 24000  # dict.txt boshidagi ko'p ishlatiladigan so'zlar: ikkita ma'no, qolganiga bitta

def ref(tr):  # "(см.) きびしい" -> きびしい
    m = re.search(r'^\W*(?:[а-я]+\. ?)*см\.\)?\s*([\u3040-\u30ff\u3400-\u9fff々]+)(?:【(.+?)】)?', tr)
    return m and [k for k in (m[2], m[1]) if k]
def izohlar(tr, n):  # tarjimaga beriladigan toza ma'nolar
    out = []
    for g in re.split(r'; (?![^()]*\))', tr):
        t = re.sub(r'\([^()]*\)', ' ', re.sub(r'\([^()]*\)', ' ', g))
        t = re.sub(r'\s+', ' ', re.sub(r'^\s*\d+[.)]\s*', '', t)).strip(' ,;:()')
        if not re.search(r'[^\W\d_]{2}', t):
            t = re.sub(r'[()]', '', g).strip(' ,;:')
            if re.search(r'\w\.$', t) or len(t) < 2: continue
        if re.search(JP, t) or len(t) > 130: continue
        if t not in out: out.append(t)
    return out[:n]
def rows(): return [l.rstrip('\n').split('\t') for l in open(here + 'dict.txt', encoding='utf8')]
def keys(R):
    by = {}
    for i, r in enumerate(R):
        for k in {r[0], r[1], *r[2].split()}: by.setdefault(k, i)
    return by
def manolar(i, R, by):  # (til, izohlar); faqat havola bo'lsa, o'sha so'zniki
    r = R[i]; g = izohlar(r[4], 2 if i < KOP else 1)
    if not g and (k := ref(r[4])):
        j = next((by[x] for x in k if x in by), None)
        if j is not None and j != i: return R[j][3], izohlar(R[j][4], 2)
    return r[3], g

# Yig'ish: dict.txt ga 6-ustun (o'zbekcha) va 7-ustun (q: qo'lda, a: avtomatik va tekshiruvdan o'tgan, s: shubhali) qo'shiladi. Takror yurgizsa ham bo'ladi
def tozala(src, u):
    u = re.sub('[‘’ʻʼ`´]', "'", u); u = re.sub(r"\s+'\s*(?=[a-z])", "'", u).strip(' .,;:')
    u = re.sub(r"\b([\w']+)( \1\b)+", r'\1', re.sub(r'[\[\]]', '', u))  # model takrorlab yuborgan so'zlar
    u = ', '.join(dict.fromkeys(x.strip() for x in re.split('[,;]', u) if x.strip())); w = re.findall(r"[\w']+", u.lower())
    if not w or re.search(r'[\u0400-\u04ff\u3040-\u30ff\u3400-\u9fff\t]', u) or len(u) > 2.5 * len(src) + 25: return ''
    if len(w) > 3 and len(set(w)) < .6 * len(w): return ''
    return u if src[:1].isupper() else u[:1].lower() + u[1:]
def yig():
    from make_tekshir import baholash
    R = rows(); by = keys(R); qol = {}
    for l in open(here + 'uz.txt', encoding='utf8'):
        p = l.rstrip('\n').split('\t')
        if p[3] == 'x': qol[p[0], p[1], 0] = p[2]
    for l in open(here + 'uz-qol.txt', encoding='utf8'):
        w, r, u, *k = l.rstrip('\n').split('|'); qol[w, r, int(k[0]) if k else 0] = u  # 4-qism: bir xil yozilgan so'zlarning nechanchisi
    T = dict(l.rstrip('\n').split('\t') for l in open(here + 'uz-avto.txt', encoding='utf8')); n = {'q': 0, 'a': 0, 's': 0, '': 0}; out = []; seen = {}
    baho = baholash(R, by, T)
    for i, r in enumerate(R):
        k = r[0], r[1]; seen[k] = seen.get(k, -1) + 1; u = qol.pop((*k, seen[k]), ''); f = 'q' if u else ''
        if not u:
            c = baho(i); ok = [x for x in c if x[2]]
            if ok:  # har manba tilidan bittadan
                u = ', '.join(dict.fromkeys(p for t in ('ru', 'en') for x in [y for y in ok if y[1] == t][:1 if i < KOP and r[3] == 'ru' else 2] for p in x[0].split(', '))); f = 'a'
            elif c: u, f = c[0][0], 's'
        n[f] += 1; out.append('\t'.join([*r[:5], u, f]))
    assert not qol, qol
    open(here + 'dict.txt', 'w', encoding='utf8').write('\n'.join(out)); print(n)

if __name__ == '__main__' and '-y' in sys.argv: yig()
elif __name__ == '__main__':
    import torch
    from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
    R = rows(); by = keys(R); F = here + 'uz-avto.txt'
    done = {l.split('\t')[0] for l in open(F, encoding='utf8')} if os.path.exists(F) else set()
    todo = {'ru': {}, 'en': {}}
    for i in range(len(R)):
        lang, g = manolar(i, R, by)
        for t in g:
            if t not in done: todo[lang].setdefault(t, i)
    print({k: len(v) for k, v in todo.items()}, flush=True)
    if '-n' in sys.argv: sys.exit()
    name = 'tahrirchi/dilmash-til'; tok = AutoTokenizer.from_pretrained(name)
    m = AutoModelForSeq2SeqLM.from_pretrained(name, dtype=torch.float16).to('mps').eval()
    with open(F, 'a', encoding='utf8') as f:
        # avval ko'p ishlatiladiganlar, ichida uzunligi bo'yicha
        for part in (lambda i: i < KOP, lambda i: i >= KOP):
            for lang, src in (('ru', 'rus_Cyrl'), ('en', 'eng_Latn')):
                l = sorted((t for t, i in todo[lang].items() if part(i)), key=len); tok.src_lang = src
                for k in range(0, len(l), 256):
                    s = l[k:k + 256]; b = tok(s, return_tensors='pt', padding=True).to('mps')
                    with torch.inference_mode(): o = m.generate(**b, forced_bos_token_id=tok.convert_tokens_to_ids('uzn_Latn'), num_beams=1, max_new_tokens=b['input_ids'].shape[1] + 12)
                    for a, u in zip(s, tok.batch_decode(o, skip_special_tokens=True)): f.write(a + '\t' + re.sub(r'\s+', ' ', u).strip() + '\n')
                    f.flush()
                    if k // 256 % 50 == 0: print(lang, k, len(l), flush=True)
