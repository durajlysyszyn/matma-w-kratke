/* Minigry – nagroda po opanowaniu tematu i gry odblokowane na mapie działów.
   Silniki: „Łapanie” (dotknij spadających poprawnych), „Memory” (pary), „Stop na osi” (zatrzymaj wskaźnik), „Kombo” (wybierz kafelki dające wynik; też monety).
   Zasady: zawsze można pominąć, gra trwa 40 s i kończy się sama, brak kar za pomyłki, nic nie jest wysyłane poza zapis postępów. */
(function () {
  const MP = window.MP = window.MP || {};
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fr = (a, b) => '<span class="gfr"><i>' + a + '</i><i>' + b + '</i></span>';
  const isPrime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };

  // Każda gra: id, nazwa, polecenie, item() -> { html, ok, why } (why – krótkie wyjaśnienie po złym dotknięciu)
  const DEFS = {
    1: () => ({ id: 'g1_10', name: 'Łap dziesiątkę', goal: 'Łap działania, które dają <b>10</b>.', short: 'wynik 10',
      item() { const ok = Math.random() < 0.5; let a, b; if (ok) { a = rnd(1, 9); b = 10 - a; } else { do { a = rnd(1, 9); b = rnd(1, 9); } while (a + b === 10 || Math.abs(a + b - 10) > 3); }
        return { html: a + ' + ' + b, ok, why: a + ' + ' + b + ' = ' + (a + b) }; } }),
    2: () => { const even = Math.random() < 0.5; return { id: 'g2_par', name: even ? 'Łapanie parzystych' : 'Łapanie nieparzystych', goal: 'Łap liczby <b>' + (even ? 'parzyste' : 'nieparzyste') + '</b>.', short: even ? 'parzyste' : 'nieparzyste',
      item() { const n = rnd(1, 99); return { html: String(n), ok: (n % 2 === 0) === even, why: n + ' jest ' + (n % 2 === 0 ? 'parzysta' : 'nieparzysta') }; } }; },
    3: () => { const N = rnd(3, 9); return { id: 'g3_mul', name: 'Łapanie wyników ×' + N, goal: 'Łap liczby, które są wynikiem mnożenia <b>przez ' + N + '</b> (np. ' + N * 2 + ', ' + N * 3 + ').', short: 'wyniki ×' + N,
      item() { if (Math.random() < 0.5) { const k = rnd(1, 10); return { html: String(N * k), ok: true }; } let n; do { n = rnd(N, N * 10); } while (n % N === 0); return { html: String(n), ok: false, why: n + ' nie jest w tabliczce ×' + N }; } }; },
    4: () => { const d = pick([3, 5, 9]); return { id: 'g4_div', name: 'Sito podzielności', goal: 'Łap liczby <b>podzielne przez ' + d + '</b>.', short: 'podzielne przez ' + d,
      item() { const ok = Math.random() < 0.5; let n; do { n = rnd(10, 300); } while ((n % d === 0) !== ok); return { html: String(n), ok, why: d === 5 ? 'ostatnia cyfra to nie 0 ani 5' : 'suma cyfr ' + String(n).split('').reduce((s, c) => s + +c, 0) + ' nie dzieli się przez ' + d }; } }; },
    5: () => ({ id: 'g5_prime', name: 'Pierwsze na celowniku', goal: 'Łap <b>liczby pierwsze</b> (dzielą się tylko przez 1 i przez siebie).', short: 'liczby pierwsze',
      item() { const ok = Math.random() < 0.5; let n; do { n = rnd(2, 70); } while (isPrime(n) !== ok || (!ok && n % 2 === 0 && Math.random() < 0.6)); let why = ''; if (!ok) { for (let d = 2; d < n; d++) if (n % d === 0) { why = n + ' = ' + d + ' · ' + n / d; break; } } return { html: String(n), ok, why }; } }),
    6: () => { const T = pick([[1, 2], [1, 3], [1, 4], [3, 4]]); const tv = T[0] / T[1]; return { id: 'g6_frac', name: 'Łapanie ułamków', goal: 'Łap ułamki <b>równe ' + fr(T[0], T[1]) + '</b>' + (T[1] === 2 || T[1] === 4 ? ' (także w postaci dziesiętnej)' : '') + '.', short: 'równe ' + T[0] + '/' + T[1],
      item() { if (Math.random() < 0.5) { if ((T[1] === 2 || T[1] === 4) && Math.random() < 0.25) return { html: String(tv).replace('.', ','), ok: true }; const k = rnd(2, 8); return { html: fr(T[0] * k, T[1] * k), ok: true }; }
        let a, b; do { b = rnd(2, 16); a = rnd(1, b - 1); } while (Math.abs(a / b - tv) < 1e-9); return { html: fr(a, b), ok: false, why: a + '/' + b + (a / b > tv ? ' to więcej' : ' to mniej') + ' niż ' + T[0] + '/' + T[1] }; } }; },
    7: () => { const v = pick(['x', 'a', 'y']); const o = v === 'x' ? 'y' : 'x'; return { id: 'g7_like', name: 'Zbieracz wyrazów podobnych', goal: 'Łap wyrazy <b>podobne do 3' + v + '</b>.', short: 'podobne do 3' + v,
      item() { const k = pick([-5, -4, -3, -2, -1, 2, 4, 5, 6, 7, 8, 9]); const c = k === -1 ? '−' : String(k).replace('-', '−');
        if (Math.random() < 0.5) return { html: c + v, ok: true };
        const w = pick([[c + v + '²', 'inna potęga'], [c + o, 'inna litera'], [String(Math.abs(k) + 1), 'brak litery'], [c + v + o, 'dwie litery']]); return { html: w[0], ok: false, why: w[1] }; } }; },
    8: () => ({ id: 'g8_irr', name: 'Łapanie niewymiernych', goal: 'Łap liczby <b>niewymierne</b> (nie da się ich zapisać jako ułamek).', short: 'niewymierne',
      item() { if (Math.random() < 0.5) return { html: pick(['√2', '√3', '√5', '√6', '√7', '√8', '√10', '√11', 'π', '2√3', '3√2', '1 + √2']), ok: true };
        const w = pick([['√4', '√4 = 2'], ['√9', '√9 = 3'], ['√16', '√16 = 4'], ['√25', '√25 = 5'], ['0,5', '0,5 = 1/2'], ['0,(3)', '0,(3) = 1/3'], ['−7', 'liczba całkowita'], ['√49', '√49 = 7'], ['3,14', '3,14 = 314/100'], ['√100', '√100 = 10']]); return { html: w[0], ok: false, why: w[1] }; } }),
  };
  // ---------- treści gier dla działów (kl. 2, 3, 5, 6 – klasy dzieci, które teraz testują; reszta – gra klasy) ----------
  const sh = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const uniqPairs = (gen, n) => { const out = [], seen = new Set(); let g = 0; while (out.length < n && g++ < 400) { const p = gen(); const k = p[0] + '|' + p[1]; if (seen.has(p[0]) || seen.has(p[1]) || seen.has(k)) continue; seen.add(p[0]); seen.add(p[1]); out.push(p); } return out; };
  const dec = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const HM = (h, m) => h + ':' + String(m).padStart(2, '0');
  const W_H = ['pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma', 'dziewiąta', 'dziesiąta', 'jedenasta', 'dwunasta'];
  const W_G = ['pierwszej', 'drugiej', 'trzeciej', 'czwartej', 'piątej', 'szóstej', 'siódmej', 'ósmej', 'dziewiątej', 'dziesiątej', 'jedenastej', 'dwunastej'];
  const timeWords = (h, m) => m === 0 ? W_H[h - 1] : m === 30 ? 'wpół do ' + W_G[h % 12] : m === 15 ? 'kwadrans po ' + W_G[h - 1] : 'za kwadrans ' + W_H[h % 12];
  const catchDef = (id, name, goal, short, item) => ({ id, engine: 'catch', name, goal, short, item });
  const memDef = (id, name, goal, pairs) => ({ id, engine: 'memory', name, goal, short: 'znajdź pary', pairs, dur: 60 });
  const axisDef = (id, name, goal, axis) => ({ id, engine: 'axis', name, goal, short: 'zatrzymaj na celu', axis, dur: 45 });
  const comboDef = (id, name, goal, combo) => ({ id, engine: 'combo', name, goal, short: combo.mul ? 'iloczyn' : 'suma', combo, dur: 45 });
  const DZ = {
    // ===== KLASA 2 =====
    k2_liczby: [() => DEFS[2](), () => axisDef('k2_os', 'Stop na osi', 'Zatrzymaj wskaźnik jak najbliżej podanej liczby.', { lo: 0, hi: 100, ticks: 10, target: () => { const v = rnd(5, 95); return { v, label: String(v) }; } })],
    k2_dod: [() => comboDef('k2_kombo', 'Kombo', 'Dotykaj kafelków, które razem dają <b>wynik z góry</b>. Możesz wybrać dwa albo trzy.', { tiles: () => rnd(1, 19), target: () => rnd(12, 40) })],
    k2_mn: [() => memDef('k2_mem_mn', 'Memory mnożenia', 'Odkrywaj po dwie karty. Para to działanie i jego wynik.', () => uniqPairs(() => { const a = rnd(2, 5), b = rnd(2, 6); return [a + ' · ' + b, String(a * b)]; }, 6))],
    k2_tekst: [() => memDef('k2_mem_dod', 'Memory działań', 'Odkrywaj po dwie karty. Para to działanie i jego wynik.', () => uniqPairs(() => { const a = rnd(11, 60), b = rnd(3, 30), sub = Math.random() < 0.5 && a > b; return [a + (sub ? ' − ' : ' + ') + b, String(sub ? a - b : a + b)]; }, 6))],
    k2_pien: [() => comboDef('k2_sklepik', 'Sklepik', 'Zapłać <b>dokładnie</b> tyle, ile kosztuje zabawka – dotykaj monet.', { coins: true, tiles: () => [1, 2, 5, 10, 20, 50][rnd(0, 5)] * 1, unit: 'zł', target: () => rnd(8, 60) })],
    k2_czas: [() => memDef('k2_mem_zegar', 'Memory zegarowe', 'Para to godzina zapisana cyframi i słowami.', () => uniqPairs(() => { const h = rnd(1, 12), m = [0, 15, 30, 45][rnd(0, 3)]; return [HM(h, m), timeWords(h, m)]; }, 6))],
    k2_miary: [() => catchDef('k2_metr', 'Dłuższe niż metr', 'Łap długości <b>większe niż 1 m</b> (1 m = 100 cm).', 'więcej niż 1 m', () => { const ok = Math.random() < 0.5; const cm = ok ? rnd(101, 300) : rnd(20, 99); const html = Math.random() < 0.4 && cm % 100 === 0 ? cm / 100 + ' m' : (cm > 100 && Math.random() < 0.5 ? Math.floor(cm / 100) + ' m ' + (cm % 100) + ' cm' : cm + ' cm'); return { html, ok, why: cm + ' cm to ' + (ok ? 'więcej' : 'mniej') + ' niż 100 cm' }; })],
    k2_geo: [() => catchDef('k2_figury', 'Łap czworokąty', 'Łap figury, które mają <b>4 boki</b>.', 'figury z 4 bokami', () => { const F = [['■', 'kwadrat', 1], ['▬', 'prostokąt', 1], ['◆', 'romb', 1], ['▲', 'trójkąt', 0], ['●', 'koło', 0], ['⬟', 'pięciokąt', 0], ['⬢', 'sześciokąt', 0]]; const f = F[rnd(0, F.length - 1)]; return { html: '<span class="gfig">' + f[0] + '</span>', ok: !!f[2], why: f[1] + (f[2] ? '' : ' nie ma 4 boków') }; })],
    // ===== KLASA 3 =====
    k3_liczby: [() => axisDef('k3_os', 'Stop na osi do 1000', 'Zatrzymaj wskaźnik jak najbliżej podanej liczby.', { lo: 0, hi: 1000, ticks: 10, target: () => { const v = rnd(2, 98) * 10; return { v, label: String(v) }; } })],
    k3_dzial: [() => memDef('k3_mem_tabl', 'Memory tabliczki', 'Para to mnożenie i jego wynik.', () => uniqPairs(() => { const a = rnd(3, 9), b = rnd(3, 9); return [a + ' · ' + b, String(a * b)]; }, 6)), () => comboDef('k3_kombo', 'Kombo do 100', 'Dotykaj kafelków, które razem dają <b>wynik z góry</b>.', { tiles: () => rnd(5, 45), target: () => rnd(40, 100) })],
    k3_zad: [() => DEFS[3]()],
    k3_obl: [() => comboDef('k3_sklepik', 'Sklepik', 'Zapłać <b>dokładnie</b> tyle, ile kosztuje rzecz – dotykaj monet i banknotów.', { coins: true, tiles: () => [1, 2, 5, 10, 20, 50][rnd(0, 5)], unit: 'zł', target: () => rnd(15, 95) }), () => memDef('k3_mem_zegar', 'Memory zegarowe', 'Para to godzina zapisana cyframi i słowami.', () => uniqPairs(() => { const h = rnd(1, 12), m = [0, 15, 30, 45][rnd(0, 3)]; return [HM(h, m), timeWords(h, m)]; }, 6))],
    k3_geo: [() => memDef('k3_mem_obw', 'Memory obwodów', 'Para to prostokąt i jego obwód.', () => uniqPairs(() => { const a = rnd(2, 9), b = rnd(2, 9); return [a + ' cm × ' + b + ' cm', 2 * (a + b) + ' cm']; }, 6))],
    // ===== KLASA 5 =====
    nat5: [() => comboDef('k5_kombo', 'Kombo iloczynów', 'Dotknij <b>dwóch kafelków</b>, których iloczyn daje wynik z góry.', { mul: true, tiles: () => rnd(2, 12), target: null })],
    podz5: [() => DEFS[5](), () => DEFS[4]()],
    uz5: [() => memDef('k5_mem_ulamki', 'Memory ułamków', 'Para to dwa <b>równe</b> ułamki.', () => uniqPairs(() => { let b, a; do { b = rnd(2, 6); a = rnd(1, b - 1); } while (gcd(a, b) !== 1); const k = rnd(2, 4); return [fr(a, b), fr(a * k, b * k)]; }, 6)), () => axisDef('k5_os_ul', 'Stop na ułamku', 'Zatrzymaj wskaźnik na podanym ułamku.', { lo: 0, hi: 1, ticks: 4, target: () => { let b, a; do { b = [2, 3, 4, 5, 8, 10][rnd(0, 5)]; a = rnd(1, b - 1); } while (gcd(a, b) !== 1); return { v: a / b, label: fr(a, b) }; } })],
    fig5: [() => catchDef('k5_katy', 'Łap kąty ostre', 'Łap kąty <b>ostre</b> – mniejsze niż 90°.', 'kąty ostre', () => { const ok = Math.random() < 0.5; const v = ok ? rnd(5, 89) : [90, rnd(91, 179), 180][rnd(0, 2)]; return { html: v + '°', ok, why: v + '° to kąt ' + (v === 90 ? 'prosty' : v === 180 ? 'półpełny' : 'rozwarty') }; })],
    ud5: [() => axisDef('k5_os_dz', 'Stop na 0,75', 'Zatrzymaj wskaźnik na podanym ułamku dziesiętnym.', { lo: 0, hi: 2, ticks: 10, target: () => { const v = rnd(1, 19) / 10 + (Math.random() < 0.3 ? 0.05 : 0); return { v, label: dec(v) }; } }), () => memDef('k5_mem_dz', 'Memory dziesiętne', 'Para to ułamek zwykły i ten sam ułamek dziesiętny.', () => uniqPairs(() => { const P = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [1, 20], [1, 25]]; const p = P[rnd(0, P.length - 1)]; return [fr(p[0], p[1]), dec(p[0] / p[1])]; }, 6))],
    pole5: [() => memDef('k5_mem_pole', 'Memory pól', 'Para to prostokąt i jego pole.', () => uniqPairs(() => { const a = rnd(2, 12), b = rnd(2, 9); return [a + ' × ' + b, a * b + ' cm²']; }, 6))],
    calk5: [() => axisDef('k5_os_calk', 'Teleport na osi', 'Zatrzymaj wskaźnik na podanej liczbie całkowitej.', { lo: -10, hi: 10, ticks: 20, target: () => { const v = rnd(-9, 9); return { v, label: String(v).replace('-', '−') }; } })],
    obj5: [() => memDef('k5_mem_obj', 'Memory objętości', 'Para to sześcian i jego objętość.', () => uniqPairs(() => { const a = rnd(1, 10); return ['sześcian o krawędzi ' + a + ' cm', a * a * a + ' cm³']; }, 6))],
    // ===== KLASA 6 =====
    nat: [() => comboDef('k6_kombo', 'Kombo', 'Dotykaj kafelków, które razem dają <b>wynik z góry</b>.', { tiles: () => rnd(12, 99), target: () => rnd(80, 250) })],
    podz: [() => DEFS[4](), () => DEFS[5]()],
    uz: [() => memDef('k6_mem_ulamki', 'Memory ułamków', 'Para to dwa <b>równe</b> ułamki.', () => uniqPairs(() => { let b, a; do { b = rnd(2, 9); a = rnd(1, b - 1); } while (gcd(a, b) !== 1); const k = rnd(2, 5); return [fr(a, b), fr(a * k, b * k)]; }, 6))],
    duz: [() => memDef('k6_mem_dz_ul', 'Memory działań na ułamkach', 'Para to działanie i jego wynik.', () => uniqPairs(() => { const d = [2, 3, 4, 5, 6][rnd(0, 4)], a = rnd(1, d - 1), b = rnd(1, d - 1), mul = Math.random() < 0.4; if (mul) { const n = a * b, dd = d * d, g = gcd(n, dd); return [fr(a, d) + ' · ' + fr(b, d), fr(n / g, dd / g)]; } const n = a + b, g = gcd(n, d); return [fr(a, d) + ' + ' + fr(b, d), n / g >= d / g && n % d === 0 ? String(n / d) : fr(n / g, d / g)]; }, 6)), () => DEFS[6]()],
    ud: [() => axisDef('k6_os_dz', 'Stop na osi', 'Zatrzymaj wskaźnik na podanym ułamku dziesiętnym.', { lo: 0, hi: 1, ticks: 10, target: () => { const v = rnd(1, 99) / 100; return { v, label: dec(v) }; } })],
    dud: [() => memDef('k6_mem_dz', 'Memory dziesiętne', 'Para to działanie i jego wynik.', () => uniqPairs(() => { const a = rnd(1, 9) / 10 + rnd(0, 5), b = rnd(1, 9) / 10; const t = rnd(0, 2); return t === 0 ? [dec(a) + ' + ' + dec(b), dec(a + b)] : t === 1 ? [dec(a) + ' · 10', dec(a * 10)] : [dec(b) + ' · 2', dec(b * 2)]; }, 6))],
    calk: [() => axisDef('k6_os_calk', 'Teleport na osi', 'Zatrzymaj wskaźnik na podanej liczbie.', { lo: -20, hi: 20, ticks: 8, target: () => { const v = rnd(-19, 19); return { v, label: String(v).replace('-', '−') }; } }), () => catchDef('k6_ujemne', 'Łap ujemne wyniki', 'Łap działania, których wynik jest <b>ujemny</b>.', 'wynik ujemny', () => { const a = rnd(-9, 9), b = rnd(1, 12), sub = Math.random() < 0.6; const v = sub ? a - b : a + b; const A = a < 0 ? '(−' + -a + ')' : String(a); return { html: A + (sub ? ' − ' : ' + ') + b, ok: v < 0, why: 'wynik to ' + String(v).replace('-', '−') }; })],
    alg: [() => memDef('k6_mem_alg', 'Memory wyrażeń', 'Para to wyrażenie dla podanego x i jego wartość.', () => { const x = rnd(2, 5); return uniqPairs(() => { const a = rnd(2, 6), b = rnd(1, 9), t = rnd(0, 2); return t === 0 ? [a + 'x + ' + b, String(a * x + b)] : t === 1 ? [a + 'x − ' + b, String(a * x - b)] : ['x · ' + a + ' · 2', String(2 * a * x)]; }, 6).map(p => [p[0] + ' <small>(x = ' + x + ')</small>', p[1]]); })],
    proc: [() => memDef('k6_mem_proc', 'Memory procentów', 'Para to procent i ten sam ułamek.', () => uniqPairs(() => { const P = [[50, '1/2'], [25, '1/4'], [75, '3/4'], [20, '1/5'], [10, '1/10'], [40, '2/5'], [60, '3/5'], [5, '1/20'], [30, '3/10'], [80, '4/5'], [1, '1/100'], [100, '1']]; const p = P[rnd(0, P.length - 1)]; return [p[0] + '%', p[1].includes('/') ? fr(...p[1].split('/')) : p[1]]; }, 6))],
    kat: [() => catchDef('k6_katy', 'Łap kąty rozwarte', 'Łap kąty <b>rozwarte</b> – większe niż 90°, ale mniejsze niż 180°.', 'kąty rozwarte', () => { const ok = Math.random() < 0.5; const v = ok ? rnd(91, 179) : [rnd(5, 89), 90, 180][rnd(0, 2)]; return { html: v + '°', ok, why: v + '° to kąt ' + (v === 90 ? 'prosty' : v === 180 ? 'półpełny' : 'ostry') }; })],
    wiel: [() => catchDef('k6_trojk', 'Łap trójkąty', 'Łap trójki boków, z których <b>da się</b> zbudować trójkąt.', 'da się zbudować trójkąt', () => { let a = rnd(2, 9), b = rnd(2, 9), c = rnd(2, 15); const ok = a + b > c && a + c > b && b + c > a; return { html: a + ', ' + b + ', ' + c, ok, why: ok ? '' : 'najdłuższy bok jest za długi' }; })],
    pole: [() => memDef('k6_mem_pole', 'Memory pól', 'Para to figura i jej pole.', () => uniqPairs(() => { const t = rnd(0, 2), a = rnd(2, 12), h = rnd(2, 10); return t === 0 ? ['prostokąt ' + a + ' × ' + h, a * h + ' cm²'] : t === 1 ? ['trójkąt: a = ' + 2 * a + ', h = ' + h, a * h + ' cm²'] : ['równoległobok: a = ' + a + ', h = ' + h, a * h + ' cm²']; }, 6))],
    bryl: [() => memDef('k6_mem_bryly', 'Memory brył', 'Para to bryła i liczba jej wierzchołków.', () => sh([['sześcian', '8 wierzchołków'], ['ostrosłup trójkątny', '4 wierzchołki'], ['graniastosłup trójkątny', '6 wierzchołków'], ['ostrosłup czworokątny', '5 wierzchołków'], ['graniastosłup sześciokątny', '12 wierzchołków'], ['ostrosłup sześciokątny', '7 wierzchołków']]))],
    miary: [() => memDef('k6_mem_jedn', 'Memory jednostek', 'Para to dwie takie same wielkości.', () => uniqPairs(() => { const P = [() => { const k = rnd(2, 9); return [k + ' km', k * 1000 + ' m']; }, () => { const k = rnd(2, 9); return [k + ' m', k * 100 + ' cm']; }, () => { const k = rnd(2, 9); return [k + ' kg', k * 1000 + ' g']; }, () => { const k = rnd(2, 5); return [k + ' h', k * 60 + ' min']; }, () => { const k = rnd(2, 9); return [k + ' l', k * 1000 + ' ml']; }]; return P[rnd(0, P.length - 1)](); }, 6))],
    pred: [() => memDef('k6_mem_pred', 'Memory podróży', 'Para to jazda i przejechana droga.', () => uniqPairs(() => { const v = [40, 50, 60, 80, 90, 100][rnd(0, 5)], t = rnd(2, 4); return [v + ' km/h przez ' + t + ' h', v * t + ' km']; }, 6))],
    stat: [() => memDef('k6_mem_sr', 'Memory średnich', 'Para to liczby i ich średnia.', () => uniqPairs(() => { const m = rnd(3, 12), d = rnd(1, 3); return [(m - d) + ', ' + m + ', ' + (m + d), 'średnia ' + m]; }, 6))],
    tekst: [() => comboDef('k6_kombo2', 'Kombo', 'Dotykaj kafelków, które razem dają <b>wynik z góry</b>.', { tiles: () => rnd(5, 60), target: () => rnd(40, 150) })],
  };
  // ---------- silniki ----------
  // wspólna „rama” gry: wstęp, pasek czasu, wynik, pomijanie; eng = { start(area, api), stop() }
  function shell(el, def, opt, eng) {
    opt = opt || {}; const dur = def.dur || MP.games.DURATION; const best = opt.best || 0;
    let started = false, score = 0, t = 0, last = 0, raf = 0, running = false, ended = false;
    const how = def.engine === 'memory' ? 'Odkryj wszystkie pary albo graj, aż skończy się czas (' + dur + ' s).' : def.engine === 'axis' ? 'Wskaźnik jeździ po osi – naciśnij STOP, gdy jest przy celu. Im bliżej, tym więcej punktów. Gra trwa ' + dur + ' s.' : def.engine === 'combo' ? 'Za każdy trafiony wynik dostajesz punkt. Pomyłki nic nie odbierają. Gra trwa ' + dur + ' s.' : 'Dotykaj tylko tego, co pasuje. Pomyłki nie odbierają punktów. Gra trwa ' + dur + ' sekund.';
    el.innerHTML = '<div class="game g-' + (def.engine || 'catch') + '" role="region" aria-label="Minigra: ' + def.name + '"><div class="ghead"><b>' + def.name + '</b><button class="btn sm ghost" data-g="skip">Pomiń grę</button></div>' +
      '<div class="gintro"><p class="ggoal">' + def.goal + '</p><p class="small muted">' + how + '</p><div class="bar2"><button class="btn pri" data-g="go">Start!</button><button class="btn ghost" data-g="skip">Nie teraz</button></div></div>' +
      '<div class="gplay" hidden><div class="gbar"><span class="gsc" aria-live="polite">0</span><span class="gtgt">' + def.short + '</span><span class="gtime"><i></i></span></div><div class="garea"></div><p class="gwhy" aria-live="polite"></p></div>' +
      '<div class="gend" hidden></div></div>';
    const root = el.querySelector('.game'), area = el.querySelector('.garea'), sc = el.querySelector('.gsc'), tm = el.querySelector('.gtime i'), why = el.querySelector('.gwhy');
    const api = { add(n) { score += n; sc.textContent = score; }, why(tx) { why.innerHTML = tx || ''; }, finish() { end(false); }, get running() { return running; } };
    const end = (skipped) => {
      if (ended) return; ended = true; running = false; cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', vis); eng.stop && eng.stop();
      if (skipped) { opt.onEnd && opt.onEnd({ score, skipped: true, gid: def.id }); return; }
      el.querySelector('.gplay').hidden = true; const ge = el.querySelector('.gend'); ge.hidden = false;
      const rec = score > best && best > 0; const lbl = def.engine === 'memory' ? 'Pary' : def.engine === 'catch' || !def.engine ? 'Złapane' : 'Punkty';
      ge.innerHTML = '<p class="gbig">' + (score >= 10 ? '🎉' : score >= 5 ? '👏' : '🙂') + ' ' + lbl + ': <b>' + score + '</b></p>' + (rec ? '<p><b>Nowy rekord!</b> Poprzednio: ' + best + '.</p>' : best ? '<p class="small muted">Twój rekord: ' + Math.max(best, score) + '</p>' : '') + '<div class="bar2"><button class="btn pri" data-g="done">Wracam do nauki →</button></div>';
      ge.querySelector('[data-g=done]').focus();
    };
    const vis = () => { if (document.hidden) { running = false; cancelAnimationFrame(raf); } else if (!ended && started) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); } };
    function loop(ts) {
      if (!running) return; const dt = Math.min(0.1, (ts - last) / 1000); last = ts; t += dt;
      eng.tick && eng.tick(dt);
      tm.style.width = Math.max(0, 100 - t / dur * 100) + '%';
      if (t >= dur) return end(false);
      if (!ended) raf = requestAnimationFrame(loop);
    }
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-g]'); if (!b) return;
      if (b.dataset.g === 'skip') return end(!started);
      if (b.dataset.g === 'done') return opt.onEnd && opt.onEnd({ score, skipped: false, gid: def.id });
      if (b.dataset.g === 'go') { started = true; el.querySelector('.gintro').hidden = true; el.querySelector('.gplay').hidden = false; el.querySelectorAll('.ghead [data-g=skip]').forEach(x => x.textContent = 'Zakończ'); eng.start(area, api); running = true; last = performance.now(); document.addEventListener('visibilitychange', vis); raf = requestAnimationFrame(loop); }
    });
    return { end, state: () => ({ score, t, running, ended }), _tick: (sec) => { t += sec; } };
  }
  // ŁAPANIE
  function engCatch(def, grade) {
    const fall = grade <= 3 ? 6.5 : grade <= 6 ? 5.2 : 4.6, every = grade <= 3 ? 1.15 : 0.95; let spawnT = 0.3, area, api; const items = [];
    const tap = (o) => { if (o.hit || !api.running) return; o.hit = true;
      if (o.it.ok) { api.add(1); o.el.classList.add('gok'); o.el.innerHTML += ' <small>+1</small>'; api.why(''); }
      else { o.el.classList.add('gno'); api.why('Nie ta' + (o.it.why ? ': ' + o.it.why.replace(/<[^>]+>/g, '') : '') + '. Szukamy: ' + def.short.replace(/<[^>]+>/g, '') + '.'); }
      setTimeout(() => o.el.remove(), 380); };
    return {
      start(a, p) { area = a; api = p; },
      tick(dt) { const H = area.clientHeight || 360; spawnT -= dt;
        if (spawnT <= 0) { const it = def.item(); const b = document.createElement('button'); b.type = 'button'; b.className = 'gitem'; b.innerHTML = it.html; const W = area.clientWidth || 320; b.style.left = (8 + Math.random() * Math.max(10, W - 110)) + 'px'; const o = { el: b, it, y: -60, hit: false }; items.push(o); area.appendChild(b); b.addEventListener('pointerdown', (e) => { e.preventDefault(); tap(o); }); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(o); } }); spawnT = every * (0.8 + Math.random() * 0.4); }
        for (let i = items.length - 1; i >= 0; i--) { const o = items[i]; if (o.hit) { items.splice(i, 1); continue; } o.y += (H + 60) / fall * dt; o.el.style.transform = 'translateY(' + o.y + 'px)'; if (o.y > H) { o.el.remove(); items.splice(i, 1); } } },
      stop() { }
    };
  }
  // MEMORY: 6 par, odkrywamy po dwie karty
  function engMemory(def) {
    let api, area, open = [], lock = false, found = 0, cards = [];
    return {
      start(a, p) { area = a; api = p; const pairs = def.pairs().slice(0, 6);
        cards = sh(pairs.flatMap((pr, k) => [{ k, html: pr[0] }, { k, html: pr[1] }]));
        area.innerHTML = '<div class="gmem">' + cards.map((c, i) => '<button type="button" class="mcard" data-i="' + i + '" data-k="' + c.k + '" aria-label="Karta ' + (i + 1) + '"><span class="mb">?</span><span class="mf">' + c.html + '</span></button>').join('') + '</div>';
        area.querySelectorAll('.mcard').forEach(b => b.addEventListener('click', () => {
          if (lock || !api.running || b.classList.contains('up') || b.classList.contains('done')) return;
          b.classList.add('up'); open.push(b);
          if (open.length === 2) { const [x, y] = open; open = [];
            if (x.dataset.k === y.dataset.k) { x.classList.add('done'); y.classList.add('done'); api.add(1); found++; api.why('Para! 👍'); if (found === pairs.length) setTimeout(() => api.finish(), 500); }
            else { lock = true; api.why('To nie para – zapamiętaj, gdzie były.'); setTimeout(() => { x.classList.remove('up'); y.classList.remove('up'); lock = false; }, 800); } }
        })); },
      stop() { }
    };
  }
  // STOP NA OSI: wskaźnik jeździ; STOP – punkty za bliskość (3/2/1/0), 6 rund
  function engAxis(def, grade) {
    let api, area, pos = 0, dir = 1, target = null, round = 0, wait = 0; const A = def.axis; const speed = grade <= 3 ? 0.28 : 0.38; // długości osi na sekundę
    const X = (v) => 6 + (v - A.lo) / (A.hi - A.lo) * 88; // % szerokości
    const next = () => { round++; if (round > 6) return api.finish(); target = A.target(); pos = Math.random() < 0.5 ? 0 : 1; dir = pos ? -1 : 1;
      area.querySelector('.atgt').innerHTML = 'Zatrzymaj na: <b>' + target.label + '</b> <span class="small muted">(' + round + '/6)</span>'; area.querySelector('.aflag').style.display = 'none'; area.querySelector('[data-stop]').disabled = false; };
    return {
      start(a, p) { area = a; api = p;
        const ticks = Array.from({ length: A.ticks + 1 }, (_, i) => A.lo + (A.hi - A.lo) * i / A.ticks);
        const lab = (v) => { const r = Math.round(v * 100) / 100; return String(r).replace('.', ',').replace('-', '−'); };
        area.innerHTML = '<div class="gaxis"><p class="atgt"></p><div class="aline">' + ticks.map((v, i) => '<i class="tk" style="left:' + X(v) + '%"></i>' + ((i === 0 || i === A.ticks || (A.ticks <= 10 && A.ticks % 2 === 0 && i === A.ticks / 2)) ? '<span class="tl" style="left:' + X(v) + '%">' + lab(v) + '</span>' : '')).join('') + '<b class="amark"></b><b class="aflag"></b></div><button type="button" class="btn pri astop" data-stop>STOP</button></div>';
        area.querySelector('[data-stop]').addEventListener('click', () => {
          if (!api.running || !target || wait > 0) return; const v = A.lo + pos * (A.hi - A.lo); const err = Math.abs(v - target.v) / (A.hi - A.lo);
          const pts = err <= 0.02 ? 3 : err <= 0.05 ? 2 : err <= 0.1 ? 1 : 0; api.add(pts);
          const fl = area.querySelector('.aflag'); fl.style.display = 'block'; fl.style.left = X(target.v) + '%';
          api.why(pts === 3 ? 'Idealnie! +3' : pts === 2 ? 'Bardzo blisko! +2' : pts === 1 ? 'Blisko, +1' : 'Za daleko – zielona flaga pokazuje cel.'); area.querySelector('[data-stop]').disabled = true; wait = 1.1;
        });
        next(); },
      tick(dt) { if (wait > 0) { wait -= dt; if (wait <= 0) next(); return; } pos += dir * speed * dt; if (pos >= 1) { pos = 1; dir = -1; } if (pos <= 0) { pos = 0; dir = 1; } const m = area.querySelector('.amark'); if (m) m.style.left = (6 + pos * 88) + '%'; },
      stop() { }
    };
  }
  // KOMBO: 9 kafelków; suma (2–3 kafelki) albo iloczyn (2 kafelki) = cel; plansza zawsze ma rozwiązanie
  function engCombo(def) {
    const C = def.combo; let api, area, tiles = [], sel = [], target = 0;
    const lab = (v) => C.coins ? '<span class="coin c' + v + '">' + v + ' ' + C.unit + '</span>' : String(v);
    const newRound = () => {
      let plant; let g = 0;
      do { if (C.mul) { const a = rnd(2, 12), b = rnd(2, 12); target = a * b; plant = [a, b]; } else { const k = Math.random() < 0.5 ? 2 : 3; plant = Array.from({ length: k }, C.tiles); target = plant.reduce((x, y) => x + y, 0); } } while (++g < 50 && (C.coins ? target > 95 : false));
      const vals = plant.concat(Array.from({ length: 9 - plant.length }, C.tiles)); tiles = sh(vals); sel = [];
      area.querySelector('.ctgt').innerHTML = (C.coins ? 'Cena: <b>' + target + ' ' + C.unit + '</b>' : C.mul ? 'Iloczyn: <b>' + target + '</b>' : 'Wynik: <b>' + target + '</b>');
      area.querySelector('.cgrid').innerHTML = tiles.map((v, i) => '<button type="button" class="ctile" data-i="' + i + '" data-v="' + v + '">' + lab(v) + '</button>').join('');
      area.querySelector('.csum').textContent = '';
    };
    return {
      start(a, p) { area = a; api = p; area.innerHTML = '<div class="gcombo"><p class="ctgt"></p><div class="cgrid"></div><p class="csum small muted"></p></div>';
        area.querySelector('.cgrid').addEventListener('click', (e) => {
          const b = e.target.closest('.ctile'); if (!b || !api.running) return; const i = +b.dataset.i;
          if (sel.includes(i)) { sel = sel.filter(x => x !== i); b.classList.remove('sel'); } else { sel.push(i); b.classList.add('sel'); }
          const vals = sel.map(j => tiles[j]); const v = C.mul ? vals.reduce((x, y) => x * y, 1) : vals.reduce((x, y) => x + y, 0);
          area.querySelector('.csum').textContent = sel.length ? (C.mul ? vals.join(' · ') : vals.join(' + ')) + ' = ' + v + (C.coins ? ' ' + C.unit : '') : '';
          if (sel.length && v === target && (!C.mul || sel.length === 2)) { api.add(1); api.why('Brawo! +1'); setTimeout(newRound, 350); }
          else if ((C.mul && sel.length >= 2) || (!C.mul && (v > target || sel.length >= 4))) { api.why(C.mul ? 'To nie ten iloczyn – spróbuj innej pary.' : v > target ? 'Za dużo – zacznij od nowa.' : 'Spróbuj mniejszej liczby kafelków.'); sel = []; setTimeout(() => area.querySelectorAll('.ctile.sel').forEach(x => x.classList.remove('sel')), 250); }
        });
        newRound(); },
      stop() { }
    };
  }
  MP.games = {
    DURATION: 40,
    // gra dla działu (gdy jest), inaczej gra klasy; i – która z gier działu (losowo)
    pick(grade, dzId) { const L = dzId && DZ[dzId]; if (L && L.length) return L[Math.floor(Math.random() * L.length)](); const f = DEFS[grade] || DEFS[6]; return f(); },
    forDz(dzId) { return (DZ[dzId] || []).length; },
    _dz: DZ,
    mount(el, def, opt) {
      opt = opt || {}; const g = opt.grade || 6; const e = def.engine || 'catch';
      const eng = e === 'memory' ? engMemory(def) : e === 'axis' ? engAxis(def, g) : e === 'combo' ? engCombo(def) : engCatch(def, g);
      return shell(el, def, opt, eng);
    }
  };
})();
