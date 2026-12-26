const KEY = 'yapon-gram', app = document.getElementById('app'), PER_DAY = [5, 10, 15];
let st = { s: {}, lv: 0, n: 5 }; // s: takrorlash, lv: daraja (0: hammasi), n: kunlik yangi qolip
try { st = { ...st, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
if (!PER_DAY.includes(st.n)) st.n = 5;
if (![0, 1, 2, 3, 4, 5].includes(st.lv)) st.lv = 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { alert("Natija saqlanmadi: brauzer xotirasi yopiq yoki to'lgan."); } };
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
// Furigana: So'z daftar bilan bitta standart. Bilingan o'qilishlar va qo'lda qo'yilgan belgilar o'sha yerdan o'qiladi
const soz = () => { try { const d = JSON.parse(localStorage.getItem('yapon-soz')); return d && typeof d === 'object' ? d : {}; } catch { return {}; } };
let bilim; // { fu, k, auto }
const yukla = () => { const d = soz(); let a = []; try { a = JSON.parse(localStorage.getItem('yapon-soz-bilim')) || []; } catch {} return bilim = { fu: d.fu || 0, k: d.k || {}, auto: new Set(a) }; };
const biladi = key => bilinadi(key, (bilim || yukla()).k, bilim.auto);
const gap = (x, i, blank) => gapFuri(x.ex[i][1], FURI.get(x.w + '.' + i), { fu: (bilim || yukla()).fu, bor: biladi, blank }) ?? mark(x.ex[i][1], blank);
const furi = (key, el) => furiPanel(key, el, biladi(key));
function bil(v) {
  const d = soz(); d.k = d.k && typeof d.k === 'object' ? d.k : {}; belgila(d.k, v);
  try { localStorage.setItem('yapon-soz', JSON.stringify(d)); } catch { alert("Belgi saqlanmadi: brauzer xotirasi yopiq yoki to'lgan."); }
  yukla(); furiYangila(app, bilim.fu, biladi);
}
const LV = n => 'N' + n, level = () => QOLIP.filter(x => !st.lv || x.lv === st.lv), byId = id => QOLIP.find(x => x.w === id);
const bugun = t => level().filter(x => st.s[x.w]?.a === t).length; // tanlangan darajada bugun boshlanganlar
const hisob = l => { const n = [0, 0, 0, 0]; for (const x of QOLIP) if (x.lv === l) n[daraja(st.s[x.w])]++; return n; };
// iPhone'dagi Eloquence ovozlari robotga o'xshaydi: ular oxirida. So'z daftarda tanlangan ovoz bu yerda ham ishlaydi
const ROBOT = /eloquence|^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/i;
const rankVoice = v => ROBOT.test(v.voiceURI) || ROBOT.test(v.name) ? 3 : /premium|enhanced|siri/i.test(v.voiceURI + v.name) ? 0 : 1;
const voice = () => { let my; try { my = JSON.parse(localStorage.getItem('yapon-soz')).v; } catch {} const l = speechSynthesis.getVoices().filter(v => /^ja/i.test(v.lang)).sort((a, b) => rankVoice(a) - rankVoice(b)); return l.find(v => v.voiceURI === my) || l[0]; };
const say = t => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/[\[\]]/g, '')), v = voice(); if (v) u.voice = v; u.lang = 'ja-JP'; speechSynthesis.speak(u); };

