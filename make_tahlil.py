# python3 make_tahlil.py <papka> : tahlil.js ni yasaydi. Papkada: jm.gz (JMdict_e.gz), kd.gz (kanjidic2.xml.gz), mmh.txt (makemeahanzi dictionary.txt)
import re,json,sys,gzip,os,xml.etree.ElementTree as ET
D=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))+'/'
K={}
for c in ET.parse(gzip.open(D+'/kd.gz')).getroot().iter('character'):
    g=c.find('reading_meaning/rmgroup')
    if g is not None: K[c.findtext('literal')]=dict(on=[r.text for r in g.findall('reading') if r.get('r_type')=='ja_on'],kun=[r.text for r in g.findall('reading') if r.get('r_type')=='ja_kun'],st=c.findtext('misc/stroke_count'))


W=[l.rstrip('\n').split('|') for l in open(H+'words.js') if l.count('|')>=7 and not l.startswith('//')]
hira=lambda s:''.join(chr(ord(c)-96) if 'ァ'<=c<='ヶ' else c for c in s)
VO=dict(zip('かきくけこさしすせそたちつてとはひふへほ','がぎぐげござじずぜぞだぢづでどばびぶべぼ')); PO=dict(zip('はひふへほ','ぱぴぷぺぽ'))
han=lambda c:'\u3400'<=c<='\u9fff'
def cand(k,first,last):
    r={}
    def add(s,t):
        if s: r.setdefault(s,t)
    d=K[k]
    base=[]
    for o in d['on']: base.append((hira(o).strip('-'),'o'))
    for u in d['kun']:
        u=u.strip('-'); a,_,b=u.partition('.')
        base.append((a,'k'))
        if b:
            base.append((a+b,'k'))
            for i in range(1,len(b)): base.append((a+b[:i],'k'))
            tr=dict(zip('うくぐすつぬぶむる','いきぎしちにびみり'))
            if b[-1] in tr: base.append((a+b[:-1]+tr[b[-1]],'k'))
            if b[-1]=='る' and len(b)>1: base.append((a+b[:-1],'k'))
    for s,t in base: add(s,t)
    for s,t in base:
        v=[(s,t)]
        if not first and s:
            if s[0] in VO: v.append((VO[s[0]]+s[1:],t+'r'))
            if s[0] in PO: v.append((PO[s[0]]+s[1:],t+'p'))
        for q,u in v:
            add(q,u)
            if not last and len(q)>1 and q[-1] in 'つちくき': add(q[:-1]+'っ',u+'s')
    return r
def al(w,r):
    n=len(w); best=[]
    def go(i,j,acc):
        if len(best)>200: return
        if i==n:
            if j==len(r): best.append(acc)
            return
        c=w[i]
        if c=='々': p=next(a for a in reversed(acc) if a[1] and a[1]!='々'); k=w[i-1]
        else: k=c
        if han(k) or c=='々':
            kk=k
            for s,t in cand(kk,i==0,i==n-1).items():
                if r.startswith(s,j): go(i+1,j+len(s),acc+[(c,s,t)])
        elif j<len(r) and hira(c)==hira(r[j]): go(i+1,j+1,acc+[(c,r[j],'')])
    go(0,0,[])
    sc=lambda a:(sum(len(t)-1 for _,_,t in a if t), -sum(1 for x,y in zip(a,a[1:]) if x[2][:1]==y[2][:1]))
    return min(best,key=sc) if best else None
