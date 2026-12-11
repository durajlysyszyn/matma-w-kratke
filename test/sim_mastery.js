// Ile zadań trzeba zrobić, żeby umiejętność była „opanowana” (poziom 4)? Symulacja ucznia bezbłędnego i dobrego (85%).
const path = require('path');
['core.js', 'errors.js', 'gens_a.js', 'gens_b.js', 'gens_c.js', 'gens_k2.js', 'gens_k13.js', 'gens_k4p.js', 'gens_k78.js', 'gens_ix.js', 'themes.js', 'curriculum.js', 'curriculum_more.js', 'engine.js'].forEach(f => require(path.join(__dirname, '..', 'app', f)));
const E = MP.engine, I = MP.items, U = MP.util;
const src = require('fs').readFileSync(path.join(__dirname, 'test_model.js'), 'utf8');
const correct = eval('(' + src.slice(src.indexOf('const correct =') + 'const correct ='.length, src.indexOf('function misAnswer')).trim().replace(/;\s*$/, '') + ')');
const correct2 = (it) => { const a = it.answer; if (a.kind === 'num' && a.form === 'decimal') { return String(+(a.value.n / a.value.d).toFixed(6)).replace('.', ','); }
  if (a.kind === 'num' && a.form === 'mixed' && a.value.d > 1 && Math.abs(a.value.n) > a.value.d) { const w = Math.trunc(a.value.n / a.value.d), r = Math.abs(a.value.n % a.value.d); return w + ' ' + r + '/' + a.value.d; } return correct(it); };
function run(g, acc, nSk) {
  MP.setGrade(g); const ids = MP.SKILL_ORDER.filter(MP.isReady).filter(id => MP.SK[id].grade == null || true).slice(0, 400);
  const pick = ids.filter((_, i) => i % Math.max(1, Math.floor(ids.length / nSk)) === 0).slice(0, nSk);
  const res = [];
  for (const id of pick) { const S = E.newState(Date.now()); let now = Date.UTC(2026, 11, 1, 15), tasks = 0, series = 0;
    while (series < 12) { E.startSession(S, { mode: 'learn', skill: id }, now); series++;
      for (let k = 0; k < 60; k++) { const st = E.nextStep(S, now); if (!st) break; if (st.kind === 'card') continue; let it; try { it = E.buildItem(st); } catch (e) { break; }
        const good = Math.random() < acc; let resp = good ? correct2(it) : '999999'; const r = I.check(it, resp);
        const rec = E.record(S, { skill: st.skill, d: st.d, type: it.type, hints: 0, attempt: 1, sec: 25, mode: 'learn', aspect: it.aspect }, r, now); E.afterAnswer(S, st, rec, now); if (st.skill === id) tasks++; now += 40000; }
      E.endSession(S, now); now += 3600000; if (S.skills[id].lvl >= 4) break; }
    res.push({ id, tasks, series, lvl: S.skills[id].lvl }); }
  const t = res.map(r => r.tasks).sort((a, b) => a - b), s = res.map(r => r.series).sort((a, b) => a - b);
  console.log(`kl${g} uczeń ${Math.round(acc * 100)}%: zadań do „opanowane” – min ${t[0]}, mediana ${t[t.length >> 1]}, max ${t[t.length - 1]}; serii: mediana ${s[s.length >> 1]} (max ${s[s.length - 1]}); nieopanowane po 12 seriach: ${res.filter(r => r.lvl < 4).length}/${res.length}`);
}
for (const g of [3, 6]) for (const acc of [1, 0.85]) run(g, acc, 25);
// diagnoza: czego brakuje umiejętnościom, których nie da się opanować
if (process.argv.includes("-d")) for (const g of (process.argv.includes("-all") ? [1,2,4,5,7,8] : [3, 6])) { MP.setGrade(g); const ids = MP.SKILL_ORDER.filter(MP.isReady);
  for (const id of ids) { const S = E.newState(Date.now()); let now = Date.UTC(2026, 11, 1, 15), series = 0, tasks = 0;
    while (series < 12) { E.startSession(S, { mode: 'learn', skill: id }, now); series++;
      for (let k = 0; k < 60; k++) { const st = E.nextStep(S, now); if (!st) break; if (st.kind === 'card') continue; let it; try { it = E.buildItem(st); } catch (e) { break; }
        const r = I.check(it, correct2(it)); const rec = E.record(S, { skill: st.skill, d: st.d, type: it.type, hints: 0, attempt: 1, sec: 25, mode: 'learn', aspect: it.aspect }, r, now); E.afterAnswer(S, st, rec, now); if (st.skill === id) tasks++; now += 40000; }
      E.endSession(S, now); now += 3600000; if (S.skills[id].lvl >= 4) break; }
    const s = S.skills[id]; if (s.lvl < 4 || tasks > 25) { const h = s.hist; console.log(`kl${g} ${id}: lvl ${s.lvl}, zadań ${tasks}, ok ${h.filter(x => x.ok).length}/${h.length}, d:${[1,2,3].map(d => h.filter(x => x.d === d).length)}, typy:${[...new Set(h.map(x => x.ty))]} dostępne:${JSON.stringify(MP.SK[id].types)}`); } } }