function show(html, acts) {
  app.innerHTML = html; scrollTo(0, 0);
  app.onclick = e => { const b = e.target.closest('[data-a]'); if (b) (acts[b.dataset.a] || { furi, bil }[b.dataset.a])(b.dataset.v, b); };
  app.onkeydown = e => { if (e.key === 'Enter' && e.target.matches('ruby')) furi(e.target.dataset.v, e.target); };
}
const back = t => `<div class="top"><button class="link" data-a="back">‹ Orqaga</button><span class="dim">${t}</span></div>`;
const mark = (t, blank) => esc(t).replace(/\[(.+?)\]/, blank ? '<b>＿＿＿</b>' : '<b>$1</b>');
// O'zbekcha matn ichidagi yaponcha bo'laklar yapon shriftida
const mix = t => esc(t).replace(/[〜぀-ヿ一-龯々]+/g, '<span lang="ja">$&</span>');
const item = (x, tur) => `<button data-a="open" data-v="${x.w}"><span><span lang="ja" class="q">${mix(x.q)}</span><br>${mix(x.uz)}${tur === true ? `<br><span class="dim">Turi: ${mix(x.tur)}</span>` : ''}</span><span class="dim">${LV(x.lv)}</span></button>`;

function home() {
  const t = dayOf(), due = level().filter(x => isDue(st.s[x.w], t)).length, boshqa = QOLIP.filter(x => isDue(st.s[x.w], t)).length - due;
  const left = Math.max(0, Math.min(level().filter(x => !st.s[x.w]).length, st.n - bugun(t)));
  show(`<div class="top"><h1>Grammatika daftar</h1><a href="../">So'z daftar</a></div>
  <input id="find" type="search" placeholder="Qidirish: 〜ても, shart, причина" aria-label="Qidirish" autocomplete="off">
  <div id="res" class="list" hidden></div>
  <div id="body" style="display:contents">
  <button class="main" data-a="learn">${due + left ? `Bugun: ${due} ta takror, ${left} ta yangi` : 'Bugungi qoliplar tugadi'}</button>
  <button data-a="quiz">Test: 10 ta savol</button>
  <div class="row lv" role="group" aria-label="Daraja">${[0, 5, 4, 3, 2, 1].map(n => `<button data-a="lv" data-v="${n}" class="${st.lv === n ? 'on' : ''}" aria-pressed="${st.lv === n}">${n ? LV(n) : 'Hammasi'}</button>`).join('')}</div>
  ${boshqa ? `<p class="dim">Boshqa darajalarda ${boshqa} ta qolip takrorlashni kutyapti</p>` : ''}
  <h2>O'zlashtirish</h2>
  <div class="list lvl">${[5, 4, 3, 2, 1].map(l => { const [n0, n1, n2, n3] = hisob(l), n = n0 + n1 + n2 + n3; return `<button data-a="lv" data-v="${l}"><span><span class="top"><strong>${LV(l)}</strong><span class="dim">${n1 + n2 ? `${n1 + n2} ta o'rganilmoqda` : ''}</span></span><progress max="${n}" value="${n3}" aria-label="O'zlashtirildi"></progress></span><span class="dim" style="white-space:nowrap">${n3} / ${n}</span></button>`; }).join('')}</div>
  <p class="dim">O'zlashtirildi: ketma-ket kamida 4 marta eslangan qolip.</p>
  <h2>Turkumlar</h2>
  <div class="list">${Object.entries(BOLIM).map(([k, n]) => [k, n, level().filter(x => x.cat === k)]).filter(x => x[2].length).map(([k, n, l]) => `<button data-a="cat" data-v="${k}"><span>${n}</span><span class="dim">${l.length}</span></button>`).join('')}</div>
  <div class="list"><button data-a="books"><span>Kitoblar bo'yicha</span><span class="dim">N3, N2 スピードマスター</span></button><button data-a="forms"><span>Fe'l shakllari jadvali</span><span class="dim">い-bosqich, た-shakl</span></button><button data-a="set"><span>Kuniga yangi qolip</span><span class="dim">${st.n} ta</span></button><button data-a="about"><span>Manbalar</span><span></span></button></div></div>`,
  { learn: () => learn(), quiz: () => quiz(), cat, books: () => books(), forms: () => forms(), about, open: id => page(id, home),
    lv: v => { st.lv = +v; save(); home(); }, set: () => { st.n = PER_DAY[(PER_DAY.indexOf(st.n) + 1) % 3]; save(); home(); } });
  document.getElementById('find').oninput = e => {
    const r = find(e.target.value), on = !!e.target.value.trim(), box = document.getElementById('res');
    box.hidden = !on; document.getElementById('body').style.display = on ? 'none' : 'contents';
    box.innerHTML = r.length ? r.map(item).join('') : '<div>Topilmadi</div>';
  };
}

