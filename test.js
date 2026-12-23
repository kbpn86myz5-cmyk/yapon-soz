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
for (const x of WORDS) assert(WORDS.filter(o => o.cat === x.cat && o.w !== x.w && !similar(o, x)).length >= 3, x.w);
let c = grade(undefined, 'good', 100); assert.deepEqual(c, { d: 101, i: 1, a: 100 });
c = grade(c, 'good', 101); assert.equal(c.i, 3);
assert.equal(grade(c, 'good', 102), c);
assert.deepEqual(grade(c, 'again', 104), { d: 104, i: 0, a: 100 });
const s = { [WORDS[0].w]: { d: 5, i: 1, a: 4 }, [WORDS[1].w]: { d: 9, i: 1, a: 4 } };
const q = queue(WORDS, s, 6, 10); assert.equal(q.length, 11); assert.equal(q[0], WORDS[0]); assert(!q.includes(WORDS[1]));
assert.equal(queue(WORDS, s, 6, -3).length, 1);
assert.equal(new Set(queue(WORDS, {}, 1, 20).map(x => x.cat)).size, 20); // kunlik 20 ta so'z 20 xil turkumdan
assert.equal(new Set(spread(WORDS)).size, WORDS.length); assert.deepEqual(spread([]), []);
assert.deepEqual(parseLines('経済, けいざい, iqtisod, экономика\n猫\tmushuk\nxato').ok.map(x => x.uz), ['iqtisod', 'mushuk']);
assert.equal(parseLines('xato').bad.length, 1);
const D = fs.readFileSync('dict.txt', 'utf8').split('\n');
assert(D.length > 200000 && D.every(l => l.split('\t').length === 5));
for (const k of ['経済', 'けいざい', 'экономика']) assert(lookup(D, k).some(x => x.w === '経済'), k);
assert(lookup(D, 'экономика').slice(0, 3).some(x => x.w === '経済'));
assert.equal(lookup(D, '経済')[0].w, '経済'); assert.equal(lookup(D, ' ').length, 0); assert(lookup(D, 'а').length <= 40);
const find = (q, w, n = 3) => assert(search(WORDS, D, q).slice(0, n).some(x => x.w === w), `${q} -> ${w}: ${search(WORDS, D, q).slice(0, 5).map(x => x.w)}`);
for (const [q, w] of [['shartnoma', '契約'], ['yig‘ilish', '会議'], ['yig’ilish', '会議'], ['договор', '契約'], ['契約', '契約'], ['けいやく', '契約'], ['食べました', '食べる'], ['行った', '行く'], ['飲んでいる', '飲む'], ['書かなかった', '書く'], ['読めば', '読む'], ['泳いだ', '泳ぐ'], ['高くない', '高い'], ['勉強しました', '勉強'], ['買ってください', '買う'], ['来ません', '来る'], ['ケイヤク', '契約'], ['躊躇', '躊躇'], ['忖度する', '忖度'], ['魑魅魍魎', '魑魅魍魎'], ['齟齬', '齟齬']]) find(q, w);
assert(WORDS.filter(x => x.lit).length >= 20 && !/undefined/.test(WORDS.map(x => x.lit || '').join()));
const U = fs.readFileSync('uz.txt', 'utf8').split('\n');
assert(U.length > 15000 && U.every(l => { const p = l.split('\t'); return p.length === 4 && (p[3] === 'x' || p[3].length === p[2].split(', ').length); }));
for (const [q, ...w] of [['chaqmoq', '雷', '稲妻'], ['suv', '水'], ['it', '犬'], ['ot', '馬'], ['kitob', '本'], ['yugurmoq', '走る'], ['yugurish', '走る'], ['kitobni', '本'], ['oqituvchi', '先生'], ['oʻqituvchi', '先生'], ['xavo', '空気'], ['qaychi', 'はさみ'], ['ayiq', '熊'], ['kapalak', '蝶'], ['qor', '雪'], ['uy', '家'], ['non', 'パン'], ['yomgʻir', '雨'], ['shartnoma', '契約']])
  assert(search(WORDS, D, q, U).slice(0, 4).some(x => w.includes(x.w)), `${q}: ${search(WORDS, D, q, U).slice(0, 5).map(x => x.w)}`);
const readings = new Set(D.map(l => l.split('\t').slice(0, 2).join('\t')));
console.log("Lug'at bilan mos kelmagan o'qilishlar:", WORDS.filter(x => !readings.has(x.w + '\t' + x.r) && !lookup(D, x.w).some(y => y.r === x.r)).map(x => x.w + ' ' + x.r));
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
  assert(ist < 30, 'istisno ' + ist);
  assert(!by('ある') && !by('いい') && !by('行く') && !by('問う')); // shakli qoidadan chiqadigan so'zlar yo'q
  const f = (w, i) => A.shakl(by(w))[i][1];
  assert.equal(f('増やす', 0), '増やします'); assert.equal(f('減る', 1), '減って'); assert.equal(f('去る', 2), '去らない'); assert.equal(f('栄える', 1), '栄えて'); assert.equal(f('接する', 0), '接します'); assert.equal(f('詳しい', 0), '詳しかった');
  assert.equal(A.manba(by('会議'))[0], '漢語'); assert.equal(A.manba(by('締め切り'))[0], '和語'); assert.equal(A.manba(by('梅雨'))[0], '熟字訓'); assert.equal(A.manba(by('マンション'))[0], '外来語');
  assert(A.oqilish(by('発表')).length === 3 && A.oqilish(by('虫歯'))[1][1].includes('連濁'));
  console.log(`Tahlil: ${A.TAHLIL.size} so'z, ${A.KANJI.size} ieroglif, ${ist} istisno`);
}
