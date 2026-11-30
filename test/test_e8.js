// zadania w stylu egzaminu ósmoklasisty: struktura, brak NaN/undefined, poprawne indeksy odpowiedzi, zakres klas
const path = require('path'); const A = (f) => require(path.join(__dirname, '..', 'src', f));
['core.js', 'errors.js', 'gens_a.js', 'gens_b.js', 'gens_c.js', 'gens_k2.js', 'gens_k13.js', 'gens_k4p.js', 'gens_k78.js', 'gens_ix.js', 'gens_e8.js', 'themes.js', 'curriculum.js', 'curriculum_more.js', 'engine.js'].forEach(A);
const U = MP.util, I = MP.items; let bad = 0, tot = 0, nul = 0; const show = process.argv.includes('--show');
const txt = (it) => JSON.stringify([it.prompt, it.options, it.rows, it.hints, it.sol]);
const err = (m, it) => { bad++; if (bad < 15) console.log('✗', m, U.plain(String(it && it.prompt || '')).replace(/<[^>]+>/g, ' ').slice(0, 160)); };
const G = MP.E8._gens;
for (const sk of Object.keys(G)) {
  if (!MP.SK[sk]) { console.log('✗ brak umiejętności', sk); bad++; continue; }
  G[sk].forEach((g, gi) => {
    for (let k = 0; k < 400; k++) { const r = U.rng(k * 7919 + gi * 31 + 1); MP.grade = Math.max(g.minG, 4 + (k % 5)); let it; try { it = g.fn(r); } catch (e) { err('wyjątek ' + sk + ' ' + e.message, null); continue; }
      tot++; if (!it) { nul++; continue; }
      const t = txt(it); if (/NaN|undefined|Infinity|\[object/.test(t)) err('NaN/undefined ' + sk, it);
      if (it.type === 'choice') { const L = it.options.map(o => U.plain(o.label.replace(/^[A-E]\. /, ''))); if (new Set(L).size !== L.length) err('powtórzona odpowiedź ' + sk, it); if (!(it.answer.correct >= 0 && it.options[it.answer.correct].ok)) err('zły indeks ' + sk, it); if (!I.check(it, it.answer.correct).ok) err('check ' + sk, it); }
      else if (['pf', 'ab', 'tn'].includes(it.type)) { if (it.answer.correct.some((c, i) => !(c >= 0 && c < it.rows[i].opts.length))) err('zły indeks wiersza ' + sk, it); it.rows.forEach(rw => { if (new Set(rw.opts).size !== rw.opts.length) err('powtórzona opcja w wierszu ' + sk, it); }); if (!I.check(it, it.answer.correct.slice()).ok) err('check ' + sk, it); }
      else if (it.type === 'input') { if (!(it.answer.value && Number.isFinite(U.val(it.answer.value)))) err('wartość ' + sk, it); }
      if (!it.hints || it.hints.length < 3 || !it.sol || !it.sol.length) err('wskazówki/rozwiązanie ' + sk, it);
      if (show && k === 0) console.log('\n[' + sk + ' kl≥' + g.minG + '] ' + U.plain(it.prompt).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') + '\n   ' + (it.options ? it.options.map(o => (o.ok ? '*' : '') + U.plain(o.label)).join(' | ') : it.rows ? it.rows.map((rw, i) => U.plain(rw.q) + ' → ' + rw.opts.map((o, j) => (j === it.answer.correct[i] ? '*' : '') + U.plain(o)).join(' / ')).join(' || ') : '= ' + U.plain(U.fmtNum(it.answer.value))));
    }
  });
}
// w aplikacji: zadanie e8 buduje się z ziarna i pojawia tylko od właściwej klasy
let gated = 0; for (const sk of Object.keys(G)) { const minG = Math.min(...G[sk].map(g => g.minG)); MP.grade = minG - 1; if (minG > 1 && MP.E8.has(sk)) gated++; }
if (gated) { console.log('✗ zadania pojawiają się poniżej swojej klasy'); bad++; }
console.log('Generatorów: ' + MP.E8.count() + ' w ' + Object.keys(G).length + ' umiejętnościach · zadań: ' + tot + ' · odrzuconych (null): ' + nul + ' · błędów: ' + bad);
if (bad || nul / tot > 0.15) process.exit(1);