// Qolipning o'zagi: 〜ないで・〜ずに -> ないで, ずに
const cores = x => [...new Set(x.q.replace(/\s*\(.*?\)/g, '').split(/[・、]| va /).map(p => p.replace(/〜/g, '').trim()).filter(p => /^[ぁ-ヿ一-龯]+$/.test(p)).flatMap(p => p.length > 2 && p.endsWith('だ') ? [p, p.slice(0, -1)] : [p]))];
function find(text) {
  const q = fold(norm(text)).replace(/[〜~]/g, '');
  if (!q) return [];
  const rank = x => {
    const c = cores(x), t = fold(norm([x.uz, x.ru].join(' ')));
    return c.includes(q) ? 0 : c.some(k => k.startsWith(q)) ? 1 : c.some(k => k.includes(q)) ? 2 : t.includes(q) ? 3
      : c.some(k => k.length > 1 && q.includes(k)) ? 4 : fold(norm([x.tur, BOLIM[x.cat]].join(' '))).includes(q) ? 5 : 9;
  };
  return QOLIP.map(x => [rank(x), x]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, 40).map(x => x[1]);
}

function cat(k) {
  const l = level().filter(x => x.cat === k).sort((a, b) => b.lv - a.lv);
  show(back(`${st.lv ? LV(st.lv) : 'Hamma daraja'} · ${l.length} ta`) + `<h1>${BOLIM[k]}</h1><div class="list">${l.map(x => item(x, true)).join('')}</div>`,
    { back: home, open: id => page(id, () => cat(k)) });
}

// Kitoblar: darslar ro'yxati va dars qoliplari (kitob.js)
const unit = u => u[4].split(' ').map(byId);
function books() {
  show(back('') + `<h1>Kitoblar</h1><p class="dim">Kitobdagi dars tartibida. Izoh va misollar bizniki, kitobdan ko'chirilmagan.</p>${KITOB.map(([n, , l], b) => `<h2 lang="ja">${n}</h2><div class="list">${l.map((u, i) => `<button data-a="unit" data-v="${b}.${i}"><span><span lang="ja">${u[0]} ${u[1]}</span>${u[2] ? `<br><span class="dim">${esc(u[2])}, ${u[3]}-bet</span>` : ''}</span><span class="dim">${unit(u).filter(x => st.s[x.w]).length} / ${unit(u).length}</span></button>`).join('')}</div>`).join('')}`,
    { back: home, unit: v => { const y = scrollY; lesson(v, () => { books(); scrollTo(0, y); }); } });
}
function lesson(v, exit) {
  const [b, i] = v.split('.'), u = KITOB[b][2][i], l = unit(u), here = () => lesson(v, exit);
  show(back(`${l.length} ta qolip`) + `<h1 lang="ja">${u[0]} ${u[1]}</h1><div class="row"><button class="main" data-a="learn">Yodlash</button><button data-a="quiz">Test</button></div><div class="list">${l.map(x => item(x, true)).join('')}</div>`,
    { back: exit, learn: () => learn(l, here), quiz: () => quiz(l, here), open: id => page(id, here) });
}