U=dict(re.findall(r'(\S):(.*?)(?=\s+\S:|\s*$)',open(H+'kanji-uz.txt').read(),re.S))
# lug'atda alohida yo'q qismlar (kalitlar) ma'nosi
RAD=dict(p.split(':') for p in "氵:suv,扌:qo'l,木:daraxt,亻:odam,辶:yo'l yurish,糹:ip,宀:tom,艹:o't,⺼:tana,禾:boshoqli ekin,刂:pichoq,忄:yurak,攵:urish harakati,⺮:bambuk,彳:yurish,又:qo'l,十:o'n,田:dala,釒:metall,八:sakkiz; bo'lish,頁:bosh,隹:qush,尸:tana,礻:ilohiy narsa,疒:kasallik,犬:it,灬:olov,飠:ovqat,羊:qo'y,犭:hayvon,冫:muz,巾:mato,耳:quloq,罒:to'r,斤:bolta,酉:xum,殳:qurol,衤:kiyim,囗:o'rab turgan devor,厂:qoya,幺:ip,糸:ip,爫:changal,户:eshik,匕:qoshiq,里:qishloq,鬼:arvoh,斗:cho'mich,戈:nayza,二:ikki,舟:qayiq,寺:ibodatxona,林:o'rmon,尺:o'lchov,魚:baliq,帚:supurgi,云:bulut,曰:aytish,三:uch,六:olti,豆:dukkak,豕:cho'chqa,鳥:qush,千:ming,弟:uka,川:daryo,龍:ajdar,男:erkak".split(','))
M={}
for l in open(D+'/mmh.txt'): x=json.loads(l); M[x['character']]=x
ons=lambda k:[hira(o).strip('-') for o in K.get(k,{}).get('on',[])]
# qisqargan yoki kelib chiqishi bahsli shakllar: tuzilishi aytilmaydi
TASHLA=set('芸教我大生王夫貝谷衰替直東石全屋徒告会天典走弁肘宣幾世平卒異元左少片農')
def qism(k):
    if k in TASHLA: return ''
    e=M.get(k,{}).get('etymology',{}); uz=lambda c:RAD.get(c) or U.get(c)
    if e.get('type')=='pictophonetic':
        s,p=e.get('semantic'),e.get('phonetic')
        same=[o for o in ons(k) if p and o in ons(p)]
        # tovush qismi faqat yaponcha on o'qilishi ham bir xil bo'lsa aytiladi
        if s and uz(s) and same: return f'f{s}{p}{same[0]}'
    if e.get('type')=='ideographic':
        ps=[c for c in M[k]['decomposition'] if not '\u2ff0'<=c<='\u2fff']
        if 2<=len(ps)<=3 and all(uz(c) for c in ps): return 'i'+''.join(ps)
    if e.get('type')=='pictographic': return 'p'
    return ''
# JMdict'da alohida maqolasi yo'q yasama so'zlar: turkumi qo'lda
YASAMA={'はず':'n','足を延ばす':'exp v5s','温め直す':'v5s vt','痛み出す':'v5s vi','一段と':'adv','収穫量':'n','新年度':'n','ずらりと':'adv','正確さ':'n','選挙活動':'n','相互に':'adv','ただの':'adj-f','旅番組':'n','中華風':'n adj-no','疲れ気味':'adj-na n','日本産':'n adj-no','恥ずかしがり':'n adj-na','各分野':'n','年代別':'n adj-no'}
# omonim: to'g'ri yozuv shu turkumdagisi; SURUSIZ: する bilan fe'l bo'lishi kam uchraydi, shakllari ko'rsatilmaydi
TANLA={'いる':'v1','ああ':'int','なんか':'pn','そう':'adv','はく':'v5k','ふく':'v5k','ほうぼう':'adv','あの':'adj-pn'}
SURUSIZ=set('帽子 プール ポスト 将来 暇 幸い 梯子 表紙 現在 都合 在庫 タイプ 十分 科学 評判 教授 芝居 ノート どうぞ プログラム 慣習 利益 密接 野生'.split())
X=gzip.open(D+'/jm.gz','rt').read(); want={w[0]:w[1] for w in W}; E={}
for e in re.findall(r'<entry>(.*?)</entry>',X,re.S):
    rb=re.findall(r'<reb>(.*?)</reb>',e)
    for w in set(re.findall(r'<[kr]eb>(.*?)</[kr]eb>',e)):
        if want.get(w) in rb: E.setdefault(w,[]).append(e)
