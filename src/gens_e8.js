/* gens_e8.js — zadania w stylu egzaminu ósmoklasisty (CKE 2019–2026), przypięte do umiejętności z działów kl. 4–8.
   Formy jak na egzaminie: wybór A–D (czasem A–E), „Prawda/Fałsz” dla dwóch zdań, „dokończ zdanie” (A/B i C/D),
   „TAK/NIE z uzasadnieniem 1/2/3” oraz krótkie zadania otwarte z obliczeniami.
   Każdy generator ma minimalną klasę (zakres materiału) – zadanie pojawia się tylko tam, gdzie dziecko zna już potrzebne pojęcia. */
var MP = (typeof window !== 'undefined' ? window : globalThis).MP;
(function (MP) {
  const U = MP.util, { F, pl } = U;
  const N = (n) => F(n, 1);
  const sup = (n) => '<sup>' + String(n).replace('-', '−') + '</sup>';
  const fr = (a, b) => '[[' + a + '/' + b + ']]';
  const mn = (n) => (n < 0 ? '−' + -n : String(n));
  const dz = (x) => String(Math.round(x * 1000) / 1000).replace('.', ','); // liczba dziesiętna po polsku
  const sp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const TAG = '<span class="e8tag">🎓 Jak na egzaminie ósmoklasisty</span>';
  const LET = ['A', 'B', 'C', 'D', 'E'];

  // ---------- formy zadań ----------
  function choice(r, prompt, correct, wrongs, o) {
    const seen = new Set([U.plain(String(correct))]); const opts = [{ label: String(correct), ok: true }];
    for (const w of wrongs) { const l = String(w); if (seen.has(U.plain(l))) continue; seen.add(U.plain(l)); opts.push({ label: l, code: (o && o.code) || 'concept' }); if (opts.length >= ((o && o.n) || 4)) break; }
    if (opts.length < 3) return null;
    const sh = (o && o.keep) ? opts : r.shuffle(opts);
    return Object.assign({ type: 'choice', e8: true, prompt: TAG + prompt + '<br><span class="small muted">Wybierz właściwą odpowiedź spośród podanych.</span>', options: sh.map((x, i) => Object.assign({}, x, { label: LET[i] + '. ' + x.label })), answer: { kind: 'choice', correct: sh.findIndex(x => x.ok) } }, o || {});
  }
  function pf(prompt, stmts, o) {
    return Object.assign({ type: 'pf', e8: true, prompt: TAG + prompt + '<br><span class="small muted">Oceń prawdziwość podanych zdań. Wybierz P, jeśli zdanie jest prawdziwe, albo F – jeśli jest fałszywe.</span>',
      rows: stmts.map(s => ({ q: s[0], opts: ['P', 'F'] })), answer: { kind: 'rows', correct: stmts.map(s => s[1] ? 0 : 1) } }, o || {});
  }
  // dokończ zdanie: rows = [[początek, [A, B], poprawny 0/1], [ciąg dalszy, [C, D], 0/1]]
  function ab(prompt, rows, o) {
    return Object.assign({ type: 'ab', e8: true, prompt: TAG + prompt + '<br><span class="small muted">Dokończ zdanie. Wybierz odpowiedź A albo B oraz odpowiedź C albo D.</span>',
      rows: rows.map((x, i) => ({ q: x[0], opts: x[1].map((t, j) => LET[i * 2 + j] + '. ' + t) })), answer: { kind: 'rows', correct: rows.map(x => x[2]) } }, o || {});
  }
  // TAK/NIE z uzasadnieniem: reasons – 3 zdania, ok – indeks poprawnego uzasadnienia
  function tn(prompt, yes, reasons, ok, o) {
    return Object.assign({ type: 'tn', e8: true, prompt: TAG + prompt + '<br><span class="small muted">Wybierz odpowiedź T albo N i jej uzasadnienie spośród 1., 2. albo 3.</span>',
      rows: [{ q: 'Odpowiedź', opts: ['T. Tak', 'N. Nie'] }, { q: 'ponieważ', opts: reasons.map((t, i) => (i + 1) + '. ' + t) }], answer: { kind: 'rows', correct: [yes ? 0 : 1, ok] } }, o || {});
  }
  function open(prompt, value, o) {
    return MP.items.asInput(Object.assign({ e8: true, prompt: TAG + prompt + '<br><span class="small muted">Zapisz obliczenia na kartce, a tutaj wpisz wynik.</span>', value: typeof value === 'number' ? N(value) : value, form: 'any', wrong: [] }, o || {}));
  }
  const H = (a, b, c) => [a, b, c];
  // wiersz „dokończ zdanie”: poprawna i błędna odpowiedź w losowej kolejności
  const row = (r, q, good, bad) => r.chance(0.5) ? [q, [good, bad], 0] : [q, [bad, good], 1];

  // ---------- generatory: [klasa od, funkcja] ----------
  const G = {};
  const add = (skill, minG, fn) => { (G[skill] = G[skill] || []).push({ minG, fn }); };

  // ===== LICZBY I DZIAŁANIA =====
  add('nat_div_rem', 4, (r) => { // 2025 z. 3
    const d = r.pick([6, 7, 8, 9]), rem = r.int(1, d - 1), base = r.int(10, 13) * d;
    const ok = base + rem; const w = [ok - 1, ok + 1, ok + 2, ok - 2].filter(x => x % d !== rem);
    return choice(r, 'Która z liczb przy dzieleniu przez ' + d + ' daje resztę ' + rem + '?', ok, r.shuffle(w), { hints: H('Reszta to to, co zostaje po podzieleniu na równe części po ' + d + '.', 'Sprawdź każdą liczbę: ile pełnych razy mieści się w niej ' + d + '?', base + ' = ' + base / d + ' · ' + d + ', więc reszta ' + rem + ' daje liczba ' + base + ' + ' + rem + '.'), sol: [ok + ' = ' + (ok - rem) / d + ' · ' + d + ' + ' + rem, 'Odpowiedź: ' + ok], code: 'calc' });
  });
  add('nat_div_rem', 4, (r) => { // 2019 z. 5 – karty dla graczy
    const p = 5, per = r.int(4, 9) * 2, sheets = 4, cards = sheets * per, each = Math.floor(cards / p), rest = cards - each * p;
    const wE = each + 1, wR = rest === 2 ? 3 : 2; const kk = (n) => n + ' ' + pl(n, 'kartę', 'karty', 'kart');
    return ab('Adam pociął ' + sheets + ' jednakowe arkusze kartonu – z każdego arkusza wyszło ' + per + ' kart. Wszystkie karty rozdał po równo ' + p + ' graczom, a te, których nie dało się rozdać, odłożył.',
      [row(r, 'Każdy gracz dostał', kk(each), kk(wE)), row(r, 'Adam odłożył', kk(rest), kk(wR))],
      { hints: H('Najpierw policz wszystkie karty: ' + sheets + ' · ' + per + '.', 'Podziel ' + cards + ' przez ' + p + ' z resztą.', cards + ' : ' + p + ' = ' + each + ' reszty ' + rest + '.'), sol: [sheets + ' · ' + per + ' = ' + cards + ' kart', cards + ' : ' + p + ' = ' + each + ' r. ' + rest, 'Każdy dostał ' + each + ', Adam odłożył ' + rest + '.'], code: 'calc' });
  });
  add('nat_round', 4, (r) => { // 2019 z. 2
    const x = r.int(12, 98) * 10, good = x + r.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4]), ws = [x - 6, x + 5, x + 6, x - 7, x + 8];
    return choice(r, 'Pewną liczbę naturalną zaokrąglono do dziesiątek i otrzymano ' + sp(x) + '. Którą z poniższych liczb można było zaokrąglić?', sp(good), r.shuffle(ws).map(sp), { hints: H('Do ' + sp(x) + ' zaokrąglamy liczby od ' + sp(x - 5) + ' do ' + sp(x + 4) + '.', 'Patrz na cyfrę jedności: 5 i więcej – w górę, mniej niż 5 – w dół.', 'Sprawdź, która liczba leży między ' + sp(x - 5) + ' a ' + sp(x + 4) + '.'), sol: ['Do ' + sp(x) + ' zaokrąglają się liczby ' + sp(x - 5) + '…' + sp(x + 4) + '.', 'Odpowiedź: ' + sp(good)], code: 'concept' });
  });
  add('div_rules', 4, (r) => { // 2022 z. 4 – TAK/NIE z uzasadnieniem
    const d = r.pick([3, 9]); let a = r.int(110, 480), b = r.int(110, 480); const yes = r.chance(0.5);
    let guard = 0; while ((((a + b) % d === 0) !== yes) && guard++ < 200) b++;
    const s = a + b, ds = String(s).split('').reduce((x, c) => x + +c, 0);
    const R = yes ? ['suma cyfr liczby ' + s + ' jest równa ' + ds + ', a ' + ds + ' dzieli się przez ' + d + '.', 'liczba ' + s + ' jest nieparzysta.', 'obie liczby ' + a + ' i ' + b + ' dzielą się przez ' + d + '.']
      : ['suma cyfr liczby ' + s + ' jest równa ' + ds + ', a ' + ds + ' nie dzieli się przez ' + d + '.', 'liczba ' + s + ' jest ' + (s % 2 ? 'nieparzysta' : 'parzysta') + '.', 'liczba ' + a + ' nie dzieli się przez ' + d + '.'];
    const ord = [0, 1, 2]; const sh = r.shuffle(ord); const reasons = sh.map(i => R[i]);
    return tn('Czy suma liczb ' + a + ' i ' + b + ' jest podzielna przez ' + d + '?', yes, reasons, sh.indexOf(0), { hints: H('Najpierw dodaj: ' + a + ' + ' + b + '.', 'Liczba dzieli się przez ' + d + ', gdy suma jej cyfr dzieli się przez ' + d + '.', 'Suma cyfr ' + s + ' to ' + ds + '.'), sol: [a + ' + ' + b + ' = ' + s, 'Suma cyfr: ' + ds + (yes ? ' – dzieli się' : ' – nie dzieli się') + ' przez ' + d, 'Odpowiedź: ' + (yes ? 'TAK' : 'NIE') + ', bo ' + R[0]], code: 'concept' });
  });
  add('div_rules', 5, (r) => { // 2021 z. 5 – iloczyn kolejnych liczb
    const k = r.pick([2, 3, 5]); const d = { 2: 2, 3: 6, 5: 10 }[k];
    const R = ['wśród ' + (k === 5 ? 'pięciu' : k === 3 ? 'trzech' : 'dwóch') + ' kolejnych liczb ' + (d === 10 ? 'jest liczba podzielna przez 5 i liczba parzysta.' : d === 6 ? 'jest liczba parzysta i liczba podzielna przez 3.' : 'jedna jest parzysta.'), 'każda z tych liczb jest podzielna przez ' + d + '.', 'suma tych liczb jest zawsze parzysta.'];
    const sh = r.shuffle([0, 1, 2]);
    return tn('Czy iloczyn dowolnych ' + (k === 5 ? 'pięciu' : k === 3 ? 'trzech' : 'dwóch') + ' kolejnych liczb naturalnych (większych od 0) jest podzielny przez ' + d + '?', true, sh.map(i => R[i]), sh.indexOf(0), { hints: H('Wypisz przykład, np. ' + Array.from({ length: k }, (_, i) => 4 + i).join(' · ') + '.', 'Co zawsze znajdzie się wśród ' + k + ' kolejnych liczb?', d + ' = ' + (d === 10 ? '2 · 5' : d === 6 ? '2 · 3' : '2') + '.'), sol: ['Wśród ' + k + ' kolejnych liczb ' + R[0].replace(/^wśród [^ ]+ kolejnych liczb /, ''), 'Odpowiedź: TAK'], code: 'concept' });
  });
  add('nwd', 5, (r) => { // 2026 z. 2 – kod szafki
    const P = r.pick([[18, 27], [12, 30], [16, 24], [14, 21], [20, 30], [15, 25]]); const g = U.gcd(P[0], P[1]), l = P[0] * P[1] / g;
    const code = String(g) + String(l), w1 = String(l) + String(g), w2 = String(g) + String(P[0] * P[1]), w3 = String(P[0] + P[1]) + String(l);
    return choice(r, 'Ola otwiera szafkę kodem złożonym z dwóch liczb zapisanych jedna za drugą: najpierw NWD(' + P[0] + ', ' + P[1] + '), potem NWW(' + P[0] + ', ' + P[1] + '). Jaki jest kod?', code, [w1, w2, w3], { hints: H('NWD – największa liczba, przez którą dzielą się obie.', 'NWW – najmniejsza liczba, która dzieli się przez obie.', 'Rozłóż na czynniki pierwsze: ' + P[0] + ' i ' + P[1] + '.'), sol: ['NWD = ' + g, 'NWW = ' + l, 'Kod: ' + code], code: 'concept' });
  });
  add('nww', 5, (r) => { // 2021 z. 13 – pasek z liniami
    const L = r.pick([60, 80, 90, 100, 120]); const [a, b] = r.pick([[4, 6], [6, 10], [4, 10], [6, 9], [8, 12]]); const l = a * b / U.gcd(a, b);
    let n = 0; for (let x = l; x < L; x += l) n++;
    return choice(r, 'Pasek papieru ma ' + L + ' cm. Ola zaznaczyła na czerwono linie co ' + a + ' cm, a na zielono co ' + b + ' cm (licząc od lewego końca). W ilu miejscach linia czerwona pokryła się z zieloną? (Nie licz końców paska).', n, [n + 1, n - 1 > 0 ? n - 1 : n + 2, Math.floor(L / a) - 1, Math.floor(L / b) - 1], { hints: H('Linie pokrywają się w miejscach, które są wielokrotnościami ' + a + ' i ' + b + ' jednocześnie.', 'NWW(' + a + ', ' + b + ') = ' + l + '.', 'Policz wielokrotności ' + l + ' mniejsze od ' + L + '.'), sol: ['NWW(' + a + ', ' + b + ') = ' + l, 'Wspólne linie: ' + Array.from({ length: n }, (_, i) => (i + 1) * l).join(', ') + ' cm', 'Odpowiedź: ' + n], code: 'concept' });
  });
  add('fr_add_diff', 5, (r) => { // 2021 z. 3
    const P = r.pick([[3, 7, 3, 5], [2, 5, 3, 4], [4, 9, 2, 3], [1, 3, 5, 8], [3, 10, 4, 5], [2, 7, 1, 2]]);
    const s = U.add(F(P[0], P[1]), F(P[2], P[3])), d = U.sub(F(P[2], P[3]), F(P[0], P[1]));
    const sGt = U.val(s) > 1; const dGt = U.val(d) > U.val(F(1, 4));
    return ab('Dane są liczby ' + fr(P[0], P[1]) + ' i ' + fr(P[2], P[3]) + '.', [['Suma tych liczb jest', ['większa od 1', 'mniejsza od 1'], sGt ? 0 : 1], ['Różnica ' + fr(P[2], P[3]) + ' − ' + fr(P[0], P[1]) + ' jest', ['większa od ' + fr(1, 4), 'mniejsza od ' + fr(1, 4)], dGt ? 0 : 1]],
      { hints: H('Sprowadź ułamki do wspólnego mianownika.', 'Wspólny mianownik: ' + U.lcm(P[1], P[3]) + '.', fr(1, 4) + ' też zamień na ten mianownik i porównaj liczniki.'), sol: ['Suma: ' + U.fmtF(s), 'Różnica: ' + U.fmtF(d)], code: 'calc' });
  });
  add('fr_compare', 4, (r) => { // 2024 z. 2
    const d = r.pick([3, 4, 5, 6]), a = r.int(2, 4), b = a + r.pick([1, 2]); const n = (b - a) * d - 1;
    return choice(r, 'Ile jest ułamków o mianowniku ' + d + ', które są większe od ' + a + ' i mniejsze od ' + b + '? (Licznik jest liczbą naturalną).', n, [n + 1, n + 2, n - 1, (b - a) * d], { hints: H(a + ' = ' + fr(a * d, d) + ', a ' + b + ' = ' + fr(b * d, d) + '.', 'Szukamy liczników większych od ' + a * d + ' i mniejszych od ' + b * d + '.', 'Policz liczby od ' + (a * d + 1) + ' do ' + (b * d - 1) + '.'), sol: [a + ' = ' + fr(a * d, d) + ', ' + b + ' = ' + fr(b * d, d), 'Liczniki ' + (a * d + 1) + '…' + (b * d - 1) + ' → ' + n + ' ułamków'], code: 'concept' });
  });
  add('rat_ops', 7, (r) => { // 2024 z. 4
    const p = r.int(3, 7), q = p - 1, s = r.int(2, 5); // x = p/q · (−s/q),  y = p/q + (−s/q)
    const x = U.mul(F(p, q), F(-s, q)), y = U.add(F(p, q), F(-s, q));
    return ab('Dane są liczby: x = ' + fr(p, q) + ' · (−' + fr(s, q) + '),  y = ' + fr(p, q) + ' + (−' + fr(s, q) + ').', [['Liczba x jest', ['dodatnia', 'ujemna'], 1], ['Liczba y jest', ['większa od x', 'mniejsza od x'], U.val(y) > U.val(x) ? 0 : 1]],
      { hints: H('Iloczyn liczby dodatniej i ujemnej jest ujemny.', 'Policz y: ' + fr(p, q) + ' − ' + fr(s, q) + '.', 'Porównaj obie liczby na osi.'), sol: ['x = ' + U.fmtF(x), 'y = ' + U.fmtF(y)], code: 'sign' });
  });
  add('dec_mul', 5, (r) => { // 2022 z. 10
    const a = r.int(8, 18), k = r.pick([1.5, 2.5, 3.5]); const b = a * k, d = b - a;
    return choice(r, 'Plik Igora ma ' + a + ' MB. Plik Lidki jest ' + dz(k) + ' razy większy. O ile megabajtów plik Lidki jest większy od pliku Igora?', dz(d), [dz(b), dz(d + a / 2), dz(a * (k + 1)), dz(d - 1)], { hints: H('Najpierw policz rozmiar pliku Lidki: ' + a + ' · ' + dz(k) + '.', 'Potem odejmij rozmiar pliku Igora.', a + ' · ' + dz(k) + ' = ' + dz(b) + '.'), sol: [a + ' · ' + dz(k) + ' = ' + dz(b) + ' MB', dz(b) + ' − ' + a + ' = ' + dz(d) + ' MB'], code: 'read' });
  });
  // ===== PROCENTY I PROPORCJONALNOŚĆ =====
  add('pct_of', 6, (r) => { // 2022 z. 1 – ankieta
    const n = r.pick([200, 240, 300, 400, 500]); const P = r.pick([[35, 25, 20, 20], [40, 30, 15, 15], [30, 30, 25, 15], [45, 25, 20, 10]]); const G = ['komedie', 'filmy przygodowe', 'filmy fantasy', 'inne'];
    const s1 = r.chance(0.5), s2 = r.chance(0.5);
    const v0 = n * P[0] / 100, v1 = n * P[1] / 100;
    const st1 = s1 ? ['Komedie wybrało ' + v0 + ' uczniów.', true] : ['Komedie wybrało ' + (v0 + 10) + ' uczniów.', false];
    const st2 = s2 ? ['Filmy przygodowe wybrało o ' + (v0 - v1) + ' uczniów mniej niż komedie.', true] : ['Filmy przygodowe wybrało o ' + (P[0] - P[1]) + ' uczniów mniej niż komedie.', P[0] - P[1] === v0 - v1];
    return pf('W ankiecie o ulubionych filmach wzięło udział ' + n + ' uczniów klas ósmych. Wyniki: ' + G.map((g, i) => g + ' – ' + P[i] + '%').join(', ') + '.', [st1, st2], { hints: H('1% z ' + n + ' to ' + n / 100 + '.', P[0] + '% z ' + n + ' = ' + v0 + '.', 'Różnica w procentach to nie to samo co różnica w liczbie uczniów.'), sol: ['Komedie: ' + v0, 'Przygodowe: ' + v1, 'Różnica: ' + (v0 - v1)], code: 'pct_base' });
  });
  add('pct_change', 7, (r) => { // 2020 z. 13 – trzy sklepy
    const p = r.pick([240, 300, 360, 420, 480, 600]); const S0 = r.pick([[3, 30, 25], [4, 30, 20], [5, 15, 25], [4, 20, 30], [3, 35, 30]]);
    const a = p - p / S0[0], b = p * (100 - S0[1]) / 100, c = p * (100 - S0[2]) / 100;
    const best = Math.min(a, b, c); const names = ['w sklepie A', 'w sklepie B', 'w sklepie C', 'we wszystkich sklepach tak samo'];
    const idx = [a, b, c].indexOf(best);
    return choice(r, 'Łyżwy kosztowały ' + p + ' zł. Sklep A obniżył cenę o ' + fr(1, S0[0]) + ', sklep B – o ' + S0[1] + '%, a sklep C – o ' + S0[2] + '%. Gdzie łyżwy są teraz najtańsze?', names[idx], names.filter((_, i) => i !== idx), { keep: true, n: 4, hints: H(fr(1, S0[0]) + ' to ' + dz(Math.round(1000 / S0[0]) / 10) + '%.', 'Największa obniżka daje najniższą cenę.', 'Policz nowe ceny we wszystkich sklepach.'), sol: ['A: ' + dz(a) + ' zł', 'B: ' + dz(b) + ' zł', 'C: ' + dz(c) + ' zł'], code: 'pct_change' });
  });
  add('pct_what', 7, (r) => { // 2025 z. 1 – oszczędzanie
    const price = r.pick([160, 180, 200, 240]); const parts = r.pick([[40, 30, 50], [45, 25, 50], [30, 40, 60], [50, 30, 40]]); const have = parts.reduce((a, b) => a + b, 0); const pct = Math.round(have / price * 1000) / 10;
    const miss = price - have;
    return ab('Aldona zbiera na deskorolkę za ' + price + ' zł. W kolejnych miesiącach odłożyła ' + parts.join(' zł, ') + ' zł.', [row(r, 'Aldona ma już', dz(pct) + '% potrzebnej kwoty', dz(Math.round((pct - 10) * 10) / 10) + '% potrzebnej kwoty'), row(r, 'Brakuje jej', miss + ' zł', (miss + 10) + ' zł')],
      { hints: H('Dodaj odłożone kwoty.', 'Jaki to procent ceny? Podziel przez ' + price + ' i pomnóż przez 100%.', 'Brakująca kwota = cena − odłożone.'), sol: ['Odłożone: ' + have + ' zł', have + ' : ' + price + ' = ' + dz(pct) + '%', 'Brakuje: ' + miss + ' zł'], code: 'pct_base' });
  });
  add('scale', 6, (r) => { // 2023 z. 10
    const s = r.pick([2000, 4000, 5000, 25000]); const cm = r.int(3, 9); const m = cm * s / 100;
    const f = (x) => x >= 1000 ? dz(x / 1000) + ' km' : sp(x) + ' m';
    return choice(r, 'Na planie miasta w skali 1 : ' + sp(s) + ' odległość między przystankami wynosi ' + cm + ' cm. Jaka jest rzeczywista odległość?', f(m), [f(m * 10), f(m / 10), f(m * 100)], { hints: H('1 cm na planie to ' + sp(s) + ' cm w terenie.', cm + ' cm · ' + sp(s) + ' = ' + sp(cm * s) + ' cm.', '100 cm = 1 m.'), sol: [cm + ' · ' + sp(s) + ' = ' + sp(cm * s) + ' cm = ' + f(m)], code: 'units' });
  });
  add('direct_prop', 8, (r) => { // 2023 z. 1 – przepis
    const base = 8, mk = r.pick([[40, 72], [24, 56], [32, 48]]); const flour = r.pick([200, 250, 300]), eggs = 2;
    const f1 = flour * mk[0] / base, e2 = eggs * mk[1] / base;
    const t1 = r.chance(0.5), t2 = r.chance(0.5);
    return pf('Przepis na ' + base + ' gofrów: ' + flour + ' g mąki, ' + eggs + ' jajka i 300 ml mleka. Ilości składników zmieniają się proporcjonalnie do liczby gofrów.', [['Na ' + mk[0] + ' gofrów potrzeba ' + (t1 ? f1 : f1 + flour) + ' g mąki.', t1], ['Na ' + mk[1] + ' gofrów potrzeba ' + (t2 ? e2 : e2 + 2) + ' jajek.', t2]], { hints: H('Ile razy więcej gofrów? ' + mk[0] + ' : ' + base + '.', 'Tyle samo razy więcej każdego składnika.', mk[1] + ' : ' + base + ' = ' + mk[1] / base + '.'), sol: [mk[0] + ' : 8 = ' + mk[0] / 8 + ' → ' + f1 + ' g mąki', mk[1] + ' : 8 = ' + mk[1] / 8 + ' → ' + e2 + ' jajek'], code: 'concept' });
  });
  add('prop_div', 8, (r) => { // 2020 z. 3
    const R = r.pick([[2, 3, 6], [1, 2, 5], [3, 4, 5], [2, 5, 7]]); const unit = r.pick([10000, 12000, 15000]); const tot = unit * (R[0] + R[1] + R[2]);
    const big = unit * R[2];
    return choice(r, 'Trzech wspólników kupiło samochód za ' + sp(tot) + ' zł i podzieliło koszt w stosunku ' + R.join(' : ') + '. Ile zapłacił wspólnik, który dał najwięcej?', sp(big) + ' zł', [sp(Math.round(tot / 3)) + ' zł', sp(unit * R[1]) + ' zł', sp(big + unit) + ' zł', sp(unit * R[0]) + ' zł'], { hints: H('Dodaj części: ' + R.join(' + ') + ' = ' + (R[0] + R[1] + R[2]) + '.', 'Jedna część: ' + sp(tot) + ' : ' + (R[0] + R[1] + R[2]) + ' = ' + sp(unit) + ' zł.', 'Najwięcej: ' + R[2] + ' części.'), sol: ['1 część = ' + sp(unit) + ' zł', R[2] + ' · ' + sp(unit) + ' = ' + sp(big) + ' zł'], code: 'concept' });
  });
  // ===== STATYSTYKA I PRAWDOPODOBIEŃSTWO =====
  add('mean', 7, (r) => { // 2024 z. 3
    const a = r.int(10, 14), b = a + 2, m = r.int(15, 18), k = 3 * m - a - b;
    const x1 = r.chance(0.5), x2 = r.chance(0.5);
    const extra = [r.int(14, 20)]; extra.push(5 * (m + (x2 ? 0 : 1)) - (a + b + k) - extra[0]);
    const mean5 = (a + b + k + extra[0] + extra[1]) / 5;
    return pf('Średnia arytmetyczna trzech liczb: ' + a + ', ' + b + ' i k jest równa ' + m + '.', [['Liczba k jest równa ' + (x1 ? k : k - 2) + '.', x1], ['Średnia arytmetyczna pięciu liczb: ' + a + ', ' + b + ', k, ' + extra[0] + ', ' + extra[1] + ' jest równa ' + m + '.', mean5 === m]], { hints: H('Suma trzech liczb = średnia · 3 = ' + 3 * m + '.', 'k = ' + 3 * m + ' − ' + a + ' − ' + b + '.', 'Dla pięciu liczb: dodaj wszystkie i podziel przez 5.'), sol: ['k = ' + 3 * m + ' − ' + (a + b) + ' = ' + k, 'Średnia pięciu: ' + (a + b + k + extra[0] + extra[1]) + ' : 5 = ' + dz(mean5)], code: 'calc' });
  });
  add('mean', 7, (r) => { // 2025 z. 4
    const m1 = r.int(7, 11); let m2 = r.int(3, m1 - 2); while ((2 * m1 + m2) % 3) m2 = m2 > 3 ? m2 - 1 : m1 - 2; /* średnia sześciu – liczba całkowita */ const s1 = 4 * m1, s2 = 2 * m2, all = (s1 + s2) / 6;
    return ab('Średnia arytmetyczna czterech liczb jest równa ' + m1 + ', a średnia arytmetyczna dwóch innych liczb jest równa ' + m2 + '.', [row(r, 'Suma tych czterech liczb jest równa', String(s1), String(m1 * 2)), row(r, 'Średnia wszystkich sześciu liczb jest równa', dz(Math.round(all * 100) / 100), dz((m1 + m2) / 2))],
      { hints: H('Suma = średnia · liczba liczb.', 'Suma czterech: 4 · ' + m1 + ', suma dwóch: 2 · ' + m2 + '.', 'Średnia sześciu: (suma czterech + suma dwóch) : 6.'), sol: ['4 · ' + m1 + ' = ' + s1, '(' + s1 + ' + ' + s2 + ') : 6 = ' + dz(Math.round(all * 100) / 100)], code: 'calc' });
  });
  add('prob_basic', 7, (r) => { // 2025 z. 10 / 2023 z. 11
    const w = r.int(10, 20), b = r.int(6, 18), n = w + b; const g = U.gcd(b, n);
    return choice(r, 'W urnie jest ' + w + ' kul białych i ' + b + ' kul czarnych. Losujemy jedną kulę. Jakie jest prawdopodobieństwo wylosowania kuli czarnej?', fr(b / g, n / g), [fr(w / U.gcd(w, n), n / U.gcd(w, n)), fr(b, w), fr(1, 2)].filter(x => x !== fr(b / g, n / g)).concat([fr(1, n)]), { hints: H('Prawdopodobieństwo = liczba korzystnych : liczba wszystkich.', 'Wszystkich kul: ' + w + ' + ' + b + ' = ' + n + '.', 'Korzystne: ' + b + ' czarnych.'), sol: [fr(b, n) + ' = ' + fr(b / g, n / g)], code: 'concept' });
  });
  add('prob', 8, (r) => { // 2024 z. 8 – balony po wyjęciu
    const c = r.int(6, 10), o = r.int(14, 26); const n = c + o, k = 2; const g = U.gcd(c - k, n - k);
    return choice(r, 'Pudełko zawiera ' + n + ' ' + pl(n, 'balon', 'balony', 'balonów') + ', w tym ' + c + ' czerwonych. Wyjęto ' + k + ' czerwone balony i nie włożono ich z powrotem. Jakie jest teraz prawdopodobieństwo wyjęcia czerwonego balonu?', fr((c - k) / g, (n - k) / g), [fr(c, n), fr(c - k, n), fr(k, n)].map(x => x), { hints: H('Po wyjęciu zmienia się liczba czerwonych i liczba wszystkich.', 'Czerwonych: ' + (c - k) + ', wszystkich: ' + (n - k) + '.', 'Podziel korzystne przez wszystkie.'), sol: [fr(c - k, n - k) + ' = ' + fr((c - k) / g, (n - k) / g)], code: 'concept' });
  });
  add('prob', 8, (r) => { // 2022 z. 14 – dokładanie kul
    const b = r.pick([6, 8, 10]), gr = r.int(4, b); const target = r.pick([4, 5]); const add = target * b - b - gr; // b/(b+gr+add) = 1/target
    return choice(r, 'Pudełko zawiera ' + gr + ' ' + pl(gr, 'kulkę zieloną', 'kulki zielone', 'kulek zielonych') + ' i ' + b + ' ' + pl(b, 'niebieską', 'niebieskie', 'niebieskich') + '. Ile kulek zielonych trzeba dołożyć, żeby prawdopodobieństwo wylosowania kulki niebieskiej było równe ' + fr(1, target) + '?', add, [add + b, target * b, add - 2 > 0 ? add - 2 : add + 3], { hints: H('Niebieskich nadal jest ' + b + '.', 'Wszystkich kulek musi być ' + target + ' razy więcej niż niebieskich: ' + target * b + '.', 'Teraz jest ' + (b + gr) + ' kulek.'), sol: ['Wszystkich ma być ' + target + ' · ' + b + ' = ' + target * b, 'Dołożyć: ' + target * b + ' − ' + (b + gr) + ' = ' + add], code: 'concept' });
  });
  add('data_read', 6, (r) => { // 2024 z. 1 – minuty nauki (tabela)
    const D = ['pn', 'wt', 'śr', 'cz', 'pt', 'sb']; const v = D.map(() => r.pick([10, 15, 20, 25, 30, 35, 40])); const tot = v.reduce((a, b) => a + b, 0);
    const mx = Math.max(...v), mi = Math.min(...v); const t1 = r.chance(0.5), t2 = r.chance(0.5);
    const tbl = '<table class="dtab"><tr>' + D.map(d => '<th>' + d + '</th>').join('') + '</tr><tr>' + v.map(x => '<td>' + x + '</td>').join('') + '</tr></table>';
    return pf('Ala uczy się hiszpańskiego. W tabeli zapisała, ile minut uczyła się w kolejnych dniach tygodnia.' + tbl, [['Przez te sześć dni Ala uczyła się łącznie ' + (t1 ? tot : tot + 15) + ' minut.', t1], ['W dniu, w którym uczyła się najdłużej, uczyła się o ' + (t2 ? mx - mi : mx - mi + 5) + ' minut dłużej niż w dniu, w którym uczyła się najkrócej.', t2]], { hints: H('Dodaj wszystkie liczby z tabeli.', 'Znajdź największą i najmniejszą liczbę.', 'Najwięcej: ' + mx + ', najmniej: ' + mi + '.'), sol: ['Suma: ' + tot + ' min', 'Różnica: ' + mx + ' − ' + mi + ' = ' + (mx - mi) + ' min'], code: 'read' });
  });
  // ===== POTĘGI I PIERWIASTKI =====
  add('pow_rules', 7, (r) => { // 2025 z. 8
    const a = r.int(4, 7), b = r.int(2, 4); // 8^a : 4^b = 2^(3a-2b)
    const e = 3 * a - 2 * b;
    return choice(r, 'Iloraz 8' + sup(a) + ' : 4' + sup(b) + ' jest równy', '2' + sup(e), ['2' + sup(a - b), '2' + sup(3 * a + 2 * b), '4' + sup(a - b)], { hints: H('Zapisz 8 i 4 jako potęgi liczby 2.', '8 = 2' + sup(3) + ', 4 = 2' + sup(2) + '.', '(2' + sup(3) + ')' + sup(a) + ' = 2' + sup(3 * a) + '; przy dzieleniu wykładniki odejmujemy.'), sol: ['8' + sup(a) + ' = 2' + sup(3 * a) + ', 4' + sup(b) + ' = 2' + sup(2 * b), '2' + sup(3 * a) + ' : 2' + sup(2 * b) + ' = 2' + sup(e)], code: 'pow' });
  });
  add('pow_rules', 7, (r) => { // 2026 z. 4
    const a = r.int(2, 6), b = r.int(2, 5), c = r.int(2, 4); // 2^a·3·3^b·2^c
    return choice(r, 'Wartość wyrażenia 2' + sup(a) + ' · 3 · 3' + sup(b) + ' · 2' + sup(c) + ' jest równa', '2' + sup(a + c) + ' · 3' + sup(b + 1), ['2' + sup(a + c) + ' · 3' + sup(b), '2' + sup(a * c) + ' · 3' + sup(b + 1), '6' + sup(a + b + c)], { hints: H('Pogrupuj potęgi o tej samej podstawie.', '3 = 3' + sup(1) + '.', 'Przy mnożeniu potęg o tej samej podstawie wykładniki dodajemy.'), sol: ['2' + sup(a) + ' · 2' + sup(c) + ' = 2' + sup(a + c), '3 · 3' + sup(b) + ' = 3' + sup(b + 1)], code: 'pow' });
  });
  add('pow_rules', 7, (r) => { // 2024 z. 7 – P/F
    const k = r.int(3, 6), m = r.int(6, 10), n = r.int(2, 4);
    const t1 = r.chance(0.5), t2 = r.chance(0.5);
    return pf('Oceń działania na potęgach.', [['3 · 9' + sup(k) + ' = 3' + sup(t1 ? 2 * k + 1 : k + 1), t1], ['2' + sup(m) + ' : 2' + sup(n) + ' = 2' + sup(t2 ? m - n : m + n), t2]], { hints: H('9 = 3' + sup(2) + ', więc 9' + sup(k) + ' = 3' + sup(2 * k) + '.', '3 · 3' + sup(2 * k) + ' = 3' + sup(2 * k + 1) + '.', 'Przy dzieleniu potęg wykładniki odejmujemy.'), sol: ['3 · 9' + sup(k) + ' = 3' + sup(2 * k + 1), '2' + sup(m) + ' : 2' + sup(n) + ' = 2' + sup(m - n)], code: 'pow' });
  });
  add('pow_sci', 7, (r) => { // 2021 z. 4
    const a = r.pick([2, 3, 4, 6]), z = r.int(5, 8); const c = a ** 3;
    return choice(r, 'Liczbę (' + a + ' · 10' + sup(z) + ')' + sup(3) + ' można zapisać jako', c + ' · 10' + sup(3 * z), [a ** 3 + ' · 10' + sup(z + 3), 3 * a + ' · 10' + sup(3 * z), c + ' · 10' + sup(z)], { hints: H('Do potęgi podnosimy oba czynniki.', a + sup(3) + ' = ' + c + '.', '(10' + sup(z) + ')' + sup(3) + ' = 10' + sup(3 * z) + '.'), sol: ['(' + a + ' · 10' + sup(z) + ')' + sup(3) + ' = ' + a + sup(3) + ' · 10' + sup(3 * z) + ' = ' + c + ' · 10' + sup(3 * z)], code: 'pow' });
  });
  add('root', 7, (r) => { // 2022 z. 8
    const n = r.pick([20, 30, 40, 45, 55, 60, 70, 75, 85, 90]); const lo = Math.floor(Math.sqrt(n));
    return choice(r, 'Liczba √' + n + ' leży na osi liczbowej między liczbami', lo + ' i ' + (lo + 1), [(lo - 1) + ' i ' + lo, (lo + 1) + ' i ' + (lo + 2), Math.floor(n / 2) + ' i ' + (Math.floor(n / 2) + 1)], { hints: H('Szukamy kwadratów liczb blisko ' + n + '.', lo + sup(2) + ' = ' + lo * lo + ', ' + (lo + 1) + sup(2) + ' = ' + (lo + 1) * (lo + 1) + '.', lo * lo + ' < ' + n + ' < ' + (lo + 1) * (lo + 1) + '.'), sol: [lo * lo + ' < ' + n + ' < ' + (lo + 1) ** 2, '√' + n + ' leży między ' + lo + ' a ' + (lo + 1)], code: 'root' });
  });
  add('root_ops', 7, (r) => { // 2020 z. 6
    const a = r.pick([2, 3, 5]); const p = r.int(3, 5), q = r.int(1, p - 1); // √a(√(a p²) − √(a q²)) = a(p−q)
    return choice(r, 'Wartość wyrażenia √' + a + ' · (√' + a * p * p + ' − √' + a * q * q + ') jest równa', a * (p - q), [p - q, a * (p * p - q * q), a * (p + q), (p - q) + '√' + a], { hints: H('Wyłącz czynnik spod pierwiastka: √' + a * p * p + ' = ' + p + '√' + a + '.', '√' + a * q * q + ' = ' + q + '√' + a + '.', '√' + a + ' · √' + a + ' = ' + a + '.'), sol: ['√' + a * p * p + ' − √' + a * q * q + ' = ' + (p - q) + '√' + a, '√' + a + ' · ' + (p - q) + '√' + a + ' = ' + a * (p - q)], code: 'root' });
  });
  add('root_ops', 7, (r) => { // 2023 z. 5
    const P = r.pick([[81, 49, 144, 25], [64, 36, 121, 16], [100, 49, 169, 9]]); const s = P.map(Math.sqrt);
    const v1 = s[0] - s[1], v2 = s[2] / s[3];
    const w1 = Math.sqrt(P[0] - P[1]);
    const r2 = Number.isInteger(v2) ? row(r, 'Wartość wyrażenia L jest', 'liczbą całkowitą', 'ułamkiem niecałkowitym') : row(r, 'Wartość wyrażenia L jest', v2 > 2 ? 'liczbą większą od 2' : 'liczbą mniejszą od 2', v2 > 2 ? 'liczbą mniejszą od 2' : 'liczbą większą od 2');
    return ab('Dane są wyrażenia: K = √' + P[0] + ' − √' + P[1] + ' oraz L = √' + P[2] + ' : √' + P[3] + '.', [row(r, 'Wartość wyrażenia K jest równa', String(v1), Number.isInteger(w1) ? String(w1) : '√' + (P[0] - P[1])), r2],
      { hints: H('Policz każdy pierwiastek osobno.', '√' + P[0] + ' = ' + s[0] + ', √' + P[1] + ' = ' + s[1] + '.', 'Pierwiastek z różnicy to nie różnica pierwiastków.'), sol: ['K = ' + s[0] + ' − ' + s[1] + ' = ' + v1, 'L = ' + s[2] + ' : ' + s[3] + ' = ' + dz(Math.round(v2 * 100) / 100)], code: 'root_sum' });
  });
  // ===== WYRAŻENIA ALGEBRAICZNE I RÓWNANIA =====
  add('alg_write', 6, (r) => { // 2025 z. 6
    const k = r.int(2, 5), m = r.int(3, 9);
    const ok = (k + 2) + 'x − ' + m, w = [(k + 1) + 'x − ' + m, (k + 2) + 'x + ' + m, k + 'x + x − ' + m];
    return choice(r, 'W pudełku są piłki białe, fioletowe i czarne. Fioletowych jest x, białych jest ' + k + ' razy więcej niż fioletowych, a czarnych o ' + m + ' mniej niż fioletowych. Które wyrażenie opisuje liczbę wszystkich piłek?', ok, w, { hints: H('Białych: ' + k + 'x.', 'Czarnych: x − ' + m + '.', 'Dodaj: x + ' + k + 'x + x − ' + m + '.'), sol: ['x + ' + k + 'x + (x − ' + m + ') = ' + ok], code: 'alg' });
  });
  add('alg_mul', 7, (r) => { // 2024 z. 9
    const a = r.int(2, 6), b = r.int(2, 4), c = r.int(2, 5), d = r.int(1, 6); // x(x+a) − b(cx − d) = x² + (a − bc)x + bd
    const lin = a - b * c, cst = b * d;
    const fmt = (l, k) => 'x' + sup(2) + (l === 0 ? '' : (l > 0 ? ' + ' : ' − ') + (Math.abs(l) === 1 ? '' : Math.abs(l)) + 'x') + (k > 0 ? ' + ' + k : k < 0 ? ' − ' + -k : '');
    return choice(r, 'Wyrażenie x(x + ' + a + ') − ' + b + '(' + c + 'x − ' + d + ') jest równe', fmt(lin, cst), [fmt(lin, -cst), fmt(a + b * c, cst), fmt(lin, -d)], { hints: H('Pomnóż każdy nawias.', 'Uwaga na minus przed nawiasem: zmienia znaki obu wyrazów.', '−' + b + ' · (−' + d + ') = +' + cst + '.'), sol: ['x' + sup(2) + ' + ' + a + 'x − ' + b * c + 'x + ' + cst, '= ' + fmt(lin, cst)], code: 'sign' });
  });
  add('formula', 7, (r) => { // 2025 z. 5
    const V = r.pick([['L', 'a', 'b', 'c']]); const [L, a, b, c] = V;
    const ok = a + ' = (L − 2' + b + ' − ' + c + ') : 2'; const w = [a + ' = (L − ' + b + ' − ' + c + ') : 2', a + ' = L − 2' + b + ' − ' + c, a + ' = (L + 2' + b + ' + ' + c + ') : 2'];
    return choice(r, 'Obwód figury w kształcie strzałki opisuje wzór ' + L + ' = 2' + a + ' + 2' + b + ' + ' + c + '. Które przekształcenie tego wzoru jest poprawne?', ok, w, { hints: H('Zostaw 2' + a + ' po jednej stronie.', '2' + a + ' = L − 2' + b + ' − ' + c + '.', 'Podziel obie strony przez 2.'), sol: ['2' + a + ' = L − 2' + b + ' − ' + c, a + ' = (L − 2' + b + ' − ' + c + ') : 2'], code: 'alg' });
  });
  add('eq_word', 7, (r) => { // 2023 z. 6
    const p = r.pick([20, 25, 40, 50]); const diff = r.pick([20, 30, 40, 50, 60]); const apple = diff * 100 / p; // grusz = apple(1+p/100), grusz − apple = diff
    if (!Number.isInteger(apple)) return null;
    return choice(r, 'W sadzie grusz jest o ' + p + '% więcej niż jabłoni, a jabłoni jest o ' + diff + ' mniej niż grusz. Ile jabłoni rośnie w sadzie?', apple, [apple + diff, diff * p / 10, apple - diff], { hints: H('Jabłoni: x. Grusz: x + ' + p + '% z x.', p + '% z x to ' + diff + '.', fr(p, 100) + ' · x = ' + diff + '.'), sol: [p + '% · x = ' + diff, 'x = ' + diff + ' : ' + dz(p / 100) + ' = ' + apple], code: 'equation' });
  });
  add('eq_word', 7, (r) => { // 2023 z. 16 – bilety (otwarte)
    const k = r.int(30, 70), ki = r.int(18, 30), nt = r.int(3, 5), nk = r.int(4, 6); const tot = nt * (ki + k) + nk * ki;
    return open('Bilet do teatru kosztuje o ' + k + ' zł więcej niż bilet do kina. Za ' + nt + ' bilety do teatru i ' + nk + ' biletów do kina zapłacono razem ' + tot + ' zł. Ile kosztuje bilet do kina? (w zł)', ki, { hints: H('Niech bilet do kina kosztuje x zł, a do teatru x + ' + k + ' zł.', nt + '(x + ' + k + ') + ' + nk + 'x = ' + tot + '.', (nt + nk) + 'x + ' + nt * k + ' = ' + tot + '.'), sol: [nt + '(x + ' + k + ') + ' + nk + 'x = ' + tot, (nt + nk) + 'x = ' + (tot - nt * k), 'x = ' + ki + ' zł'], unknownCode: 'equation' });
  });
  // ===== GEOMETRIA =====
  add('ang_triangle', 5, (r) => { // 2022 z. 13 – trójkąt z AD = BD
    const adc = r.pick([100, 110, 120, 130, 140]); const adb = 180 - adc, base = (180 - adb) / 2; // ABD równoramienny: kąty przy A i B równe
    return choice(r, 'W trójkącie ABC punkt D leży na boku BC, a odcinki AD i BD są równej długości. Kąt ADC ma ' + adc + '°. Ile stopni ma kąt ABC?', base + '°', [adb + '°', (180 - adc) / 1 + 10 + '°', adc / 2 + 10 + '°'], { hints: H('Kąty ADB i ADC są przyległe: razem 180°.', 'Trójkąt ABD jest równoramienny – kąty przy podstawie AB są równe.', 'Kąt ADB = ' + adb + '°.'), sol: ['∢ADB = 180° − ' + adc + '° = ' + adb + '°', '∢ABD = (180° − ' + adb + '°) : 2 = ' + base + '°'], code: 'angle' });
  });
  add('quads', 6, (r) => { // 2024 z. 5 – trapez
    const a = r.pick([110, 120, 125, 135]), b = r.pick([70, 75, 80, 85]);
    return choice(r, 'W trapezie ABCD podstawy to AB i CD. Kąt przy wierzchołku A ma ' + (180 - a) + '°, a kąt przy wierzchołku B ma ' + b + '°. Ile stopni ma kąt przy wierzchołku C?', (180 - b) + '°', [b + '°', a + '°', (360 - a - b) + '°'].filter(x => x !== (180 - b) + '°'), { hints: H('Kąty przy tym samym ramieniu trapezu dają razem 180°.', 'Kąty B i C leżą przy ramieniu BC.', '180° − ' + b + '°.'), sol: ['∢C = 180° − ' + b + '° = ' + (180 - b) + '°'], code: 'angle' });
  });
  add('pyth', 7, (r) => { // 2026 z. 10 – trójkąt równoboczny P/F
    const a = r.pick([2, 4, 6, 8]); const h = a / 2, P = a * a / 4; const t1 = r.chance(0.5), t2 = r.chance(0.5);
    const hs = (h === 1 ? '' : h) + '√3', Ps = (P === 1 ? '' : P) + '√3';
    return pf('Dany jest trójkąt równoboczny o boku ' + a + ' cm.', [['Wysokość tego trójkąta jest równa ' + (t1 ? hs : (h === 1 ? '' : h) + '√2') + ' cm.', t1], ['Pole tego trójkąta jest równe ' + (t2 ? Ps : (P * 2) + '√3') + ' cm' + sup(2) + '.', t2]], { hints: H('Wysokość dzieli trójkąt na dwa trójkąty prostokątne.', 'h = a√3 : 2.', 'P = a²√3 : 4.'), sol: ['h = ' + a + '√3 : 2 = ' + hs + ' cm', 'P = ' + a * a + '√3 : 4 = ' + Ps + ' cm²'], code: 'pyth' });
  });
  add('pyth', 7, (r) => { // 2022 z. 18 – romb (otwarte)
    const T = r.pick([[5, 12, 13], [8, 15, 17], [9, 12, 15], [6, 8, 10], [12, 16, 20]]); const side = T[2], d1 = 2 * T[1], d2 = 2 * T[0];
    return open('Romb ma obwód ' + 4 * side + ' cm, a jedna jego przekątna ma ' + d1 + ' cm. Oblicz długość drugiej przekątnej (w cm).', d2, { hints: H('Bok rombu: ' + 4 * side + ' : 4 = ' + side + ' cm.', 'Przekątne rombu przecinają się pod kątem prostym i dzielą na połowy.', 'Z twierdzenia Pitagorasa: ' + T[1] + sup(2) + ' + x' + sup(2) + ' = ' + side + sup(2) + '.'), sol: ['bok = ' + side + ' cm', 'połowa przekątnej: √(' + side * side + ' − ' + T[1] * T[1] + ') = ' + T[0], 'druga przekątna: ' + d2 + ' cm'], unknownCode: 'pyth' });
  });
  add('area_trap', 5, (r) => { // 2022 z. 15 – trapez z trójkątów 3-4-5
    const k = r.pick([1, 2, 3]); const a = 3 * k, b = 4 * k, c = 5 * k; // trapez prostokątny: podstawy b i 2b? uproszczenie: wysokość a, podstawy b i b + b
    const P = (b + 2 * b) * a / 2, t1 = r.chance(0.5), t2 = r.chance(0.5);
    return pf('Trapez prostokątny ma wysokość ' + a + ' cm, krótszą podstawę ' + b + ' cm i dłuższą podstawę ' + 2 * b + ' cm. Jego dłuższe ramię ma ' + c + ' cm.', [['Pole trapezu jest równe ' + (t1 ? P : P * 2) + ' cm' + sup(2) + '.', t1], ['Obwód trapezu jest równy ' + (t2 ? a + b + 2 * b + c : a + b + 2 * b) + ' cm.', t2]], { hints: H('P = (a + b) · h : 2.', 'Obwód to suma wszystkich czterech boków.', 'Bokami są: dwie podstawy, wysokość (ramię prostopadłe) i dłuższe ramię.'), sol: ['P = (' + b + ' + ' + 2 * b + ') · ' + a + ' : 2 = ' + P + ' cm²', 'Obw = ' + a + ' + ' + b + ' + ' + 2 * b + ' + ' + c + ' = ' + (a + 3 * b + c) + ' cm'], code: 'area' });
  });
  add('coord', 7, (r) => { // 2024 z. 12 – przesunięcie
    const x = r.int(-4, 3), y = r.int(-4, 3), dx = r.int(2, 5), dy = r.int(2, 4); const P = (a, b) => '(' + mn(a) + ', ' + mn(b) + ')';
    return choice(r, 'Punkt P = ' + P(x, y) + ' przesunięto o ' + dx + ' jednostki w prawo i o ' + dy + ' jednostki w górę. Jakie współrzędne ma nowy punkt?', P(x + dx, y + dy), [P(x + dy, y + dx), P(x - dx, y + dy), P(x + dx, y - dy), P(x - dx, y - dy)], { hints: H('W prawo – zwiększa się pierwsza współrzędna (x).', 'W górę – zwiększa się druga współrzędna (y).', 'x: ' + mn(x) + ' + ' + dx + ', y: ' + mn(y) + ' + ' + dy + '.'), sol: ['x = ' + mn(x) + ' + ' + dx + ' = ' + mn(x + dx), 'y = ' + mn(y) + ' + ' + dy + ' = ' + mn(y + dy)], code: 'coord' });
  });
  add('coord_seg', 8, (r) => { // 2019 z. 9 – środek odcinka
    const x1 = r.int(-18, -6), y1 = r.int(2, 9), x2 = r.int(6, 16), y2 = r.int(-9, -2); if ((x1 + x2) % 2 || (y1 + y2) % 2) return null;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; const P = (a, b) => '(' + mn(a) + ', ' + mn(b) + ')';
    return choice(r, 'Środkiem odcinka o końcach ' + P(x1, y1) + ' i ' + P(x2, y2) + ' jest punkt', P(mx, my), [P(my, mx), P((x2 - x1) / 2, (y2 - y1) / 2), P(mx, -my)], { hints: H('Środek: średnia współrzędnych x i średnia współrzędnych y.', 'x = (' + mn(x1) + ' + ' + x2 + ') : 2.', 'y = (' + y1 + ' + (' + mn(y2) + ')) : 2.'), sol: ['x = ' + mn(mx), 'y = ' + mn(my)], code: 'coord' });
  });
  add('nat_axis', 4, (r) => { // 2020 z. 4 / 2025 z. 12 – podział odcinka na osi
    const n = r.pick([4, 5, 6]), step = r.pick([3, 4, 5, 6, 8]), A = r.int(20, 280); const B = A + n * step; const k = r.int(1, n - 1);
    const t1 = r.chance(0.5), t2 = r.chance(0.5);
    return pf('Odcinek od ' + A + ' do ' + B + ' na osi liczbowej podzielono na ' + n + ' równych części.', [['Każda część ma długość ' + (t1 ? step : step + 1) + '.', t1], ['Punkt podziału, który jest ' + k + '. od lewej, odpowiada liczbie ' + (t2 ? A + k * step : A + k * step + step) + '.', t2]], { hints: H('Długość odcinka: ' + B + ' − ' + A + ' = ' + (B - A) + '.', 'Jedna część: ' + (B - A) + ' : ' + n + '.', 'Od ' + A + ' przesuń się o ' + k + ' części.'), sol: ['(' + B + ' − ' + A + ') : ' + n + ' = ' + step, A + ' + ' + k + ' · ' + step + ' = ' + (A + k * step)], code: 'axis' });
  });
  // ===== BRYŁY =====
  add('surf_box', 6, (r) => { // 2025 z. 15
    const a = r.int(3, 7), b = a + 1, c = b + 1; const P = 2 * (a * b + b * c + a * c);
    return choice(r, 'Krawędzie prostopadłościanu wychodzące z jednego wierzchołka mają długości ' + a + ' cm, ' + b + ' cm i ' + c + ' cm. Pole powierzchni całkowitej tego prostopadłościanu jest równe', P + ' cm²', [P / 2 + ' cm²', a * b * c + ' cm²', (a * b + b * c + a * c) + 2 * c + ' cm²'], { hints: H('Prostopadłościan ma 6 ścian – po dwie jednakowe.', 'Pola ścian: ' + a + '·' + b + ', ' + b + '·' + c + ', ' + a + '·' + c + '.', 'Dodaj te trzy pola i pomnóż przez 2.'), sol: ['2 · (' + a * b + ' + ' + b * c + ' + ' + a * c + ') = ' + P + ' cm²'], code: 'surf' });
  });
  add('solids', 6, (r) => { // 2023 z. 9
    const n = r.int(5, 15); const v = n + 1;
    return choice(r, 'Ostrosłup ma ' + v + ' wierzchołków. Ile wierzchołków ma graniastosłup, którego podstawa jest taka sama jak podstawa tego ostrosłupa?', 2 * n, [2 * v, v + 1, 3 * n], { hints: H('Ostrosłup: wierzchołki podstawy + 1 wierzchołek u góry.', 'Podstawa ma ' + n + ' wierzchołków.', 'Graniastosłup ma dwie podstawy.'), sol: ['Podstawa: ' + v + ' − 1 = ' + n + ' wierzchołków', 'Graniastosłup: 2 · ' + n + ' = ' + 2 * n], code: 'concept' });
  });
  add('vol_box', 5, (r) => { // 2021 z. 14
    const P = r.pick([[1.5, 1.2, 1], [2, 1.5, 0.8], [1.2, 1, 0.5], [2, 1, 1.2]]); const fr0 = r.pick([[3, 4], [1, 2], [2, 3]]); const V = P[0] * P[1] * P[2], s = Math.round(V * fr0[0] / fr0[1] * 1000) / 1000;
    if (!Number.isFinite(s) || Math.round(s * 100) !== s * 100) return null;
    return choice(r, 'Skrzynia w kształcie prostopadłościanu ma wymiary ' + P.map(dz).join(' m × ') + ' m. Wsypano do niej piasek, który wypełnił ' + fr(fr0[0], fr0[1]) + ' jej pojemności. Ile metrów sześciennych piasku wsypano?', dz(s) + ' m³', [dz(Math.round(V * 1000) / 1000) + ' m³', dz(Math.round(s * 2 * 100) / 100) + ' m³', dz(Math.round((V - s) * 1000) / 1000) + ' m³'], { hints: H('Objętość skrzyni: długość · szerokość · wysokość.', 'V = ' + dz(V) + ' m³.', 'Policz ' + fr(fr0[0], fr0[1]) + ' z ' + dz(V) + '.'), sol: ['V = ' + dz(V) + ' m³', fr(fr0[0], fr0[1]) + ' · ' + dz(V) + ' = ' + dz(s) + ' m³'], code: 'vol' });
  });
  add('pyr_surf', 8, (r) => { // 2025 z. 21 – suma krawędzi (otwarte)
    const T = r.pick([[9, 12, 15], [6, 8, 10], [5, 12, 13], [12, 16, 20]]); // połowa podstawy, wysokość ściany, krawędź boczna
    const a = 2 * T[0], hs = T[1], kb = T[2], Pb = a * hs / 2; const sum = 4 * a + 4 * kb;
    return open('W ostrosłupie prawidłowym czworokątnym pole ściany bocznej jest równe ' + Pb + ' cm², a wysokość tej ściany ma ' + hs + ' cm. Oblicz sumę długości wszystkich krawędzi ostrosłupa (w cm).', sum, { hints: H('Ściana boczna to trójkąt: P = a · h : 2 → a = 2P : h.', 'Krawędź podstawy: ' + a + ' cm. Krawędź boczną policz z twierdzenia Pitagorasa.', 'Krawędź boczna: √(' + T[0] + sup(2) + ' + ' + hs + sup(2) + ').'), sol: ['a = 2 · ' + Pb + ' : ' + hs + ' = ' + a + ' cm', 'krawędź boczna = √(' + T[0] * T[0] + ' + ' + hs * hs + ') = ' + kb + ' cm', 'suma = 4 · ' + a + ' + 4 · ' + kb + ' = ' + sum + ' cm'], unknownCode: 'pyth' });
  });
  // ===== OBLICZENIA PRAKTYCZNE =====
  add('speed', 6, (r) => { // 2020 z. 5 – pociąg w tunelu
    const L = r.pick([100, 120, 150, 200]), T = r.pick([300, 350, 400, 500]), v = r.pick([10, 20, 25]); const t = (L + T) / v; if (!Number.isInteger(t)) return null;
    return choice(r, 'Pociąg o długości ' + L + ' m jedzie ze stałą prędkością ' + v + ' m/s przez tunel o długości ' + T + ' m. Ile sekund minie od chwili, gdy lokomotywa wjedzie do tunelu, do chwili, gdy ostatni wagon z niego wyjedzie?', t + ' s', [T / v + ' s', (T - L) / v + ' s', (L + T) / v + 5 + ' s'], { hints: H('Pociąg musi przejechać cały tunel i jeszcze swoją długość.', 'Droga: ' + T + ' + ' + L + ' = ' + (L + T) + ' m.', 't = s : v.'), sol: ['s = ' + (L + T) + ' m', 't = ' + (L + T) + ' : ' + v + ' = ' + t + ' s'], code: 'speed' });
  });
  add('speed', 6, (r) => { // 2022 z. 17 – km/h z minut (otwarte)
    const min = r.pick([12, 15, 20, 30]), v = r.pick([60, 72, 80, 90]); const s = v * min / 60; const h0 = r.int(7, 15), m0 = r.pick([5, 10, 20, 35, 40, 50]);
    const m1 = (m0 + min) % 60, h1 = h0 + Math.floor((m0 + min) / 60); const tt = (h, m) => h + ':' + String(m).padStart(2, '0');
    return open('Kierowca wyjechał o ' + tt(h0, m0) + ' i przejechał ' + dz(s) + ' km. Na miejscu był o ' + tt(h1, m1) + '. Z jaką średnią prędkością jechał? (w km/h)', v, { hints: H('Ile minut trwała jazda?', min + ' min = ' + fr(min, 60) + ' h.', 'v = s : t.'), sol: ['t = ' + min + ' min = ' + fr(min / U.gcd(min, 60), 60 / U.gcd(min, 60)) + ' h', 'v = ' + dz(s) + ' : ' + fr(min / U.gcd(min, 60), 60 / U.gcd(min, 60)) + ' = ' + v + ' km/h'], unknownCode: 'speed' });
  });
  add('time_calc', 4, (r) => { // 2024 z. 10 – opóźnienie pociągu
    const dh = r.int(1, 3), dm = r.int(10, 55), late = r.int(3, 12); const ah = r.int(13, 19), am = r.int(0, 59);
    const arr = ah * 60 + am, dep = arr - late - (dh * 60 + dm); const tt = (x) => Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0');
    return choice(r, 'Pociąg miał jechać ' + dh + ' h ' + dm + ' min. Przyjechał na stację końcową z ' + late + '-minutowym opóźnieniem o ' + tt(arr) + '. O której godzinie odjechał (punktualnie)?', tt(dep), [tt(dep + late), tt(dep - late), tt(dep + 60)], { hints: H('Opóźnienie wydłużyło podróż o ' + late + ' min.', 'Cała podróż trwała ' + dh + ' h ' + (dm + late) + ' min.', 'Odejmij ten czas od ' + tt(arr) + '.'), sol: ['Podróż: ' + dh + ' h ' + dm + ' min + ' + late + ' min', tt(arr) + ' − ' + dh + ' h ' + (dm + late) + ' min = ' + tt(dep)], code: 'time' });
  });

  // ===== DODATKOWE (kalendarz, obwody, koła, kombinatoryka, mediana) =====
  add('time_calc', 4, (r) => { // 2019 z. 1 / 2020 z. 19 – kalendarz
    const M = [['marca', 31], ['kwietnia', 30], ['maja', 31], ['października', 31], ['listopada', 30]]; const mi = r.int(0, 3); const d1 = r.int(10, 28), d2 = r.int(2, 15);
    const days = M[mi][1] - d1 + d2; const nm2 = mi === 3 ? 'listopada' : M[mi + 1][0];
    return choice(r, 'Wycieczka zaczęła się ' + d1 + ' ' + M[mi][0] + ' rano, a skończyła ' + d2 + ' ' + nm2 + ' wieczorem. Ile dni trwała (licząc pierwszy i ostatni dzień)?', days + 1, [days, days + 2, d2 + (30 - d1) + 1 === days + 1 ? days - 1 : d2 + (30 - d1) + 1], { hints: H('Ile dni ma ' + (M[mi][0] === 'marca' ? 'marzec' : M[mi][0] === 'kwietnia' ? 'kwiecień' : M[mi][0] === 'maja' ? 'maj' : 'październik') + '? ' + M[mi][1] + '.', 'Od ' + d1 + ' do ' + M[mi][1] + ' włącznie: ' + (M[mi][1] - d1 + 1) + ' dni.', 'Dodaj dni z następnego miesiąca: ' + d2 + '.'), sol: [(M[mi][1] - d1 + 1) + ' + ' + d2 + ' = ' + (days + 1) + ' dni'], code: 'time' });
  });
  add('perim', 4, (r) => { // 2019 z. 10 – kwadrat rozcięty na dwa prostokąty i ułożony inaczej
    const a = r.pick([4, 6, 8, 10, 12]); const t1 = r.chance(0.5), t2 = r.chance(0.5);
    return pf('Kwadrat o boku ' + a + ' cm rozcięto na dwa jednakowe prostokąty. Następnie ułożono je jeden za drugim (krótszymi bokami do siebie), tak że powstał jeden długi prostokąt.', [['Pole nowego prostokąta jest równe ' + (t1 ? a * a : a * a / 2) + ' cm' + sup(2) + '.', t1], ['Obwód nowego prostokąta jest równy ' + (t2 ? 5 * a : 4 * a) + ' cm.', t2]], { hints: H('Rozcinanie i przekładanie nie zmienia pola.', 'Każdy prostokąt ma wymiary ' + a + ' cm × ' + a / 2 + ' cm.', 'Nowy prostokąt: ' + 2 * a + ' cm × ' + a / 2 + ' cm.'), sol: ['Pole: ' + a * a + ' cm²', 'Obwód: 2 · (' + 2 * a + ' + ' + a / 2 + ') = ' + 5 * a + ' cm'], code: 'perim' });
  });
  add('pyth_special', 7, (r) => { // przekątna kwadratu, wysokość trójkąta
    const a = r.int(3, 9); const t1 = r.chance(0.5), t2 = r.chance(0.5);
    return pf('Dany jest kwadrat o boku ' + a + ' cm.', [['Przekątna tego kwadratu ma długość ' + (t1 ? a + '√2' : a + '√3') + ' cm.', t1], ['Przekątna jest dłuższa niż ' + (t2 ? a + 1 : 2 * a) + ' cm.', t2 ? a * Math.SQRT2 > a + 1 : false]], { hints: H('Przekątna dzieli kwadrat na dwa trójkąty prostokątne.', 'd = a√2.', '√2 ≈ 1,41.'), sol: ['d = ' + a + '√2 ≈ ' + dz(Math.round(a * Math.SQRT2 * 100) / 100) + ' cm'], code: 'pyth' });
  });
  add('combin', 8, (r) => { // 2020 z. 17 – zliczanie
    const D = r.pick([[1, 2, 3, 4], [2, 3, 5, 7], [1, 3, 5, 7, 9], [0, 1, 2, 3]]); const noRep = r.chance(0.6); const n = D.length, z = D.includes(0);
    const cnt = noRep ? (z ? (n - 1) * (n - 1) : n * (n - 1)) : (z ? (n - 1) * n : n * n);
    return choice(r, 'Ile jest liczb dwucyfrowych, które można zapisać za pomocą cyfr ' + D.join(', ') + (noRep ? ', jeśli cyfry nie mogą się powtarzać' : ', jeśli cyfry mogą się powtarzać') + '?', cnt, [n * n, n * (n - 1), (n - 1) * (n - 1), n + n, (n - 1) * n].filter(x => x !== cnt), { hints: H('Najpierw wybierz cyfrę dziesiątek, potem cyfrę jedności.', z ? 'Zero nie może stać na początku liczby.' : 'Ile cyfr możesz postawić na pierwszym miejscu?', noRep ? 'Na drugim miejscu nie może stać ta sama cyfra.' : 'Na drugim miejscu może stać każda z cyfr.'), sol: ['Liczba możliwości = (cyfry dziesiątek) · (cyfry jedności) = ' + cnt], code: 'count' });
  });
  add('circle_len', 8, (r) => { // obwód koła – A–D z π
    const d = r.pick([4, 6, 8, 10, 12, 14]);
    return choice(r, 'Średnica koła ma ' + d + ' cm. Obwód tego koła jest równy', d + 'π cm', [(d / 2) + 'π cm', 2 * d + 'π cm', (d * d / 4) + 'π cm'], { hints: H('Obwód koła: L = 2πr = πd.', 'Promień to połowa średnicy: ' + d / 2 + ' cm.', 'πr² to pole, nie obwód.'), sol: ['L = π · ' + d + ' = ' + d + 'π cm'], code: 'circle' });
  });
  add('median', 8, (r) => { // mediana i średnia – P/F
    const v = Array.from({ length: 5 }, () => r.int(2, 9)); const s0 = v.slice().sort((a, b) => a - b); const med = s0[2], mean = v.reduce((a, b) => a + b, 0) / 5;
    const t1 = r.chance(0.5), t2 = r.chance(0.5);
    return pf('Uczniowie podali, ile książek przeczytali w wakacje: ' + v.join(', ') + '.', [['Mediana tych danych jest równa ' + (t1 ? med : med === v[2] ? med + 1 : v[2]) + '.', t1], ['Średnia arytmetyczna tych danych jest ' + (t2 ? (mean > med ? 'większa' : mean < med ? 'mniejsza' : 'równa') : (mean > med ? 'mniejsza' : 'większa')) + (t2 && mean === med ? ' medianie.' : ' od mediany.'), t2]], { hints: H('Mediana: uporządkuj liczby i weź środkową.', 'Po uporządkowaniu: ' + s0.join(', ') + '.', 'Średnia: suma : 5 = ' + dz(mean) + '.'), sol: ['Uporządkowane: ' + s0.join(', ') + ' → mediana ' + med, 'Średnia: ' + dz(mean)], code: 'stat' });
  });

  // ---------- działy egzaminu (jak w omówieniach CKE) ----------
  const CAT = {
    'Liczby i działania': ['nat_div_rem', 'nat_round', 'div_rules', 'nwd', 'nww', 'fr_add_diff', 'fr_compare', 'rat_ops', 'dec_mul', 'nat_axis', 'combin'],
    'Procenty i proporcjonalność': ['pct_of', 'pct_change', 'pct_what', 'scale', 'direct_prop', 'prop_div'],
    'Potęgi i pierwiastki': ['pow_rules', 'pow_sci', 'root', 'root_ops'],
    'Wyrażenia algebraiczne i równania': ['alg_write', 'alg_mul', 'formula', 'eq_word'],
    'Statystyka i prawdopodobieństwo': ['mean', 'prob_basic', 'prob', 'data_read', 'median'],
    'Geometria płaska': ['ang_triangle', 'quads', 'pyth', 'pyth_special', 'area_trap', 'coord', 'coord_seg', 'perim', 'circle_len'],
    'Bryły': ['surf_box', 'solids', 'vol_box', 'pyr_surf', 'prism_vol', 'pyr_vol'],
    'Obliczenia praktyczne': ['speed', 'time_calc', 'word_multi', 'pct_whole', 'proportion']
  };
  const catOf = (sk) => Object.keys(CAT).find(c => CAT[c].includes(sk)) || 'Inne';
  // ile zadań zamkniętych z każdego działu (razem 15 – jak w arkuszu CKE)
  const PLAN = [['Liczby i działania', 3], ['Procenty i proporcjonalność', 2], ['Potęgi i pierwiastki', 2], ['Wyrażenia algebraiczne i równania', 2], ['Statystyka i prawdopodobieństwo', 2], ['Geometria płaska', 3], ['Bryły', 1]];
  const OPEN = ['eq_word', 'pyth', 'pyr_surf', 'speed', 'pct_whole', 'prism_vol', 'pyr_vol', 'area_trap', 'proportion', 'pct_change'];
  // próbny egzamin: 15 zadań zamkniętych (1 pkt) + 6 otwartych (2–3 pkt) = 30 pkt; materiał do klasy ucznia
  function examSpecs(grade, rnd) {
    const R = rnd || Math.random; const pick = (a) => a[Math.floor(R() * a.length)];
    const E = MP.engine, g = grade || MP.grade || 8; const old = MP.grade; MP.grade = g;
    const avail = Object.keys(G).filter(sk => G[sk].some(x => g >= x.minG));
    const closed = [], used = {};
    const tryClosed = (pool) => {
      for (let k = 0; k < 40; k++) { const sk = pick(pool); if ((used[sk] || 0) >= 1 && k < 30) continue; const spec = { kind: 'item', skill: sk, d: 2, type: 'e8', th: 'szkola', seed: Math.floor(R() * 2 ** 31), pts: 1, cat: catOf(sk) };
        let it; try { it = E.buildItem(spec); } catch (e) { it = null; } if (!it || !it.e8 || it.type === 'input') continue; used[sk] = (used[sk] || 0) + 1; return spec; }
      return null;
    };
    PLAN.forEach(([c, n]) => { const pool = avail.filter(sk => CAT[c].includes(sk)); for (let i = 0; i < n; i++) { const sp = pool.length && tryClosed(pool); if (sp) closed.push(sp); } });
    while (closed.length < 15) { const sp = tryClosed(avail); if (!sp) break; closed.push(sp); }
    const opens = []; const PTS = [2, 2, 2, 3, 3, 3];
    const openPool = OPEN.filter(sk => MP.SK[sk] && ((G[sk] && G[sk].some(x => g >= x.minG)) || (MP.SK[sk].grade && MP.SK[sk].grade <= g && !MP.SK[sk].planned)));
    for (let k = 0; k < 80 && opens.length < 6; k++) {
      const sk = pick(openPool); if (opens.some(o => o.skill === sk) && k < 60) continue;
      const viaE8 = G[sk] && R() < 0.6; const spec = { kind: 'item', skill: sk, d: 3, type: viaE8 ? 'e8' : 'input', th: 'szkola', seed: Math.floor(R() * 2 ** 31), pts: PTS[opens.length], cat: catOf(sk), open: true };
      let it; try { it = E.buildItem(spec); } catch (e) { it = null; } if (!it || it.type !== 'input') continue; opens.push(spec);
    }
    MP.grade = old;
    // jak na egzaminie: najpierw zadania zamknięte (przemieszane działy), potem otwarte
    const sh = closed.map(x => [R(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    return sh.concat(opens);
  }

  // ---------- rejestr ----------
  MP.E8 = {
    has(skill, grade) { return !!(G[skill] && G[skill].some(g => (grade || MP.grade || 0) >= g.minG)); },
    skills() { return Object.keys(G); },
    count() { return Object.values(G).reduce((a, l) => a + l.length, 0); },
    build(r, skill, d) {
      const L = (G[skill] || []).filter(g => (MP.grade || 0) >= g.minG); if (!L.length) return null;
      for (let k = 0; k < 6; k++) { const g = r.pick(L); let it = null; try { it = g.fn(r); } catch (e) { it = null; } if (it) { it.e8 = true; it.hints = it.hints || ['Przeczytaj uważnie treść.', 'Zapisz dane.', 'Policz krok po kroku.']; it.sol = it.sol || []; return it; } }
      return null;
    },
    _gens: G, CAT, catOf, examSpecs
  };
})(MP);