// "Farqi" matnida tilga olingan boshqa qoliplar
function related(x) {
  const runs = new Set((x.farq.match(/[ぁ-ヿ一-龯〜]+/g) || []).flatMap(r => [r, r.replace(/〜/g, '')]));
  return QOLIP.filter(o => o !== x && cores(o).some(c => c.length > 1 && runs.has(c))).slice(0, 6);
}
const exs = x => x.ex.map(([id, j, uz, ru], i) => `<div class="b"><div class="top"><div lang="ja" class="ja">${gap(x, i)}</div><button class="link" data-a="say" data-v="${i}" aria-label="Gapni eshitish">Eshitish</button></div><div>${esc(uz)}</div><div class="dim" lang="ru">${esc(ru)}</div></div>`).join('');
function page(id, exit) {
  const x = byId(id), rel = related(x);
  show(back(`${LV(x.lv)} · ${BOLIM[x.cat]}`) + `<div><h1 lang="ja">${mix(x.q)}</h1><p class="tr">${mix(x.uz)}</p><p class="dim" lang="ru">${esc(x.ru)}</p></div>
  <div class="list"><div class="b"><span class="dim">Turi</span><br>${mix(x.tur)}</div><div class="b"><span class="dim">Qo'shilishi</span><br>${mix(x.ul)}</div></div>
  <h2>Nega shunday?</h2><div class="list"><div class="b">${mix(x.nega)}.<p class="dim">${x.m === 'W' ? "Kelib chiqishi Wiktionary bilan solishtirilgan" : "So'zlarning lug'aviy ma'nosidan chiqarilgan izoh"}</p></div></div>
  <h2>Farqi</h2><div class="list"><div class="b">${mix(x.farq)}.</div>${rel.map(item).join('')}</div>
  <h2>Misollar</h2><div class="list">${exs(x)}</div>
  <p class="dim">${x.ex.map(e => e[0] ? `Gap manbasi: Tatoeba <a href="https://tatoeba.org/sentences/show/${e[0]}">${e[0]}</a>${e[4] ? " (ruschasi bizniki)" : ''}` : "Gapni o'zimiz tuzganmiz").join('<br>')}</p>`,
  { back: exit, open: v => page(v, () => page(id, exit)), say: i => say(x.ex[i][1]) });
}

function learn(only, exit = home) { // only: kitob darsi qoliplari, kunlik chegarasiz
  const t = dayOf(), used = bugun(t);
  const due = level().filter(x => isDue(st.s[x.w], t)), l = [...spread(due), ...queue(level().filter(x => !st.s[x.w]), st.s, t, st.n - used)];
  let left = only ? [...only] : l;
  const next = () => {
    if (!left.length) return show(back('') + `<div class="card"><div class="tr">Qoliplar tugadi</div></div><button class="main" data-a="quiz">Test ishlash</button>`, { back: exit, quiz: () => quiz(only, exit) });
    const x = left[0];
    show(back(`${left.length} ta qoldi`) + `<div class="card"><div lang="ja" class="big">${mix(x.q)}</div><div lang="ja" class="ja">${gap(x, 0)}</div></div><button class="main" data-a="flip">Javobni ko'rish</button>`,
      { back: exit, flip: () => {
        show(back(`${LV(x.lv)} · ${BOLIM[x.cat]}`) + `<div><h1 lang="ja">${mix(x.q)}</h1><p class="tr">${mix(x.uz)}</p><p class="dim" lang="ru">${esc(x.ru)}</p></div><div class="list">${exs(x)}<div class="b"><span class="dim">Qo'shilishi</span><br>${mix(x.ul)}</div><div class="b"><span class="dim">Nega shunday?</span><br>${mix(x.nega)}.</div><div class="b"><span class="dim">Farqi</span><br>${mix(x.farq)}.</div></div>
        <div class="row"><button data-a="g" data-v="again">Bilmadim</button><button data-a="g" data-v="hard">Qiyin</button><button class="main" data-a="g" data-v="good">Bildim</button></div>`,
        { back: exit, say: i => say(x.ex[i][1]), g: v => { st.s[x.w] = grade(st.s[x.w], v, t); save(); left = v === 'again' ? [...left.slice(1), x] : left.slice(1); next(); } });
      } });
  };
  next();
}

