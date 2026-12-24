# python3 make_qolip.py <papka> : qolip1-5.txt -> qoliplar.js. Papkada Tatoeba eksporti: j.bz2 (jpn_sentences), r.bz2 (rus_sentences), l.bz2 (jpn-rus_links)
import bz2,json,os,sys
D=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))+'/'
rd=lambda f:{p[0]:p[2] for p in (l.rstrip('\n').split('\t') for l in bz2.open(f'{D}/{f}','rt'))}
J,R=rd('j.bz2'),rd('r.bz2'); L={}
for l in bz2.open(D+'/l.bz2','rt'):
    a,b=l.split()[:2]
    if b in R: L.setdefault(a,R[b])
S={}; Q=[]; err=[]
for f in ('qolip1.txt','qolip2.txt','qolip3.txt','qolip4.txt','qolip5.txt'):
    for l in open(H+f):
        l=l.rstrip('\n')
        if not l: continue
        if l[0]=='#': sec,n=l[2:].split('|'); S.setdefault(sec,n)
        elif l[0]=='@':
            p=l[1:].split('|')
            if len(p)!=10: err.append(f'{p[0]}: {len(p)} ustun'); continue
            i,lv,q,uz,ru,ul,tur,m,nega,farq=p; Q.append(dict(w=i,cat=sec,lv=int(lv),q=q,uz=uz,ru=ru,ul=ul,tur=tur,m=m,nega=nega,farq=farq,ex=[]))
        elif l[0]=='>':
            p=l[1:].split('|'); i,hl,uz=p[:3]; ja=J.get(i)
            if i=='-': Q[-1]['ex'].append(['',hl,uz,p[3],1]); continue  # Tatoeba'da topilmagan: gapni o'zimiz tuzganmiz
            if not ja or ja.count(hl)<1: err.append(f'{Q[-1]["w"]} {i}: {hl} / {ja}'); continue
            ru=p[3] if len(p)>3 else L.get(i)
            if not ru: err.append(f'{i}: ruscha yo\'q'); continue
            Q[-1]['ex'].append([i,ja.replace(hl,f'[{hl}]',1),uz,ru,int(len(p)>3)])
        else: err.append(l)
print('\n'.join(err)); assert not err
json_=lambda x:json.dumps(x,ensure_ascii=False)
order=list(S); Q.sort(key=lambda q:order.index(q['cat']))
open(H+'qoliplar.js','w').write("// make_qolip.py yasaydi. Yaponcha gaplar: Tatoeba (CC BY 2.0 FR); ex: [Tatoeba raqami, gap, uz, ru, ruscha bizniki]\nconst BOLIM = "+json_(S)+";\nconst QOLIP = [\n"+',\n'.join(map(json_,Q))+'\n];\n')
from collections import Counter
print(len(Q),Counter(q['lv'] for q in Q),Counter(q['cat'] for q in Q),sum(len(q['ex']) for q in Q))
