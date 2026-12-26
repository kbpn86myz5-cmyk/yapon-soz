// Kun raqami mahalliy vaqt bo'yicha
const dayOf = (t = new Date()) => Math.floor((t - t.getTimezoneOffset() * 6e4) / 864e5);

// c: {d: qaysi kuni takrorlanadi, i: oraliq (kun), a: birinchi o'rganilgan kun}
function grade(c, g, today) {
  const a = c ? c.a : today, i = c ? c.i : 0;
  if (g === 'again') return { d: today, i: 0, a };
  if (i > 0 && c.d > today) return c; // muddatidan oldingi mashq oraliqni uzaytirmaydi
  const n = g === 'good' ? (i ? Math.ceil(i * 2.5) : 1) : Math.max(1, Math.round(i * 1.2));
  return { d: today + n, i: n, a };
}

function shuffle(a) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Test variantida deyarli bir xil ma'noli so'z chiqmasligi uchun
const parts = t => t.toLowerCase().replace(/\(.*?\)/g, '').split(/[,;]/).map(x => x.trim()).filter(Boolean);
const similar = (a, b) => ['uz', 'ru'].some(k => parts(a[k]).some(p => parts(b[k]).includes(p)));

const isDue = (c, today) => !!c && c.d <= today;
// Har turkumdan navbat bilan bittadan: bir turkumdagi so'zlar ketma-ket kelib, bir-biriga chalkashmasin
function spread(words) {
  const by = new Map();
  for (const x of shuffle(words)) by.set(x.cat, [...(by.get(x.cat) || []), x]);
  const cats = [...by.values()], out = [];
  for (let i = 0; out.length < words.length; i++) for (const c of cats) if (c[i]) out.push(c[i]);
  return out;
}
// Bugungi navbat: muddati kelganlar, keyin kunlik me'yorgacha yangi so'zlar
function queue(words, s, today, limit) {
  const due = words.filter(x => isDue(s[x.w], today));
  const fresh = words.filter(x => !s[x.w]), oson = x => x.lv >= 4; // daraja tanlanmagan bo'lsa, N5 va N4 oxirida
  return [...spread(due), ...[...spread(fresh.filter(x => !oson(x))), ...spread(fresh.filter(oson))].slice(0, Math.max(0, limit))];
}

function parseLines(text) {
  const ok = [], bad = [];
  for (const l of text.split('\n').map(x => x.trim()).filter(Boolean)) {
    const p = l.split(l.includes('\t') ? '\t' : /[|;,、]/).map(x => x.trim());
    if (p.length < 2 || !p[0] || !p[1]) { bad.push(l); continue; }
    const [w, r, uz, ru] = p.length === 2 ? [p[0], p[0], p[1], ''] : [p[0], p[1] || p[0], p[2], p[3] || ''];
    uz ? ok.push({ w, r, uz, ru }) : bad.push(l);
  }
  return { ok, bad };
}

// dict.txt qatori -> natija. uz bo'lsa, asl ma'no (ruscha yoki inglizcha) ru da; avto: mashina tarjimasi; shub: tekshiruvdan o'tmagan tarjima
const qator = l => { const [w, r, , lang, tr, uz, f] = l.split('\t'); return { w, r, lang, tr, ...(uz && (f === 's' ? { shub: uz } : { uz, ru: tr, avto: f === 'a' })) }; };
// lines: dict.txt qatorlari, ko'p ishlatiladiganlari oldinda. Aniq moslik, keyin boshidan, keyin ichida.
function lookup(lines, q, max = 40) {
  q = q.trim().toLowerCase();
  const hits = [[], [], []];
  if (q) for (const l of lines) {
    if (!l.toLowerCase().includes(q)) continue;
    const [w, r, alt, , tr, uz = ''] = l.split('\t'), keys = [w, r, ...alt.split(' '), ...tr.split('; '), ...uz.split(', ')].map(k => k.toLowerCase());
    const rank = keys.includes(q) ? 0 : keys.some(k => k.startsWith(q)) ? 1 : 2;
    if (hits[rank].length < max) hits[rank].push(qator(l));
  }
  return hits.flat().slice(0, max);
}

