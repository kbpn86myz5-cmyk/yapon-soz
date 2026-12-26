// node grammatika/test.js
const fs = require('fs'), assert = require('assert'), D = __dirname + '/', rd = f => fs.readFileSync(D + f, 'utf8');
const stub = `const el=()=>({classList:{add(){}},style:{},set innerHTML(v){this.h=v},get innerHTML(){return this.h}});const A=el();const document={getElementById:i=>i==='app'?A:el()},localStorage={getItem:k=>k==='yapon-gram'?globalThis.GRAM||null:null,setItem(){}},navigator={},addEventListener=()=>{},scrollTo=()=>{};`;
const yukla = () => new Function(stub + rd('../srs.js') + rd('qoliplar.js') + rd('kitob.js') + rd('furi.js') + rd('../furigana.js') + rd('app.js') + ';return{FURI,gap,bolaklar,KITOB,unit,books,lesson,QOLIP,BOLIM,FORM,find,cores,related,question,near,page,cat,forms,about,learn,quiz,home,A}')(), G = yukla();
const { QOLIP: Q, BOLIM } = G, cyr = /[Ѐ-ӿ]/;
assert.equal(new Set(Q.map(x => x.w)).size, Q.length); assert.equal(new Set(Q.map(x => x.q)).size, Q.length);
for (const x of Q) {
  for (const k of ['q', 'uz', 'ru', 'ul', 'tur', 'nega', 'farq']) assert(x[k] && !/[^.]\.$|undefined| {2}/.test(x[k]), `${x.w}: ${k}`);
  assert(BOLIM[x.cat] && [1, 2, 3, 4, 5].includes(x.lv) && 'WT'.includes(x.m) && x.ex.length, x.w);
  assert(!cyr.test(x.uz + x.ul + x.tur + x.nega + x.farq) && cyr.test(x.ru), `${x.w}: til aralashgan`);
  for (const [id, j, uz, ru] of x.ex) assert(/^\d*$/.test(id) && (j.match(/\[.+?\]/g) || []).length === 1 && uz && !cyr.test(uz) && cyr.test(ru), `${x.w} ${id}`);
  x.ex.forEach((e, i) => { // furigana hamma ieroglifni qoplaydi, matn o'zgarmaydi
    const l = G.bolaklar(e[1], G.FURI.get(x.w + '.' + i)), H = s => s.replace(/<rt>.*?<\/rt>|<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
    assert(l && l.every(p => /^[ぁ-ゖー]+$/.test(p[1]) || !p[1] && !/[\p{Script=Han}々]/u.test(p[0])), x.w + ': furigana');
    assert.equal(H(G.gap(x, i)), e[1].replace(/[\[\]]/g, '')); assert.equal(H(G.gap(x, i, true)), e[1].replace(/\[.+?\]/, '＿＿＿'));
  });
  G.page(x.w, () => {}); assert(!/undefined|null|NaN/.test(G.A.innerHTML), x.w);
  for (const kind of ['gap', 'mano']) for (let i = 0; i < 5; i++) {
    const { opt } = G.question(x, kind); assert.equal(opt.length, 4); assert(opt.includes(x));
    assert.equal(new Set(opt.map(o => o.uz)).size, 4); assert(opt.every(o => o === x || !G.near(x, o)), x.w);
  }
}
for (const k in BOLIM) G.cat(k);
for (const f of ['forms', 'about', 'learn', 'quiz', 'home']) { G[f](); assert(!/undefined|NaN/.test(G.A.innerHTML), f); }
G.books(); assert(!/undefined|NaN/.test(G.A.innerHTML));
G.KITOB.forEach(([, , l], b) => l.forEach((u, i) => { const x = G.unit(u); assert(x.every(Boolean) && new Set(x).size === x.length, u[0]); G.lesson(b + '.' + i, () => {}); assert(!/undefined|NaN/.test(G.A.innerHTML)); G.learn(x, () => {}); G.quiz(x, () => {}); }));
assert(G.FORM.every(r => r.length === G.FORM[0].length));
for (const [t, w] of [['ても', 'temo'], ['〜ながら', 'nagara'], ['のに', 'noni'], ['afsus', 'bayokatta'], ['причин', null], ['わけではない', 'wakedewanai'], ['食べている', 'teiru'], ['ozi', null]])
  assert(w ? G.find(t).slice(0, 6).some(x => x.w === w) : true, `${t}: ${G.find(t).slice(0, 6).map(x => x.w)}`);
assert.equal(G.find(' ').length, 0);
{ // daraja tanlansa, faqat o'sha daraja qoliplari; hisob har darajada alohida
  const t = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), of = l => Q.filter(x => x.lv === l);
  globalThis.GRAM = JSON.stringify({ lv: 5, n: 5, s: { [of(1)[0].w]: { d: t, i: 1, a: t }, [of(5)[0].w]: { d: t, i: 25, a: t - 60 } } });
  const H = yukla(), h = H.A.innerHTML; assert(h.includes('Bugun: 1 ta takror, 5 ta yangi') && h.includes('Boshqa darajalarda 1 ta') && h.includes(`1 / ${of(5).length}<`) && h.includes(`0 / ${of(1).length}<`));
  H.learn(); assert(H.A.innerHTML.includes('6 ta qoldi')); delete globalThis.GRAM;
}
const sw = rd('sw.js'); for (const f of sw.match(/FILES = \[(.*?)\]/)[1].match(/'[^']+'/g).map(s => s.slice(1, -1))) assert(fs.existsSync(D + (f === './' ? 'index.html' : f)), f);
assert(/C = 'yapon-gram-/.test(sw)); // So'z daftar sw.js "yapon-soz" bilan boshlangan keshlarni o'chiradi
console.log(`${Q.length} qolip, N4: ${Q.filter(x => x.lv === 4).length}, ${Q.reduce((n, x) => n + x.ex.length, 0)} gap, Wiktionary: ${Q.filter(x => x.m === 'W').length}, bog'langan: ${Q.filter(x => G.related(x).length).length}`);
