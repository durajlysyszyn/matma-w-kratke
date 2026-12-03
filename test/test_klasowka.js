// Klasówka jak w szkole: budowa testu diagnostycznego i próbnego sprawdzianu dla każdego działu (kl. 1–8)
const path = require('path'); const A = (f) => require(path.join(__dirname, '..', 'app', f));
['core.js', 'errors.js', 'gens_a.js', 'gens_b.js', 'gens_c.js', 'gens_k2.js', 'gens_k13.js', 'gens_k4p.js', 'gens_k78.js', 'gens_ix.js', 'themes.js', 'curriculum.js', 'curriculum_more.js', 'gens_e8.js', 'engine.js'].forEach(f => { try { A(f); } catch (e) { if (f !== 'gens_e8.js') throw e; } });
const E = MP.engine, CL = ['choice', 'pf', 'ab', 'tn', 'multisel']; let bad = [], n = 0; const show = process.argv.includes('-v');
function check(g, label, tps, S) {
  S = S || { skills: {} }; E.prepCreate(S, tps, Date.now()); const sk = S.prep.skills;
  for (let rep = 0; rep < 3; rep++) { n++;
    const specs = E.klasowka(S, sk); const items = specs.map(E.buildItem);
    const main = specs.filter(x => !x.bonus), cl = main.filter(x => x.part === 1), op = main.filter(x => x.part === 2), bo = specs.filter(x => x.bonus);
    const err = (m) => bad.push(`kl${g} ${label}: ${m}`);
    if (bo.length !== 1 || !specs[specs.length - 1].bonus) err('brak zadania dla mistrza na końcu');
    if (main.length < (g <= 3 ? 6 : 9) || main.length > (g <= 3 ? 10 : 14)) err('liczba zadań ' + main.length);
    if (g >= 4 && cl.length < 4) err('za mało zamkniętych: ' + cl.length);
    if (op.length < 1 && sk.some(x => [1,2,3].some(d => (MP.SK[x].types[d] || []).some(t => !['choice','why','error'].includes(t))))) err('za mało otwartych: ' + op.length);
    specs.forEach((sp, i) => { const it = items[i]; if (sp.part === 1 && !CL.includes(it.type)) err('zamknięte nie jest zamknięte: ' + sp.skill + ' ' + it.type); if (sp.part === 2 && CL.includes(it.type)) err('otwarte jest zamknięte: ' + sp.skill + ' ' + it.type); if (!it.answer) err('brak odpowiedzi ' + sp.skill); });
    for (let i = 1; i < specs.length; i++) if (specs[i].part < specs[i - 1].part) err('kolejność części');
    const cov = new Set(main.map(x => x.skill)); const want = Math.min(sk.length, main.length);
    if (cov.size < want) err(`pokrycie ${cov.size}/${want} umiejętności`);
    // każdy dział z wybranych ma co najmniej 1 zadanie
    { const dzs = MP.DZIALY.filter(dz => dz.topics.some(t => t.skills.some(x => sk.includes(x)))); const hit = dzs.filter(dz => dz.topics.some(t => t.skills.some(x => cov.has(x)))).length;
      if (hit < Math.min(dzs.length, main.length)) err(`działy z zadaniem ${hit}/${Math.min(dzs.length, main.length)}`); }
    const sc = E.scoreKlasowka(items, specs, specs.map(() => undefined)); if (sc.pts !== 0 || sc.max !== main.reduce((a, x) => a + x.pts, 0)) err('punktacja');
    if (show && rep === 0) console.log(`kl${g} ${label.slice(0, 40).padEnd(40)} zamkn. ${cl.length} · otw. ${op.length} · mistrz · ${sc.max} pkt · ${cov.size}/${sk.length} umiej.`);
  } }
for (const g of [1, 2, 3, 4, 5, 6, 7, 8]) { if (!MP.CURR[g]) continue; MP.setGrade(g);
  MP.DZIALY.forEach(dz => { dz.topics.forEach(t => check(g, t.name, [t.id])); check(g, 'DZIAŁ ' + dz.name, dz.topics.map(t => t.id)); });
  const all = MP.DZIALY.flatMap(dz => dz.topics.map(t => t.id)); check(g, 'CAŁY ROK', all); check(g, 'PÓŁ ROKU', MP.DZIALY.slice(0, Math.ceil(MP.DZIALY.length / 2)).flatMap(dz => dz.topics.map(t => t.id)));
}
// plan po teście: umiejętności spoza testu nie są oznaczone jako „poszło dobrze”
MP.setGrade(6); { const S = { skills: {} }; const all = MP.DZIALY.flatMap(dz => dz.topics.map(t => t.id)); E.prepCreate(S, all, Date.now()); const specs = E.klasowka(S, S.prep.skills);
  const plan = E.prepMakePlan(S, specs.map(sp => ({ skill: sp.skill, ok: true, code: null }))); const tested = new Set(specs.map(x => x.skill));
  if (plan.some(p => !tested.has(p.skill) && p.reason.startsWith('Poszło dobrze'))) bad.push('plan: nietestowane jako „poszło dobrze”'); }
console.log(bad.length ? 'BŁĘDY:\n' + [...new Set(bad)].slice(0, 30).join('\n') : 'OK', '– testów:', n);
process.exit(bad.length ? 1 : 0);