// Test variantlari: javobga ma'nosi yaqin yoki "Farqi" da tilga olingan qoliplar chiqmaydi
const near = (a, b) => a.cat === b.cat || similar(a, b) || related(a).includes(b) || related(b).includes(a) || cores(a).some(c => cores(b).includes(c));
const PLAIN = ['desu', 'i_adj', 'na_adj', 'no_gen', 'ka', 'ne_yo', 'ya', 'jita', 'wo', 'ni', 'masu', 'ta', 'te', 'nai', 'nda', 'wa', 'ga', 'mo']; // deyarli har gapga tushadi: noto'g'ri variant bo'lolmaydi
function question(x, kind, pool = QOLIP) {
  const wrong = [];
  for (const o of [...shuffle(pool), ...shuffle(QOLIP)]) if (wrong.length < 3 && !PLAIN.includes(o.w) && !near(x, o) && !wrong.some(w => w === o || near(w, o))) wrong.push(o);
  const opt = shuffle([x, ...wrong]), e = x.ex[Math.floor(Math.random() * x.ex.length)];
  if (kind === 'gap') return { x, opt, e, head: 'Bo\'sh joyga qaysi qolip mos?', body: `<div lang="ja" class="ja">${gap(x, x.ex.indexOf(e), true)}</div><div>${esc(e[2])}</div><div class="dim" lang="ru">${esc(e[3])}</div>`, label: o => `<span lang="ja">${mix(o.q)}</span>` };
  return { x, opt, e, head: "Belgilangan qolipning ma'nosi qaysi?", body: `<div lang="ja" class="big">${mix(x.q)}</div><div lang="ja" class="ja">${gap(x, x.ex.indexOf(e))}</div>`, label: o => mix(o.uz) };
}
function quiz(only, exit = home) {
  const started = level().filter(x => st.s[x.w]), pool = only || (started.length >= 10 ? started : level());
  const qs = shuffle(pool).slice(0, 10).map((x, i) => question(x, i % 2 ? 'mano' : 'gap', level()));
  let n = 0, right = 0;
  const next = () => {
    if (n === qs.length) return show(back('') + `<div class="card"><div class="big">${right} / ${qs.length}</div></div><button class="main" data-a="again">Yana 10 ta</button>`, { back: exit, again: () => quiz(only, exit) });
    const { x, opt, e, head, body, label } = qs[n];
    show(back(`${n + 1} / ${qs.length}`) + `<p class="dim">${head}</p><div class="card">${body}</div>${opt.map((o, i) => `<button data-a="pick" data-v="${i}">${label(o)}</button>`).join('')}<div id="after" hidden><div class="list"><div class="b"><div lang="ja" class="ja">${gap(x, x.ex.indexOf(e))}</div><div>${esc(e[2])}</div><p>${mix(x.nega)}.</p></div></div><div class="row" style="margin-top:16px"><button data-a="more">Batafsil</button><button class="main" data-a="next">Keyingisi</button></div></div>`,
    { back: exit, next: () => { n++; next(); }, more: () => page(x.w, () => { n++; next(); }),
      pick: (v, b) => { if (!document.getElementById('after').hidden) return; const ok = opt[v] === x; right += ok; app.querySelectorAll('[data-a=pick]')[opt.indexOf(x)].classList.add('ok'); if (!ok) b.classList.add('no'); const a = document.getElementById('after'); a.hidden = false; a.scrollIntoView({ block: 'end' }); } });
  };
  next();
}

