// So'z tahlili: turi, nega shunday yoziladi va o'qiladi, shakllari. Ma'lumot: tahlil.js
const KANJI = new Map(KANJI_RAW.trim().split('\n').map(l => { const [k, uz, on, kun, st, q] = l.split('|'); return [k, { k, uz, on, kun, st, q }]; }));
const TAHLIL = new Map(TAHLIL_RAW.trim().split('\n').map(l => { const [w, pos, misc, fld, seg, ant, src] = l.split('|'); return [w, { pos: pos.split(' ').filter(Boolean), misc: misc.split(' ').filter(Boolean), fld, seg, ant: ant ? ant.split(',') : [], src }]; }));
const isHan = c => /\p{Script=Han}/u.test(c) || c === '々';
const kata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt() + 96));
const POS = { n: 'ot (существительное)', vs: "する bilan fe'l bo'ladi", 'adj-i': "い-sifat", 'adj-na': "な-sifat", 'adj-no': "の bilan aniqlovchi bo'ladi", adv: 'ravish (наречие)', 'adv-to': 'と bilan ravish', exp: 'ibora (выражение)', int: 'undov', conj: "bog'lovchi", suf: "qo'shimcha", pref: "old qo'shimcha", 'n-suf': "so'z oxiriga qo'shiladi", ctr: "sanoq so'zi", num: 'son (числительное)', vk: "notekis fe'l", 'adj-ix': "い-sifat (notekis)", pn: 'olmosh', 'adj-pn': "faqat ot oldida keladi", 'adj-f': "ot oldida keladi" };
const MISC = { uk: 'odatda kana bilan yoziladi', hum: 'kamtarona (謙譲語)', hon: 'hurmat (尊敬語)', pol: 'xushmuomala (丁寧語)', col: "og'zaki nutq", form: 'rasmiy', 'on-mim': 'taqlidiy (擬音語・擬態語)', id: 'ibora', proverb: 'maqol', yoji: "to'rt ieroglifli ibora", arch: 'eskirgan', derog: 'kamsituvchi', sl: 'jargon', fam: 'yaqinlar orasida', joc: 'hazil', rare: 'kam uchraydi', dated: "eskicha" };
const FLD = { comp: 'informatika', law: 'huquq', econ: 'iqtisod', finc: 'moliya', bus: 'biznes', med: 'tibbiyot', physics: 'fizika', chem: 'kimyo', math: 'matematika', biol: 'biologiya', astron: 'astronomiya' };
const TIL = { eng: 'ingliz', dut: 'golland', ger: 'nemis', fre: 'fransuz', por: 'portugal', rus: 'rus' };
const segs = t => t.seg && t.seg !== '?' ? t.seg.split('/').map(s => { const [c, r, k] = s.split(':'); return { c, r, k: k || '' }; }) : [];

