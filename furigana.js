// Furigana va o'zlashtirish standarti. FURI_RAW: furi.js (so'z|gapdagi ieroglif:o'qilish ...)
const FURI = new Map(FURI_RAW.trim().split('\n').map(l => { const [w, u] = l.split('|'); return [w, u ? u.split(' ').map(p => p.split(':')) : []]; }));
// Standart: oraliq (kun) takrorlash natijasidan chiqadi. 20 kun = ketma-ket kamida 4 marta eslangan
const DARAJA = ['Yangi', "O'rganilyapti", 'Mustahkamlanyapti', "O'zlashtirildi"], OZ = 20;
const daraja = c => !c ? 0 : c.i >= OZ ? 3 : c.i >= 8 ? 2 : 1;
// 山:ざん va 山:さん bitta o'qilish: birinchi tovush jaranglashuvi hisobga olinmaydi
const kalit = (c, r) => c + ':' + r[0].normalize('NFD')[0] + r.slice(1);
const hiraga = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt() - 96));
// So'zdagi ieroglif o'qilishlari; bo'linmaydigan so'zda (今日) butun bo'lak
function kalitlar(x) {
  const t = TAHLIL.get(x.w);
  if (t && t.seg && t.seg !== '?') return segs(t).filter(s => s.k).map(s => kalit(s.c, hiraga(s.r)));
  let w = x.w, r = hiraga(x.r || '');
  if (![...w].some(isHan)) return [];
  while (w && !isHan(w[0]) && hiraga(w[0]) === r[0]) { w = w.slice(1); r = r.slice(1); }
  while (w && !isHan(w.at(-1)) && hiraga(w.at(-1)) === r.at(-1)) { w = w.slice(0, -1); r = r.slice(0, -1); }
  return w && r && w !== r ? [kalit(w, r)] : [];
}
// O'zlashtirilgan so'zlardan yig'ilgan o'qilishlar
const ozlashgan = (words, s) => new Set(words.filter(x => daraja(s[x.w]) === 3).flatMap(kalitlar));
// k: qo'lda qo'yilgan belgilar ('活:かつ' yoki butun '活'): 1 bilaman, 0 furigana kerak
const bilinadi = (key, k, auto) => key in k ? !!k[key] : !!k[key.split(':')[0]] || auto.has(key);
// Gapni [matn, o'qilish, kalit, belgilanganmi] bo'laklariga ajratadi
function bolaklar(ex, units) {
  const out = []; let p = 0, b = false;
  const text = s => { for (const t of s.split(/([\[\]])/)) if (t === '[') b = true; else if (t === ']') b = false; else if (t) out.push([t, '', '', b]); };
  for (const [c, r] of units) {
    let i = ex.indexOf(c, p); if (i < 0) return null;
    text(ex.slice(p, i)); out.push([c, r, kalit(c, r), b]); p = i + c.length;
  }
  text(ex.slice(p)); return out;
}
// Gapning HTML ko'rinishi. fu: 0 bilmaganlari, 1 hammasi, 2 yopiq; bor(kalit): bilinadimi; oz: belgilangan so'z ustida furigana kerak emas
function gapFuri(ex, units, { fu, bor, blank, oz }) {
  const l = fu !== 2 && units && bolaklar(ex, units);
  if (!l) return null;
  let h = '', b = false;
  for (const [t, r, key, inB] of l) {
    if (inB !== b) { h += inB ? '<b>' + (blank ? '＿＿＿' : '') : '</b>'; b = inB; }
    if (b && blank) continue;
    h += r ? `<ruby data-a="furi" data-v="${esc(key)}" role="button" tabindex="0"${oz && b ? ' data-oz="1"' : ''}${fu === 0 && (oz && b || bor(key)) ? ' class="hid"' : ''}>${esc(t)}<rt>${esc(r)}</rt></ruby>` : esc(t);
  }
  return h + (b ? '</b>' : '');
}
// Ieroglif bosilganda gap ostida o'qilishi va belgilash tugmalari
function furiPanel(key, el, on, uz) {
  const ja = el.closest('.ja') || el.parentElement, box = ja.parentElement.classList.contains('top') ? ja.parentElement : ja, old = box.nextElementSibling, c = key.split(':')[0], r = el.querySelector('rt').textContent, one = [...c].length === 1;
  if (old?.classList.contains('panel')) { old.remove(); if (old.dataset.k === key) return; }
  const p = document.createElement('div'); p.className = 'panel'; p.dataset.k = key;
  p.innerHTML = `<div><span lang="ja" class="tr">${esc(c)}</span> <span lang="ja">${esc(r)}</span>${one && uz ? `, ${esc(uz)}` : ''}</div>
  <button data-a="bil" data-v="${on ? 0 : 1}|${esc(key)}">${on ? 'Furiganasini qaytarish' : "Bu o'qilishini bilaman"}</button>${one && !on ? `<button data-a="bil" data-v="1|${esc(c)}">${esc(c)}: hamma o'qilishini bilaman</button>` : ''}`;
  box.after(p);
}
// v: "1|活:かつ", "1|活" yoki "0|活:かつ"
function belgila(k, v) {
  const key = v.slice(2), c = key.split(':')[0];
  if (key === c) for (const o in k) if (o.split(':')[0] === c) delete k[o];
  k[key] = +v[0];
}
function furiYangila(app, fu, bor) {
  app.querySelectorAll('ruby[data-v]').forEach(e => e.classList.toggle('hid', fu === 0 && (!!e.dataset.oz || bor(e.dataset.v))));
  app.querySelectorAll('.panel').forEach(e => e.remove());
}
