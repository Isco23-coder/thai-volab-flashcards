// Verifies every Thai word used in www/sentences.js exists in the deck (www/words.js),
// so each sentence word has romanization and tones. Run after build_words.py.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'www/words.js'), 'utf8'), ctx);
vm.runInNewContext(fs.readFileSync(path.join(root, 'www/sentences.js'), 'utf8'), ctx);
const deck = new Set(ctx.window.WORDS.map(w => w.th));
const extra = ['ผม', 'ฉัน', 'ครับ', 'ค่ะ', 'คะ'];
const missing = new Set();
const need = t => t.split(' ').forEach(x => { if (x && !deck.has(x)) missing.add(x); });
extra.forEach(need);
let n = 0;
for (const p of ctx.window.PATTERNS) {
  n++;
  for (const part of p.parts) if (typeof part === 'string' && part[0] !== '@') need(part);
  for (const [name, s] of Object.entries(p.slots)) {
    if (!p.parts.some(x => x && x.s === name)) missing.add(`(slot ${name} unused in "${p.chip}")`);
    const lists = s.by ? Object.values(s.opts) : [s.opts];
    if (s.by) Object.keys(s.opts).forEach(k => { if (!p.slots[s.by].opts.some(o => o[0] === k)) missing.add(`(no "${k}" in ${s.by} of "${p.chip}")`); });
    lists.forEach(l => l.forEach(([th]) => need(th)));
  }
  if (!/\{/.test(p.en)) missing.add(`(no slots in English of "${p.chip}")`);
}
console.log(`${n} sentence patterns checked`);
if (missing.size) { console.log('MISSING from deck: ' + [...missing].join(', ')); process.exit(1); }
console.log('all sentence words are in the deck');
