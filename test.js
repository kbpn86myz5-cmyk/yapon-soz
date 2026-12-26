// node test.js
const fs = require('fs'), assert = require('assert');
const { WORDS, grade, queue, parseLines, lookup, similar, search, spread } = new Function(fs.readFileSync('words.js') + fs.readFileSync('srs.js') + ';return{WORDS,grade,queue,parseLines,lookup,similar,search,spread}')();
for (const x of WORDS) {
  for (const k of ['w', 'r', 'uz', 'ru', 'ex', 'exUz', 'exRu', 'cat']) assert(x[k], `${x.w}: ${k} yo'q`);
  assert.equal((x.ex.match(/\[.+?\]/g) || []).length, 1, x.w);
  assert(/^[\u3040-\u30ffー]+$/.test(x.r), `${x.w}: ${x.r}`);
  assert(!/[\u0400-\u04ff]/.test(x.uz + x.exUz) && !/[a-z]{4}/.test(x.ru) && /[а-яё]/i.test(x.exRu) && [0, 1, 2, 3, 4, 5].includes(x.lv), `${x.w}: til aralashgan`);
  assert(x.ex.match(/\[(.)/)[1] === x.w[0], `${x.w}: misolda boshqa so'z`);
}
assert.equal(new Set(WORDS.map(x => x.w)).size, WORDS.length);
assert(WORDS.length >= 2500);
assert(similar({ uz: 'qonun', ru: 'закон' }, { uz: 'qonun (davlat)', ru: 'право' }) && !similar({ uz: 'ot', ru: 'лошадь' }, { uz: 'it', ru: 'собака' }));
const byCat = Map.groupBy(WORDS, x => x.cat);
for (const x of WORDS) { let n = 0; assert(byCat.get(x.cat).some(o => o.w !== x.w && !similar(o, x) && ++n >= 3), x.w); }
let c = grade(undefined, 'good', 100); assert.deepEqual(c, { d: 101, i: 1, a: 100 });
c = grade(c, 'good', 101); assert.equal(c.i, 3);
assert.equal(grade(c, 'good', 102), c);
assert.deepEqual(grade(c, 'again', 104), { d: 104, i: 0, a: 100 });
const s = { [WORDS[0].w]: { d: 5, i: 1, a: 4 }, [WORDS[1].w]: { d: 9, i: 1, a: 4 } };
const q = queue(WORDS, s, 6, 10); assert.equal(q.length, 11); assert.equal(q[0], WORDS[0]); assert(!q.includes(WORDS[1]));
assert.equal(queue(WORDS, s, 6, -3).length, 1);
assert.equal(new Set(queue(WORDS, {}, 1, 20).map(x => x.cat)).size, 20); // kunlik 20 ta so'z 20 xil turkumdan
assert(queue(WORDS, {}, 1, 30).every(x => x.lv < 4) && queue(WORDS.filter(x => x.lv === 5), {}, 1, 30).length === 30); // daraja tanlanmasa, N5 va N4 oxirida
assert.equal(new Set(spread(WORDS)).size, WORDS.length); assert.deepEqual(spread([]), []);
assert.deepEqual(parseLines('経済, けいざい, iqtisod, экономика\n猫\tmushuk\nxato').ok.map(x => x.uz), ['iqtisod', 'mushuk']);
assert.equal(parseLines('xato').bad.length, 1);
assert(WORDS.filter(x => x.lit).length >= 20 && !/undefined/.test(WORDS.map(x => x.lit || '').join()));
// eslatma.ics: har kuni 28 ta, 30 daqiqadan, 9 yangi so'z 3 martadan, signal bilan
const raw = fs.readFileSync('eslatma.ics', 'utf8'); assert(raw.split('\r\n').every(l => Buffer.byteLength(l) <= 75) && !/undefined|[^\r]\n/.test(raw));
const ev = raw.replace(/\r\n /g, '').split('BEGIN:VEVENT').slice(1).map(e => ({ day: e.match(/DTSTART:(\d+)T/)[1], min: +e.match(/T(\d\d)\d{4}\r/)[1] * 60 + +e.match(/DTSTART:\d+T\d\d(\d\d)/)[1], w: e.match(/\r\nDESCRIPTION:(.*?) \(/)[1], alarm: /TRIGGER:PT0S/.test(e) }));
const days = Map.groupBy(ev, e => e.day), seen = new Set(); assert.equal(days.size, 90); assert(ev.every(e => e.alarm));
for (const [d, es] of days) {
  assert.deepEqual(es.map(e => e.min), Array.from({ length: 28 }, (_, i) => 480 + i * 30), d);
  const n = Map.groupBy(es.slice(0, 27), e => e.w); assert(n.size === 9 && [...n.values()].every(a => a.length === 3), d);
  for (const [w, a] of n) { assert(!seen.has(w), w); seen.add(w); assert(a[1].min - a[0].min >= 90 && a[2].min - a[1].min >= 90, w); }
  assert(seen.has(es[27].w), d);
}
const cats = {}; WORDS.forEach(x => cats[x.cat] = (cats[x.cat] || 0) + 1); console.log('OK', WORDS.length, cats);

// so'z tahlili
{
  const A = new Function(['words.js', 'tahlil.js', 'izoh.js'].map(f => fs.readFileSync(f)).join('\n') + ';return{WORDS,KANJI,TAHLIL,segs,manba,turi,yozilish,oqilish,shakl,oila,kata,isHan}')();
  const H = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt() - 96)), by = w => A.WORDS.find(x => x.w === w);
  let ist = 0;
  for (const x of A.WORDS) {
    const t = A.TAHLIL.get(x.w); assert(t && t.pos.length, x.w + ": tahlil yo'q");
    assert(A.turi(x).every(r => r[1]), x.w + ': turi'); assert(A.oqilish(x).every(r => r[0] && r[1]), x.w);
    for (const c of x.w) if (A.isHan(c) && c !== '々') assert(A.KANJI.get(c)?.uz, x.w + ' ' + c);
    if (t.seg === '?') { ist++; continue; }
    if (!t.seg) continue;
    const S = A.segs(t);
    assert.equal(H(S.map(s => s.k ? s.r : s.c).join('')), H(x.r), x.w + ": bo'laklar o'qilishga teng emas");
    S.forEach((s, i) => {
      if (s.k.includes('p')) assert(/[っん]$/.test(S[i - 1].r || S[i - 1].c), x.w + ': p');
      if (s.k.slice(1).includes('s')) assert(/^[かきくけこさしすせそたちつてとぱぴぷぺぽ]/.test(S[i + 1].r || S[i + 1].c), x.w + ': っ');
    });
    for (const y of A.yozilish(x)) assert(!/undefined|\(\)/.test(y.t), x.w + y.t);
    for (const s of A.shakl(x)) assert(s.every(Boolean), x.w);
  }
  assert(ist < 80, 'istisno ' + ist);
  assert(!by('問う')); // shakli qoidadan chiqadi, qo'shilsa NOTEKIS ga yozing
  const f = (w, i) => A.shakl(by(w))[i][1];
  for (const [w, i, r] of [['行く', 1, '行って'], ['来る', 2, '来ない'], ['する', 0, 'します'], ['ある', 2, 'ない'], ['いい', 0, 'よかった'], ['いらっしゃる', 0, 'いらっしゃいます'], ['くれる', 1, 'くれて'], ['帰る', 0, '帰ります']]) assert.equal(f(w, i), r);
  for (const l of [5, 4]) assert(A.WORDS.filter(x => x.lv === l).length > 500);
  assert.equal(f('増やす', 0), '増やします'); assert.equal(f('減る', 1), '減って'); assert.equal(f('去る', 2), '去らない'); assert.equal(f('栄える', 1), '栄えて'); assert.equal(f('接する', 0), '接します'); assert.equal(f('詳しい', 0), '詳しかった');
  assert.equal(A.manba(by('会議'))[0], '漢語'); assert.equal(A.manba(by('締め切り'))[0], '和語'); assert.equal(A.manba(by('梅雨'))[0], '熟字訓'); assert.equal(A.manba(by('マンション'))[0], '外来語');
  assert(A.oqilish(by('発表')).length === 3 && A.oqilish(by('虫歯'))[1][1].includes('連濁'));
  console.log(`Tahlil: ${A.TAHLIL.size} so'z, ${A.KANJI.size} ieroglif, ${ist} istisno`);
}