KEEP={'n','vs','vt','vi','adj-i','adj-na','adj-no','adv','adv-to','exp','int','conj','suf','pref','n-suf','ctr','pn','adj-pn','adj-f','v1','vk','adj-ix','num'}
MISC={'uk','hum','hon','pol','col','form','on-mim','id','proverb','yoji','arch','derog','sl','fam','joc','rare','dated'}
FLD={'comp','law','econ','finc','bus','med','physics','chem','math','biol','ling','sports','Buddh','Shinto','music','mil','archit','baseb','food','engr','elec','geol','astron','bot','zool','gramm'}
out=[]; kj=''
for w in W:
    es=E.get(w[0]) or ['<sense>'+''.join(f'<pos>&{q};</pos>' for q in YASAMA[w[0]].split())+'</sense>']; e=max(es,key=lambda e:(f'<pos>&{TANLA.get(w[0])};' in e, w[0]==w[1] and ('<keb>' not in e or '&uk;' in e.split('</sense>')[0]), len(re.findall('<(?:ke|re)_pri>',e)), -es.index(e))) # kana so'z: avval odatda kana bilan yoziladigani
    sn=re.findall(r'<sense>(.*?)</sense>',e,re.S); f=lambda t,s:re.findall(rf'<{t}>&(.*?);',s)
    p=f('pos',sn[0]); a=[q for q in f('pos',e) if q in('vs','vt','vi') and not(q=='vs' and w[0] in SURUSIZ)]
    code=[q for q in dict.fromkeys(p+a) if q in KEEP or q.startswith(('v5','v1')) or q.startswith('vs-')]
    m=[q for q in dict.fromkeys(f('misc',sn[0])) if q in MISC]; fl=[q for q in dict.fromkeys(f('field',sn[0])) if q in FLD]
    ant=list(dict.fromkeys(re.split('・',t)[0] for t in re.findall(r'<ant>(.*?)</ant>',sn[0])))[:2]
    ls=re.findall(r'<lsource([^>]*?)/?>(?:([^<]*)</lsource>)?',e)
    src=''
    if ls:
        g=re.search('xml:lang="(...)"',ls[0][0]); src=(g[1] if g else 'eng')+':'+ls[0][1]
    # hech qaysi bo'lagi lug'at o'qilishiga tushmasa: butun so'zga berilgan o'qilish (熟字訓) yoki istisno
    h=any(han(c) for c in w[0]); s=al(w[0],w[1]) if h else None
    kb=next((b for b in re.findall(r'<k_ele>(.*?)</k_ele>',e,re.S) if f'<keb>{w[0]}</keb>' in b),'')
    if '&ateji;' in kb: m.append('ateji')
    seg='/'.join(f'{c}:{r}:{t}' if t else c for c,r,t in s) if s else ('?' if h else '')
    if not code: code=YASAMA[w[0]].split()
    out.append('|'.join([w[0],' '.join(code),' '.join(m),' '.join(fl),seg,','.join(ant),src])); kj+=w[0]
kj+=''.join(re.findall(r'^\["[\d–]+", "\d+", "(.+?)"\]',open(H+'kitob.js').read(),re.M)) # kanji kitobidagi hamma ieroglif
ks=list(dict.fromkeys(c for c in kj if han(c)))
assert not [k for k in ks if k not in U],'kanji-uz.txt da yoq: '+' '.join(k for k in ks if k not in U)
kl=['|'.join([k,U[k],' '.join(K[k]['on'][:3]),' '.join(K[k]['kun'][:4]),K[k]['st'],qism(k)]) for k in ks]
rad={c:v for c,v in RAD.items()}
open(H+'tahlil.js','w').write("// make_tahlil.py yasaydi, qo'lda o'zgartirmang. Manbalar: JMdict, KANJIDIC2 (EDRDG, CC BY-SA 4.0), Make Me a Hanzi (LGPL)\n"
 +'const QISM_UZ = '+json.dumps(rad,ensure_ascii=False)+';\n// ieroglif|ma\'nosi|on|kun|chiziqlar|tuzilishi (f: ma\'no qismi, tovush qismi, umumiy o\'qilish; i: qismlar; p: rasm)\nconst KANJI_RAW = `\n'+'\n'.join(kl)+'\n`;\n// so\'z|turkum|uslub|soha|bo\'laklar (bo\'lak:o\'qilishi:o on, k kun, r jaranglashgan, p, s っ)|zid ma\'no|manba til\nconst TAHLIL_RAW = `\n'+'\n'.join(out)+'\n`;\n')
print(len(out),'soz',len(kl),'ieroglif',{t:sum(1 for l in kl if l.split('|')[5][:1]==t) for t in 'fip'},'istisno',sum('|?|' in o for o in out))