const FORM = [['Lug\'at shakli', '書く', '飲む', '待つ', '買う', '話す', '泳ぐ', '食べる', 'する', '来る'],
  ['あ-bosqich + ない', '書かない', '飲まない', '待たない', '買わない', '話さない', '泳がない', '食べない', 'しない', '来(こ)ない'],
  ['い-bosqich + ます', '書きます', '飲みます', '待ちます', '買います', '話します', '泳ぎます', '食べます', 'します', '来(き)ます'],
  ['て-shakl', '書いて', '飲んで', '待って', '買って', '話して', '泳いで', '食べて', 'して', '来(き)て'],
  ['た-shakl', '書いた', '飲んだ', '待った', '買った', '話した', '泳いだ', '食べた', 'した', '来(き)た'],
  ['え-bosqich + ば', '書けば', '飲めば', '待てば', '買えば', '話せば', '泳げば', '食べれば', 'すれば', '来(く)れば'],
  ['Imkoniyat', '書ける', '飲める', '待てる', '買える', '話せる', '泳げる', '食べられる', 'できる', '来(こ)られる'],
  ['Irodali (〜よう)', '書こう', '飲もう', '待とう', '買おう', '話そう', '泳ごう', '食べよう', 'しよう', '来(こ)よう'],
  ['Majhul', '書かれる', '飲まれる', '待たれる', '買われる', '話される', '泳がれる', '食べられる', 'される', '来(こ)られる'],
  ['Orttirma', '書かせる', '飲ませる', '待たせる', '買わせる', '話させる', '泳がせる', '食べさせる', 'させる', '来(こ)させる'],
  ['Buyruq', '書け', '飲め', '待て', '買え', '話せ', '泳げ', '食べろ', 'しろ', '来(こ)い']];
function forms() {
  show(back('') + `<h1>Fe'l shakllari jadvali</h1>
  <p>Yaponcha fe'l uch guruh. Godan (五段) fe'lning oxirgi bo'g'ini あ, い, う, え, お qatorida siljiydi. Ichidan (一段) da faqat る almashadi. する va 来る qoidasiz.</p>
  <div class="scroll" tabindex="0"><table>${FORM.map((r, i) => `<tr>${r.map((c, k) => k ? `<${i ? 'td' : 'th'} lang="ja">${c}</${i ? 'td' : 'th'}>` : `<th>${mix(c)}</th>`).join('')}</tr>`).join('')}</table></div>
  <h2>Nega て-shaklda tovush o'zgaradi?</h2><div class="list"><div class="b">Avval い-bosqichga て to'g'ridan-to'g'ri qo'shilgan: 書きて, 飲みて, 買ひて. Aytishga yengil bo'lishi uchun keyin qisqargan: 書いて, 飲んで, 買って. Bu hodisa 音便 (onbin) deyiladi.</div><div class="b">む, ぶ, ぬ dan keyin burun tovushi て ni jarangli で ga aylantiradi: 飲んで, 遊んで, 死んで.</div><div class="b">Bitta istisno: 行く → 行って (行いて emas).</div></div>`, { back: home });
}
function about() {
  show(back('') + `<h1>Manbalar</h1><div class="list">
  <div class="b"><b>Yaponcha gaplar</b><br>Tatoeba loyihasidan, <a href="https://tatoeba.org">tatoeba.org</a> (CC BY 2.0 FR). Har gapning raqami sahifasida turibdi. ${QOLIP.filter(x => x.ex.some(e => !e[0])).length} ta qolipning gapini o'zimiz tuzdik, sahifasida belgiladik. O'zbekcha tarjimalar bizniki, ruschalari Tatoeba'dan yoki belgilangan joyda bizniki.</div>
  <div class="b"><b>Ma'nolar</b><br>JMdict lug'ati bilan solishtirilgan: <a href="https://www.edrdg.org/jmdict/j_jmdict.html">EDRDG</a> (CC BY-SA 4.0).</div>
  <div class="b"><b>So'zlarning kelib chiqishi</b><br><a href="https://en.wiktionary.org/wiki/Category:Japanese_particles">Wiktionary</a> (CC BY-SA 4.0). Solishtirilganlari sahifasida aytilgan. Qolgan «Nega shunday?» izohlari so'z tarkibidan chiqarilgan: eslab qolishga yordam beradi, lekin ilmiy etimologiya emas.</div>
  <div class="b"><b>Kitoblar</b><br>Darslar tartibi «スピードマスター» N3 va N2 grammatika kitoblaridan. Kitobdan faqat qoliplar ro'yxati olingan.</div>
  <div class="b"><b>Darajalar</b><br>JLPT 2010-yildan beri rasmiy grammatika ro'yxatini chiqarmaydi, shuning uchun N5–N1 belgilari taxminiy.</div></div>`, { back: home });
}
home();
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
