# python3 make_furi.py : misol gaplardagi har ieroglifning o'qilishi -> furi.js va grammatika/furi.js. Kerak: pip install sudachipy sudachidict_core
# Argument: make_tahlil.py dagi manbalar papkasi (kd.gz uchun). Xatolar furi-tuzat.txt da tuzatiladi. --tekshir: ko'p o'qilishli joylar ro'yxati
import re,sys,os,json
H=os.path.dirname(os.path.abspath(__file__))+'/'
exec(open(H+'make_tahlil.py').read().split("U=dict(")[0]) # K, W, hira, han, al
from sudachipy import Dictionary,SplitMode
T=Dictionary().create(); kj=lambda c:han(c) or c in '々〆ヶ'
FIX=[l.rstrip('\n').split('|') for l in open(H+'furi-tuzat.txt') if l.strip() and l[0]!='#']; used=set()
# doim shu o'qilishda (lug'at rasmiy yoki eski shaklini beradi)
ALWAYS={'私':'わたし','明日':'あした','四月':'しがつ','七月':'しちがつ','四つ':'よっつ','箱':'はこ','米':'こめ','日本':'にほん','日本人':'にほんじん'}
QOIDA=[('二十日','はつか'),('二十歳','はたち'),('四月','しがつ'),('七月','しちがつ'),('九月','くがつ'),('四時','よじ'),('九時','くじ'),('七時','しちじ'),('四年','よねん'),('一泊','いっぱく'),('一冊','いっさつ'),('一回','いっかい'),('一週間','いっしゅうかん'),('三百','さんびゃく'),('(?<!二)十歳','じゅっさい'),('(?<=[０１３４６８013468])分(?!の)','ぷん'),('(?<=[３3])匹','びき')] # son bilan birga o'qilish
def units(s,r): # so'zni ieroglif:o'qilish bo'laklariga ajratadi
    if not any(map(kj,s)): return []
    r=hira(r)
    if 'ヶ' not in s and '〆' not in s:
        a=al(s,r)
        if a:
            o=[];i=0
            for c,t,k in a:
                if k: o.append((i,c,t))
                i+=1
            return o
    i=0
    while i<len(s) and not kj(s[i]) and r[:1]==hira(s[i]): i+=1; r=r[1:]
    j=len(s)
    while j>i and not kj(s[j-1]) and r[-1:]==hira(s[j-1]): j-=1; r=r[:-1]
    return [(i,s[i:j],r)]
def furi(x):
    b=x[4].index('['); e=x[4].index(']')-1; ex=x[4].replace('[','').replace(']',''); U=[]; pos=0
    for m in T.tokenize(ex,SplitMode.C):
        s,r=m.surface(),hira(m.reading_form()); p=ex.index(s,pos); pos=p+len(s); nx=ex[pos:pos+1]; pv=ex[p-1:p]
        if s in ALWAYS: r=ALWAYS[s]
        if s[0]=='言' and r[:1]=='ゆ': r='い'+r[1:]
        if s=='種' and r=='しゅ' and nx in 'をがかのはに' and '起源' not in ex: r='たね'
        if s=='何': r='なん' if nx in 'でてのだと' and nx or kj(nx) and nx!='一' else 'なに'
        if s[:1]=='通' and r=='とおり' and pv and kj(pv): r='どおり'
        d=re.match('[０-９0-9]+',s)
        if d and s[d.end():] in ('万','千','億','万円','千円','億円'): # raqamlar o'qilishsiz qoladi
            q=d.end(); U+=[(p+q+i,c,{'万':'まん','千':'せん','億':'おく','円':'えん'}[c]) for i,c in enumerate(s[q:])]; continue
        u=units(s,r)
        if any(len(c)>1 for _,c,_ in u) and len(m.split(SplitMode.A))>1: # butun holda bo'linmasa, qisqa bo'laklar bilan
            v=[]; q=0
            for n in m.split(SplitMode.A): v+=[(q+i,c,t) for i,c,t in units(n.surface(),n.reading_form())]; q+=len(n.surface())
            u=v
        U+=[(p+i,c,t) for i,c,t in u]
    fix=[(n.start(),n.group(),r) for g,r in QOIDA for n in re.finditer(g,ex)]
    if ex[b:e]==x[0]: fix.append((b,x[0],x[1]))
    for k,v in FIX:
        if k in ex:
            s,r=v.split('='); fix.append((ex.index(k)+k.index(s),s,r)); used.add(k)
    for p,s,r in fix:
        U=[u for u in U if u[0]+len(u[1])<=p or u[0]>=p+len(s)]+[(p+i,c,t) for i,c,t in units(s,r)]
    U.sort()
    cov=set(i for p,c,_ in U for i in range(p,p+len(c))); assert all(i in cov for i,c in enumerate(ex) if kj(c)),(ex,U)
    assert all(re.fullmatch('[ぁ-ゖー]+',r) for *_,r in U),(ex,U)
    return ex,U