const TUR = { 漢語: "on o'qilishli so'z", 和語: "sof yaponcha so'z", 外来語: "o'zlashma so'z", 混種語: "aralash so'z", 熟字訓: 'yaxlit o\'qiladigan so\'z', 当て字: 'tovushi uchun yozilgan', 'ひらがな語': 'hiragana bilan yoziladi', '擬音語・擬態語': 'taqlidiy so\'z' };
const OZGA = new Set(['小切手', '微笑む', '図々しい', '年中', '真っ赤', '真っ青', '天皇', '天皇制', '日本列島', '日本産']);
// so'zning kelib chiqish turi (語種) o'qilish bo'laklaridan aniqlanadi
function manba(x) {
  const t = TAHLIL.get(x.w), kn = segs(t).filter(s => s.k).map(s => s.k[0]), kt = /[ァ-ヺ]/.test(x.w), al = /[A-Za-zＡ-Ｚ]/.test(x.w);
  if (t.misc.includes('ateji')) return ['当て字', "Kamida bitta ieroglif ma'nosi uchun emas, tovushi uchun tanlangan: so'z ma'nosi bo'laklardan to'liq chiqmaydi"];
  if (t.seg === '?' && OZGA.has(x.w)) return ["o'zgargan o'qilish", "Bo'laklarning lug'atdagi o'qilishi qo'shilganda o'zgarib ketgan: butun holda yodlanadi"];
  if (t.seg === '?') return ['熟字訓', "O'qilish har bir ieroglifga emas, butun so'zga berilgan. Bo'laklab chiqarib bo'lmaydi, yaxlit yodlanadi"];
  if (!kn.length) {
    if (t.misc.includes('on-mim')) return ['擬音語・擬態語', "Tovush yoki holatga taqlid. Ieroglifi yo'q: ma'no tovushning o'zida"];
    if (kt || al) return ['外来語', `Chet tilidan kirgan so'z${t.src ? ` (${TIL[t.src.split(':')[0]] || t.src.split(':')[0]}cha${t.src.split(':')[1] ? ': ' + t.src.split(':')[1] : ''})` : ''}: shuning uchun katakana bilan yoziladi`];
    return ['ひらがな語', "Odatda ieroglifsiz, hiragana bilan yoziladi"];
  }
  if (kt) return ['混種語', "Aralash so'z: ieroglif va katakana qismi birga"];
  const on = kn.includes('o'), kun = kn.includes('k');
  if (on && kun) {
    const two = kn.length === 2 && [...x.w].every(isHan);
    return ['混種語', two && kn[0] === 'o' ? "Birinchi ieroglif on, ikkinchisi kun: bu tartib 重箱読み deyiladi" : two ? "Birinchi ieroglif kun, ikkinchisi on: bu tartib 湯桶読み deyiladi" : "Aralash so'z: on va kun o'qilishlar birga"];
  }
  if (on) return ['漢語', kn.length > 1 ? "Hamma ieroglif on (xitoychadan kelgan) o'qilishda: qo'shma so'zlarda odatiy hol" : [...x.w].length > 1 ? "Ieroglif on o'qilishida, yaponcha qo'shimcha bilan so'zga aylangan" : "Yakka ieroglif odatda kun bilan o'qiladi, bu so'z esa on o'qilishining o'zi bilan ishlatiladi"];
  return ['和語', /[ぁ-ゖ]/.test(x.w) ? "Kun (sof yaponcha) o'qilish: yonidagi hiragana (okurigana, 送り仮名) shuni bildiradi" : "Kun (sof yaponcha) o'qilish: so'z ieroglifdan oldin ham bor bo'lgan, belgi ma'nosiga qarab tanlangan"];
}
function turi(x) {
  const t = TAHLIL.get(x.w); if (!t) return [];
  const p = [], v = t.pos.find(q => /^v[15]/.test(q)), vt = t.pos.includes('vt'), vi = t.pos.includes('vi');
  if (v) p.push(v[1] === '1' ? "ichidan fe'l (一段)" : "godan fe'l (五段)");
  else if (t.pos.some(q => q.startsWith('vs-'))) p.push("する fe'li");
  for (const q of t.pos) if (POS[q]) p.push(POS[q]);
  if (vt || vi) p.push(vt && vi ? "o'timli ham, o'timsiz ham (自他)" : vt ? "o'timli: を bilan (他動詞, переходный)" : "o'timsiz: を to'ldiruvchisiz (自動詞, непереходный)");
  const m = t.misc.filter(q => MISC[q]).map(q => MISC[q]), f = t.fld.split(' ').filter(q => FLD[q]).map(q => FLD[q]);
  return [["So'z turkumi", p.join(', ')], ["Kelib chiqishi", [manba(x)[0], TUR[manba(x)[0]]].filter(Boolean).join(', ')], ...(m.length ? [['Uslubi', m.join(', ')]] : []), ...(f.length ? [['Sohasi', f.join(', ')]] : [])];
}
const qismUz = c => QISM_UZ[c] || KANJI.get(c)?.uz || '';
function yozilish(x) {
  return [...new Set([...x.w].filter(c => KANJI.has(c)))].map(c => {
    const k = KANJI.get(c), q = [...k.q];
    const t = q[0] === 'f' ? `Ma'no qismi ${q[1]} (${qismUz(q[1])}), tovush qismi ${q[2]}: ikkalasi ham ${kata(q.slice(3).join(''))} deb o'qiladi (形声)`
      : q[0] === 'i' ? 'Qismlari: ' + q.slice(1).map(p => `${p} (${qismUz(p)})`).join(' + ') : q[0] === 'p' ? "Narsaning rasmidan kelib chiqqan (象形)" : '';
    return { c, uz: k.uz, on: k.on, kun: k.kun, st: k.st, t };
  });
}
function oqilish(x) {
  const t = TAHLIL.get(x.w); if (!t) return [];
  const S = segs(t), out = [[x.r, manba(x)[1]]];
  for (const { c, r, k } of S) {
    if (k.length < 2) continue;
    const w = [];
    if (k.includes('r')) w.push("oldidagi bo'lakka qo'shilib, birinchi tovushi jaranglashgan (連濁)");
    if (k.includes('p')) w.push("は qatori っ yoki ん dan keyin p tovushiga o'tgan (半濁音化)");
    if (k.slice(1).includes('s')) w.push("oxirgi tovushi keyingi undosh bilan qo'shilib っ bo'lgan (促音便)");
    out.push([`${c} → ${r}`, w.join('; ')]);
  }
  return out;
}
// Fe'l va sifat shakllari: guruh qoidasi bilan hisoblanadi
const QATOR = { う: 'わいえお', く: 'かきけこ', ぐ: 'がぎげご', す: 'さしせそ', つ: 'たちてと', ぬ: 'なにねの', ぶ: 'ばびべぼ', む: 'まみめも', る: 'らりれろ' };
const TE = { う: 'って', つ: 'って', る: 'って', む: 'んで', ぶ: 'んで', ぬ: 'んで', く: 'いて', ぐ: 'いで', す: 'して' };
const KELMOQ = [['ます', '来ます', '来 bu yerda き'], ['て', '来て', '来 bu yerda き'], ['ない', '来ない', '来 bu yerda こ'], ['imkon', '来られる', '来 bu yerda こ']];
// Qoidaga tushmaydigan eng ko'p ishlatiladigan so'zlar
const NOTEKIS = {
  来る: KELMOQ,
  ある: [['ます', 'あります', 'る → り'], ['て', 'あって', 'る → って'], ['ない', 'ない', "istisno: あらない emas, ない"]],
  いい: [["o'tgan", 'よかった', 'istisno: いい → よ'], ['ない', 'よくない', 'istisno: いい → よ'], ['て', 'よくて', 'istisno: いい → よ'], ['ravish', 'よく', 'istisno: いい → よ']],
  同じ: [], なかなか: [], たくさん: [], 大抵: [], 本当: [], 大人: [], // な odatda qo'shilmaydi
  ない: [["o'tgan", 'なかった', 'い → かった'], ['て', 'なくて', 'い → くて'], ['ravish', 'なく', 'い → く']],
};
function shakl(x) {
  const t = TAHLIL.get(x.w); if (!t) return [];
  if (NOTEKIS[x.w]) return NOTEKIS[x.w];
  const e = x.w.slice(-1), b = x.w.slice(0, -1), v = t.pos.find(q => /^v[15]/.test(q)), imk = t.pos.includes('vt'); // imkon shakli faqat o'timli fe'lda: ko'p o'timsizlar ixtiyorsiz harakat
  if (v?.startsWith('v1') && e === 'る') return [['ます', b + 'ます', 'る tushadi'], ['て', b + 'て', 'る tushadi'], ['ない', b + 'ない', 'る tushadi'], ...(imk ? [['imkon', b + 'られる', "る o'rniga られる"]] : [])];
  if (v?.startsWith('v5') && QATOR[e]) {
    const [a, i, u] = QATOR[e], iku = v === 'v5k-s', aru = v === 'v5aru';
    return [['ます', b + (aru ? 'い' : i) + 'ます', aru ? 'istisno: り emas, い' : `${e} → ${i}`], ['て', b + (iku ? 'って' : TE[e]), iku ? "istisno: いて emas, って" : `${e} → ${TE[e]}`], ['ない', b + a + 'ない', `${e} → ${a}`], ...(imk ? [['imkon', b + u + 'る', `${e} → ${u}る`]] : [])];
  }
  if (x.w.endsWith('する') && t.pos.some(q => /^vs/.test(q))) { const s = x.w.slice(0, -2); return [['ます', s + 'します', 'する → し'], ['て', s + 'して', 'する → し'], ['ない', s + 'しない', 'する → し']]; }
  if (t.pos.includes('vs')) return [['ます', x.w + 'します', "する qo'shiladi"], ['て', x.w + 'して', "する qo'shiladi"], ['ない', x.w + 'しない', "する qo'shiladi"]];
  if (t.pos.includes('adj-i') && e === 'い') return [["o'tgan", b + 'かった', 'い → かった'], ['ない', b + 'くない', 'い → くない'], ['て', b + 'くて', 'い → くて'], ['ravish', b + 'く', 'い → く']];
  if (t.pos.includes('adj-na') && !x.w.endsWith('な')) return [["ot oldida", x.w + 'な', "な qo'shiladi"], ['ravish', x.w + 'に', "に qo'shiladi"]];
  return [];
}
// Shu ieroglif qatnashgan boshqa so'zlar
const oila = (x, words) => [...new Set([...x.w].filter(c => KANJI.has(c)))].map(c => [c, words.filter(o => o.w !== x.w && o.w.includes(c)).sort((a, b) => b.lv - a.lv || a.w.length - b.w.length).slice(0, 4)]).filter(([, l]) => l.length);