// kitoblar va ekranlar: index.html skripti soxta DOM bilan ishga tushadi
{
  const el = () => ({ classList: { add() {} }, style: {}, value: '', set innerHTML(v) { this.h = v; }, get innerHTML() { return this.h; } }), app = el();
  const code = ['words.js', 'srs.js', 'tahlil.js', 'izoh.js', 'kitob.js', 'furi.js', 'furigana.js'].map(f => fs.readFileSync(f)).join('\n') + fs.readFileSync('index.html', 'utf8').match(/<script>\n([\s\S]*)<\/script>/)[1];
  const A = new Function('document', 'localStorage', 'navigator', 'scrollTo', 'scrollY', 'speechSynthesis', 'addEventListener', code + ';return{FURI,bolaklar,kalitlar,kalit,gap,bahola,biladi,daraja,oz,izoh,bil,getSt:()=>st,GOI,KANJI_N2,QISQA,KANJI,WORDS,goiWords,kanjiWords,books,goi,kai,kanji,home,use,cards}')(
    { getElementById: i => i === 'app' ? app : el() }, { getItem: () => null, setItem() {} }, {}, () => {}, 0, { getVoices: () => [], cancel() {} }, () => {});
  const ok = (n, f) => { f(); assert(!/undefined|NaN|null/.test(app.h), n); }, none = () => {};
  const k = A.KANJI_N2.flatMap(x => [...x[2]]); assert.equal(k.length, 1046); assert.equal(new Set(k).size, 1046);
  for (const c of k) { assert(A.KANJI.get(c)?.uz && A.KANJI.get(c).st, c); assert(A.kanjiWords(c).length || [...A.QISQA.keys()].some(w => w.includes(c)), c + ": so'z yo'q"); ok(c, () => A.kanji(c, none)); }
  A.GOI.forEach((g, i) => { const l = A.goiWords(i); assert(l.every(Boolean) && new Set(l).size === l.length && l.filter(x => x.ex).length >= 4, g[0]); ok(g[0], () => A.goi(i, none)); });
  const W = new Set(A.WORDS.map(x => x.w)); for (const x of A.QISQA.values()) assert(!W.has(x.w) && x.r && x.uz && !/[\u0400-\u04ff]/.test(x.uz) && /^[〜\u3040-\u30ff・]+$/.test(x.r), x.w);
  // furigana: har misol gapdagi hamma ieroglif tartib bilan qoplangan, matn o'zgarmagan
  assert.equal(A.FURI.size, A.WORDS.length);
  const H = s => s.replace(/<rt>.*?<\/rt>|<[^>]+>/g, '').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
  for (const x of A.WORDS) {
    const u = A.FURI.get(x.w), l = A.bolaklar(x.ex, u); assert(l && u.every(([c, r]) => /^[ぁ-ゖー]+$/.test(r)), x.w);
    assert.equal(l.map(p => p[0]).join(''), x.ex.replace(/[\[\]]/g, ''), x.w);
    assert(l.every(p => p[1] || !/[\p{Script=Han}々]/u.test(p[0])), x.w + ': furigana yetishmaydi');
    assert.equal(H(A.gap(x)), x.ex.replace(/[\[\]]/g, '')); assert.equal(H(A.gap(x, true)), x.ex.replace(/\[.+?\]/, '＿＿＿'));
  }
  { // o'zlashtirish: 4 marta eslansa yashirinadi, unutilsa qaytadi, qo'lda belgi ishlaydi
    const x = A.WORDS.find(o => o.w === '活動'), key = A.kalit('活', 'かつ'), st = A.getSt(), t = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
    const step = g => { if (st.s[x.w]) st.s[x.w].d = t; A.bahola(x, g); };
    assert(A.kalitlar(x).includes(key) && !A.biladi(key));
    for (const want of [1, 1, 2, 3]) { step('good'); assert.equal(A.daraja(st.s[x.w]), want); }
    assert(A.biladi(key) && !/<ruby(?![^>]*hid)[^>]*>活/.test(A.gap(x)) && !A.biladi(A.kalit('火', 'か')));
    step('again'); assert(!A.biladi(key));
    { const y = A.WORDS.find(o => o.w !== '活動' && /活動/.test(o.ex) && !/\[[^\]]*活動/.test(o.ex)); assert(/<ruby(?![^>]*hid)[^>]*>活/.test(A.gap(y))); assert(/data-oz="1" class="hid">活/.test(A.gap(x)) && /<ruby(?![^>]*hid)[^>]*>火/.test(A.gap(x))); } // o'rganilayotgan so'z ustida yozilmaydi, boshqalarida bor
    for (let i = 0; i < 4; i++) step('good'); assert(A.biladi(key));
    st.k['火'] = 1; assert(A.biladi(A.kalit('火', 'か')) && A.biladi(A.kalit('火', 'ひ'))); assert.equal(A.kalit('山', 'ざん'), A.kalit('山', 'さん'));
    st.fu = 2; assert(!/<ruby/.test(A.gap(x))); st.fu = 1; assert(!/hid/.test(A.gap(x))); st.fu = 0;
    ok('oz', A.oz); ok('izoh', () => A.izoh('活動', none)); st.s = {}; st.k = {};
  }
  { // daraja tanlansa, kartochkada faqat o'sha daraja; o'zlashtirish hisobi har darajada alohida
    const st = A.getSt(), t = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), of = l => A.WORDS.filter(x => x.lv === l), n5 = of(5), lv = new Map(A.WORDS.map(x => [x.w, x.lv]));
    st.lv = 5; st.u = [{ w: 'ザザザ', r: 'ザザザ', uz: 'sinov', ru: '' }];
    st.s = { [of(1)[0].w]: { d: t, i: 1, a: t }, [of(2)[0].w]: { d: t, i: 30, a: t - 60 }, [n5[0].w]: { d: t, i: 25, a: t - 60 }, [n5[1].w]: { d: t, i: 1, a: t - 3 } };
    ok('home N5', A.home);
    assert(app.h.includes(`Bugun: 2 ta takrorlash, ${st.n} ta yangi`) && app.h.includes('Boshqa darajalarda 2 ta') && app.h.includes(`1 / ${n5.length}<`) && app.h.includes(`1 / ${of(2).length}<`) && app.h.includes(`0 / ${of(1).length}<`));
    const bos = (a, v) => app.onclick({ target: { closest: () => ({ dataset: { a, v } }) } });
    bos('cards');
    for (let i = 0; i < 2 + st.n; i++) { const w = app.h.match(/class="big">(.*?)<\/div>/)[1].replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)); assert.equal(lv.get(w), 5, w); bos('flip'); bos('g', 'good'); }
    assert(app.h.includes('Tugadi')); ok('oz 5', () => A.oz(5)); ok('oz 0', () => A.oz(0));
    st.s = {}; st.u = []; st.lv = 0; st.k = {};
  }
  A.KANJI_N2.forEach((x, i) => ok(x[0], () => A.kai(i, none))); ok('home', A.home); ok('books', A.books);
  console.log(`Kitoblar: ${A.GOI.length} dars, ${new Set(A.GOI.flatMap(g => g[4].split('|'))).size} so'z, ${k.length} ieroglif, qisqa: ${A.QISQA.size}`);
}