R=[(x,*furi(x)) for x in W]
# grammatika: kalit "qolip id.gap raqami", belgilangan qism qolip bo'lgani uchun o'qilishi gapdan olinadi
G=[(f"{q['w']}.{i}",*furi(['','','','',e[1]])) for q in json.loads('['+open(H+'grammatika/qoliplar.js').read().split('const QOLIP = [')[1].rsplit('];',1)[0]+']') for i,e in enumerate(q['ex'])]
print('ishlatilmagan tuzatish:',[k for k,_ in FIX if k not in used])
open(H+'grammatika/furi.js','w').write("// make_furi.py yasaydi: qolip id.gap raqami|ierogliflar o'qilishi\nconst FURI_RAW = `\n"+'\n'.join(k+'|'+' '.join(f'{c}:{r}' for _,c,r in U) for k,ex,U in G)+'\n`;\n')
open(H+'furi.js','w').write("// make_furi.py yasaydi: so'z|misol gapdagi ierogliflar o'qilishi, tartib bilan. O'qilish: Sudachi, xatolari furi-tuzat.txt da tuzatilgan\nconst FURI_RAW = `\n"+'\n'.join(x[0]+'|'+' '.join(f'{c}:{r}' for _,c,r in U) for x,ex,U in R)+'\n`;\n')
for x,ex,U in R: # belgilangan so'z kartochkadagi o'qilishi bilan bir xil bo'lsin
    b,e=x[4].index('['),x[4].index(']')-1; h=[u for u in U if b<=u[0]<e]; c=units(x[0],x[1]) if any(map(kj,x[0])) else []
    if h and c and (h[0][2]!=c[0][2] and h[0][1]==c[0][1]): print('solishtiring:',x[0],x[1],ex,h[0])
print(len(R),'gap',sum(len(U) for *_,U in R),"bo'lak")
if '--tekshir' in sys.argv:
    from collections import defaultdict
    M=defaultdict(lambda:defaultdict(list)); base=lambda r:r.translate(str.maketrans('がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ','かきくけこさしすせそたちつてとはひふへほはひふへほ'))
    for x,ex,U in R:
        for m in T.tokenize(ex,SplitMode.C):
            s=m.surface()
            if len(s)==1 and kj(s) or s in('行った','行って','開く','開いた','開いて','入る','止める','止めた','辛い','空いて','家','方','人気','大人','市場','一日','二十日','上手','下手','今日','昨日','細々','避け','抱い','抱く','怒っ','怒る','通っ','通う','汚れ','埋め','注い','解い','描い','描く','被っ','増し','生地','工夫','一時','最中','仮名','名人','心中','末期','何時','背','歩','側','傍'):
                p=ex.find(s,m.begin()); t=''.join(r for q,c,r in U if p<=q<p+len(s)); M[s][t].append(ex[max(0,p-4):p+len(s)+3])
    for s,d in sorted(M.items()): print(s,' / '.join(f"{t}: "+', '.join(l) for t,l in d.items()))
