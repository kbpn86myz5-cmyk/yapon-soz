// node make_ics.js : eslatma.ics (iPhone taqvimi uchun obuna) ni yasaydi. Har 30 daqiqa, 8:00-21:30, kuniga 9 yangi so'z, har biri 3 marta
const fs = require('fs');
const { WORDS } = new Function(fs.readFileSync(__dirname + '/words.js', 'utf8') + ';return{WORDS}')();
// shortcut: 90 kun (2026-12-23 dan). Tugashidan oldin DAYS ni oshirib qayta yasang, tartib o'zgarmaydi; N3 so'zlari 153 kunga yetadi
const START = Date.UTC(2026, 11, 23), DAYS = 90, NEW = 9;
let seed = 20261223; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const by = new Map(), list = [];
for (const [, x] of WORDS.filter(x => x.lv === 3).map(x => [rnd(), x]).sort((a, b) => a[0] - b[0])) by.set(x.cat, [...(by.get(x.cat) || []), x]);
for (let i = 0; [...by.values()].some(c => c[i]); i++) for (const c of by.values()) if (c[i]) list.push(c[i]); // yonma-yon so'zlar turli turkumdan
// [uchlik, bosqich]: tanishuv, yaponchadan eslash, o'zbekchadan eslash; oralarida boshqa so'zlar turadi
const PLAN = [[0, 0], [1, 0], [0, 1], [1, 1], [2, 0], [0, 2], [2, 1], [1, 2], [2, 2]];
const TITLE = [x => `${x.w}${x.w === x.r ? '' : ` (${x.r})`} ${x.uz} · ${x.ru}`, x => `${x.w}: ma'nosi nima?`, x => `${x.uz}: yaponchasi nima?`];
const esc = s => s.replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n');
const fold = l => { let o = '', n = 0; for (const c of l) { const b = Buffer.byteLength(c); if (n + b > 74) { o += '\r\n '; n = 1; } o += c; n += b; } return o; }; // RFC 5545: satr 75 baytgacha
const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//yapon-soz//eslatma//UZ', "X-WR-CALNAME:Yaponcha so'zlar", 'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D'];
for (let d = 0; d < DAYS; d++) {
  const w = i => list[d * NEW + i], day = new Date(START + d * 864e5).toISOString().slice(0, 10).replace(/-/g, '');
  const slots = PLAN.flatMap(([g, s]) => [0, 1, 2].map(k => [w(g * 3 + k), TITLE[s]]));
  slots.push([d ? list[(d - 1) * NEW + d % NEW] : w(0), x => (d ? 'Kechagi' : 'Bugungi') + ` so'z. ${TITLE[1](x)}`]);
  slots.forEach(([x, title], i) => {
    const m = 480 + i * 30, at = q => `${day}T${String(q / 60 | 0).padStart(2, '0')}${String(q % 60).padStart(2, '0')}00`, t = esc(title(x)); // vaqt mintaqasiz: telefon qayerda bo'lsa, o'sha yerning soati
    out.push('BEGIN:VEVENT', `UID:${day}-${i}@yapon-soz`, 'DTSTAMP:20261223T000000Z', 'DTSTART:' + at(m), 'DTEND:' + at(m + 5), 'SUMMARY:' + t,
      'DESCRIPTION:' + esc(`${x.w} (${x.r})\n${x.uz}\n${x.ru}\n\n${x.ex.replace(/[[\]]/g, '')}\n${x.exUz}`), 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0S', 'DESCRIPTION:' + t, 'END:VALARM', 'END:VEVENT');
  });
}
out.push('END:VCALENDAR');
fs.writeFileSync(__dirname + '/eslatma.ics', out.map(fold).join('\r\n') + '\r\n');