// Qidiruv matnini bir xil ko'rinishga keltirish: iPhone ’ belgisi, to'liq/yarim kenglikdagi harflar
const norm = t => t.normalize('NFKC').trim().toLowerCase().replace(/[‘’ʻʼ`´]/g, "'");

// Tuslangan shakldan lug'at shakliga: [qo'shimcha, asosiy shakllar]
const GO = ['わいういえお', 'かきくいけこ', 'がぎぐいげご', 'さしすしせそ', 'たちつってと', 'なにぬんねの', 'ばびぶんべぼ', 'まみむんめも', 'らりるっれろ'];
const FORMS = [
  ...['ました', 'ません', 'ませんでした', 'ましょう', 'ます', 'たい', 'たかった', 'ながら', 'そう', 'なさい'].flatMap(e => [[e, 'る'], ...GO.map(g => [g[1] + e, g[2]]), ['し' + e, 'する'], ['来' + e, '来る'], ['き' + e, 'くる']]),
  ...['ない', 'なかった', 'なくて', 'なければ', 'ずに'].flatMap(e => [[e, 'る'], ...GO.map(g => [g[0] + e, g[2]]), ['し' + e, 'する'], ['こ' + e, 'くる'], ['来' + e, '来る']]),
  ...['た', 'て', 'たら', 'たり'].flatMap(e => [[e, 'る'], ['し' + e, 'する'], ['来' + e, '来る'], ['き' + e, 'くる'], ['行っ' + e, '行く'],
    ...GO.filter(g => 'わかさたら'.includes(g[0])).map(g => [(g[0] === 'わ' ? 'っ' : g[3]) + e, g[2]])]),
  ...['だ', 'で', 'だら', 'だり'].flatMap(e => [['い' + e, 'ぐ'], ['ん' + e, 'む'], ['ん' + e, 'ぶ'], ['ん' + e, 'ぬ']]),
  ...['いる', 'いた', 'います', 'いました', 'いない', 'しまう', 'しまった', 'ください', 'る', 'た'].flatMap(e => [['て' + e, 'て'], ['で' + e, 'で']]),
  ['られる', 'る'], ['させる', 'る'], ['される', 'する'], ['させる', 'する'], ['できる', 'する'], ['よう', 'る'], ['しよう', 'する'], ['れば', 'る'], ['すれば', 'する'],
  ...GO.flatMap(g => [[g[0] + 'れる', g[2]], [g[0] + 'せる', g[2]], [g[4] + 'る', g[2]], [g[4] + 'ば', g[2]], [g[5] + 'う', g[2]]]),
  ['くない', 'い'], ['かった', 'い'], ['くなかった', 'い'], ['くて', 'い'], ['ければ', 'い'], ['く', 'い'], ['する', ''], ['な', ''], ['に', ''], ['だ', ''], ['です', ''],
];
function baseForms(q) {
  const seen = new Set([q]);
  let step = [q];
  for (let i = 0; i < 4; i++) step = step.flatMap(w => FORMS.filter(([e]) => w.endsWith(e)).map(([e, b]) => w.slice(0, -e.length) + b)).filter(w => (w.length > 1 || /[一-龯]/.test(w)) && !seen.has(w) && seen.add(w));
  return [...seen].slice(1);
}
const swapKana = q => /[ァ-ヶ]/.test(q) ? q.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt() - 96)) : q.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt() + 96));

// ’ belgisi tushib qolgan yoki x/h almashgan yozuv ham topilsin: oqituvchi, xavo
const fold = t => t.replace(/'/g, '').replace(/x/g, 'h');
// uz.txt dan o'zbekcha so'z bo'yicha: {w TAB r: tartib}, kichigi yaxshi
function uzHits(uz, q) {
  const best = q => {
    const f = fold(q), found = new Map();
    for (const l of uz) {
      if (!fold(l).includes(f)) continue;
      const [w, r, t, m] = l.split('\t');
      let n = 99;
      norm(t).replace(/\(.*?\)/g, '').split(',').forEach((k, i) => {
        k = k.trim();
        const how = k === q ? 0 : fold(k) === f ? 10 : f.length > 2 && fold(k).startsWith(f) ? 20 : f.length > 2 && fold(k).split(' ').includes(f) ? 30 : 99;
        n = Math.min(n, how + (m === 'x' ? Math.min(i, 1) / 2 : 1 + +m[i] + (/^[ァ-ヶー]+$/.test(w) ? .5 : 0)));
      });
      if (n < 99) found.set(w + '\t' + r, n);
    }
    return found;
  };
  const a = best(q), stem = q.replace(/(larni|lar|ning|ni|ga|da|dan)$/, ''), verb = q.replace(/(i?sh|yapman|yapti|di|adi|ydi|gan|ib)$/, '');
  if (!a.size && stem !== q && stem.length > 1) return best(stem);
  if (verb !== q && verb.length > 1) for (const [k, n] of best(verb + 'moq')) if (n < 11) a.set(k, Math.min(n + .5, a.get(k) ?? 99)); // yugurish -> yugurmoq
  return a;
}

// Avval kartochkadagi so'zlar (o'zbekcha ham), keyin katta lug'at. words: {w, r, uz, ru}, lines: dict.txt, uz: uz.txt qatorlari
function search(words, lines, text, uz = []) {
  const q = norm(text);
  if (!q) return [];
  const jp = /[ぁ-ヶ一-龯々]/.test(q), bases = new Set(jp ? [swapKana(q), ...baseForms(q)] : []);
  const hx = k => k.replace(/h/g, 'x'); // xavo = havo
  const rank = x => {
    const keys = [x.w, x.r, ...parts(norm(x.uz)), ...parts(norm(x.ru))].map(norm);
    return keys.includes(q) ? 0 : bases.has(x.w) || bases.has(x.r) || keys.some(k => hx(k) === hx(q)) ? 1 : keys.some(k => k.startsWith(q)) ? 2 : keys.some(k => k.includes(q)) ? 3 : 4;
  };
  const own = words.map(x => [rank(x), x]).filter(x => x[0] < 4).sort((a, b) => a[0] - b[0]).slice(0, 40).map(x => x[1]);
  const have = new Set(own.map(x => x.w + '\t' + x.r));
  const exact = !bases.size ? [] : lines.flatMap(l => {
    const [w, r, alt] = l.split('\t');
    return bases.has(w) || bases.has(r) || alt.split(' ').some(a => bases.has(a)) ? [qator(l)] : [];
  }).sort((a, b) => bases.has(b.w) - bases.has(a.w)).slice(0, 20);
  const res = lookup(lines, q), top = res.length && res.some(x => x.w === q || x.r === q);
  const hits = jp ? new Map() : uzHits(uz, q), near = [];
  if (hits.size) for (const l of lines) {
    const [w, r] = l.split('\t'), n = hits.get(w + '\t' + r);
    if (n !== undefined) { near.push([n, qator(l)]); hits.delete(w + '\t' + r); }
  }
  const viaUz = near.sort((a, b) => a[0] - b[0]).slice(0, 40).map(x => x[1]);
  const out = [];
  for (const x of [...viaUz, ...(top ? [...res, ...exact] : [...exact, ...res])]) { const k = x.w + '\t' + x.r; if (!have.has(k)) { have.add(k); out.push(x); } }
  // to'liq mos oddiy so'z (it, suv) qisman mos kartochkalardan oldin
  const sure = own.filter(x => rank(x) < 2), first = out.filter(x => (near.find(n => n[1] === x) || [99])[0] < 10);
  return [...sure, ...first, ...own.filter(x => !sure.includes(x)), ...out.filter(x => !first.includes(x))];
}
