// node test-lugat.js : lug'at qidiruvi (sekin, test.js bilan yonma-yon yuradi)
const fs = require('fs'), assert = require('assert');
const { WORDS, grade, queue, parseLines, lookup, similar, search, spread } = new Function(fs.readFileSync('words.js') + fs.readFileSync('srs.js') + ';return{WORDS,grade,queue,parseLines,lookup,similar,search,spread}')();
const D = fs.readFileSync('dict.txt', 'utf8').split('\n');
assert(D.length > 200000 && D.every(l => { const p = l.split('\t'); return p.length === 7 && !!p[5] === !!p[6] && !/[\u0400-\u04ff]/.test(p[5]); }));
for (const k of ['経済', 'けいざい', 'экономика']) assert(lookup(D, k).some(x => x.w === '経済'), k);
assert(lookup(D, 'экономика').slice(0, 3).some(x => x.w === '経済'));
assert.equal(lookup(D, '経済')[0].w, '経済'); assert.equal(lookup(D, ' ').length, 0); assert(lookup(D, 'а').length <= 40);
const find = (q, w, n = 3) => assert(search(WORDS, D, q).slice(0, n).some(x => x.w === w), `${q} -> ${w}: ${search(WORDS, D, q).slice(0, 5).map(x => x.w)}`);
for (const [q, w] of [['shartnoma', '契約'], ['yig‘ilish', '会議'], ['yig’ilish', '会議'], ['договор', '契約'], ['契約', '契約'], ['けいやく', '契約'], ['食べました', '食べる'], ['行った', '行く'], ['飲んでいる', '飲む'], ['書かなかった', '書く'], ['読めば', '読む'], ['泳いだ', '泳ぐ'], ['高くない', '高い'], ['勉強しました', '勉強'], ['買ってください', '買う'], ['来ません', '来る'], ['ケイヤク', '契約'], ['躊躇', '躊躇'], ['忖度する', '忖度'], ['魑魅魍魎', '魑魅魍魎'], ['齟齬', '齟齬']]) find(q, w);
const U = fs.readFileSync('uz.txt', 'utf8').split('\n');
assert(U.length > 15000 && U.every(l => { const p = l.split('\t'); return p.length === 4 && (p[3] === 'x' || p[3].length === p[2].split(', ').length); }));
for (const [q, ...w] of [['chaqmoq', '雷', '稲妻'], ['suv', '水'], ['it', '犬'], ['ot', '馬'], ['kitob', '本'], ['yugurmoq', '走る'], ['yugurish', '走る'], ['kitobni', '本'], ['oqituvchi', '先生'], ['oʻqituvchi', '先生'], ['xavo', '空気'], ['qaychi', 'はさみ'], ['ayiq', '熊'], ['kapalak', '蝶'], ['qor', '雪'], ['uy', '家'], ['non', 'パン'], ['yomgʻir', '雨'], ['shartnoma', '契約']])
  assert(search(WORDS, D, q, U).slice(0, 4).some(x => w.includes(x.w)), `${q}: ${search(WORDS, D, q, U).slice(0, 5).map(x => x.w)}`);
// natijalarda o'zbekcha tarjima: qo'lda yozilgani belgisiz, mashinaniki belgili
const uzli = D.filter(l => l.split('\t')[5]).length; console.log(`O'zbekcha: ${uzli} / ${D.length}`); assert(uzli / D.length > .95);
for (const q of ['たいせつ', 'きびしい', 'けいざい', 'あめ', 'muhim']) { const r = search(WORDS, D, q, U); assert(r.length && r.filter(x => x.uz || x.shub).length / r.length > .9, q); assert(r.every(x => !x.avto || x.ru), q); }
assert.equal(search(WORDS, D, '可能性', U)[0].uz, 'imkoniyat, ehtimol'); assert(!search(WORDS, D, '可能性', U)[0].avto);
assert(uzli > 200000 && D.slice(0, 24000).filter(l => !/\t[qa]$/.test(l)).length < 500); // ko'p ishlatiladiganlarda shubhali tarjima kam
{ const x = search(WORDS, D, '大腿骨', U)[0]; assert.equal(x.uz, 'son suyagi'); }
const readings = new Set(D.map(l => l.split('\t').slice(0, 2).join('\t')));
console.log("Lug'at bilan mos kelmagan o'qilishlar:", WORDS.filter(x => !readings.has(x.w + '\t' + x.r) && !lookup(D, x.w).some(y => y.r === x.r)).map(x => x.w + ' ' + x.r));
console.log("Lug'at OK");
