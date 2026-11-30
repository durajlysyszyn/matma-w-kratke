/* themes.js — zainteresowania ucznia. Każdy motyw dostarcza treści do zadań tekstowych;
   liczby i klucz odpowiedzi liczą generatory (matematyka się nie zmienia, zmienia się tylko kontekst).
   Pola: items [mianownik, biernik, cena w groszach], grp(a,b) – odp. w górę, per(a,b) – odp. w dół,
   nwd(a,b), nww(a,b), part(n,x) – odp. (n−x)/n, pieces(b,fx,fy), amt {u, sum, rest}, route(N,fs) → {t,u},
   mover [[kto, czasownik, prędkości, rodzaj]], count(n), chart {t,l,one,more,all}. */
var MP = (typeof window !== 'undefined' ? window : globalThis).MP;
(function (MP) {
  const p = MP.util.pl;
  const os = (n) => n + ' ' + p(n, 'osoba', 'osoby', 'osób');
  const few = (n) => p(n, 0, 1, 0) === 1;
  const V = (n, sg, pl) => few(n) ? pl : sg; // zgoda czasownika z liczebnikiem (np. jedzie 5 osób / jadą 3 osoby)
  const T = {};
  const add = (o) => { T[o.id] = o; };

  add({ id: 'szkola', k2t: ['naklejkę', 'naklejki', 'naklejek'], name: 'Szkoła i codzienność', ico: '🎒', hidden: true,
    items: [['zeszyt', 'zeszyt', 350], ['długopis', 'długopis', 280], ['cyrkiel', 'cyrkiel', 1290], ['blok rysunkowy', 'blok rysunkowy', 475], ['gumka', 'gumkę', 150], ['linijka', 'linijkę', 320]],
    grp: (a, b) => 'Na wycieczkę ' + V(a, 'jedzie', 'jadą') + ' ' + os(a) + '. Do jednego busa wsiada ' + os(b) + '. Ile busów trzeba zamówić, żeby pojechali wszyscy?',
    per: (a, b) => 'Pani ma ' + a + ' ' + p(a, 'cukierek', 'cukierki', 'cukierków') + ' i daje każdemu dziecku po ' + b + '. Ile dzieci dostanie pełną porcję?',
    nwd: (a, b) => 'Florystka ma ' + a + ' ' + p(a, 'różę', 'róże', 'róż') + ' i ' + b + ' ' + p(b, 'tulipan', 'tulipany', 'tulipanów') + '. Chce zrobić jak najwięcej jednakowych bukietów, wykorzystując wszystkie kwiaty. Ile bukietów zrobi?',
    nww: (a, b) => 'Autobus linii A odjeżdża z przystanku co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a linii B co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. O 8:00 odjechały razem. Po ilu minutach znów odjadą razem?',
    part: (n, x) => 'W szkolnym chórze ' + V(n, 'śpiewa', 'śpiewają') + ' ' + os(n) + ', w tym ' + x + ' ' + p(x, 'dziewczynka', 'dziewczynki', 'dziewczynek') + '. Jaką częścią chóru są chłopcy?',
    pieces: (b, fx, fy) => 'Pizzę pokrojono na ' + b + ' równych kawałków. Ania zjadła ' + fx + ' pizzy, a Tomek ' + fy + ' pizzy. Jaka część pizzy została?',
    amt: { u: 'kg', sum: (x, y) => 'Do ciasta potrzeba ' + x + ' kg mąki pszennej i ' + y + ' kg mąki żytniej. Ile mąki potrzeba razem?', rest: (x, y) => 'Do ciasta potrzeba ' + x + ' kg mąki. Mama ma już ' + y + ' kg. Ile mąki musi jeszcze dokupić?' },
    route: (N, f) => ({ t: 'Do przejechania jest ' + N + ' km. Rodzina przejechała już ' + f + ' trasy. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Rowerzysta', 'jechał', [12, 15, 18, 20], 'm'], ['Samochód', 'jechał', [50, 60, 70, 80, 90], 'm'], ['Biegaczka', 'biegła', [8, 10, 12], 'f']],
    count: (n) => 'Na koncercie szkolnym w hali ' + V(n, 'było', 'były') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile książek przeczytali uczniowie 6b w kolejnych miesiącach.', l: ['IX', 'X', 'XI', 'XII', 'I'], one: (a) => 'Ile książek przeczytali w miesiącu ' + a + '?', more: (a, b) => 'O ile więcej książek przeczytali w miesiącu ' + a + ' niż w miesiącu ' + b + '?', all: 'Ile książek przeczytali razem?' } });

  add({ id: 'kosmos', k2t: ['naklejkę z rakietą', 'naklejki z rakietami', 'naklejek z rakietami'], name: 'Misje kosmiczne', ico: '🚀',
    items: [['model rakiety', 'model rakiety', 4590], ['naszywka misji', 'naszywkę misji', 1250], ['jedzenie astronautów', 'jedzenie astronautów', 1890], ['mapa nieba', 'mapę nieba', 790], ['latarka czołowa', 'latarkę czołową', 2350], ['bilet do planetarium', 'bilet do planetarium', 2800]],
    grp: (a, b) => 'Na obóz kosmiczny leci ' + a + ' ' + p(a, 'kandydat', 'kandydatów', 'kandydatów') + ' na astronautów. Do jednego symulatora lotu wchodzi ' + os(b) + '. Ile tur w symulatorze trzeba zaplanować, żeby każdy mógł polecieć?',
    per: (a, b) => 'Na pokład stacji kosmicznej zabrano ' + a + ' ' + p(a, 'porcję', 'porcje', 'porcji') + ' jedzenia. Każdy astronauta dostaje ' + b + ' porcji na cały lot. Ilu astronautów dostanie pełny przydział?',
    nwd: (a, b) => 'W magazynie misji ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'bateria', 'baterie', 'baterii') + ' i ' + b + ' ' + p(b, 'filtr', 'filtry', 'filtrów') + ' powietrza. Trzeba spakować je do jak największej liczby jednakowych zestawów, zużywając wszystko. Ile będzie zestawów?',
    nww: (a, b) => 'Satelita A przelatuje nad stacją naziemną co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a satelita B co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Teraz oba są nad nią jednocześnie. Po ilu minutach znów będą razem nad stacją?',
    part: (n, x) => 'W załodze stacji kosmicznej ' + V(n, 'pracuje', 'pracują') + ' ' + os(n) + ', w tym ' + x + ' ' + p(x, 'inżynier', 'inżynierów', 'inżynierów') + '. Pozostali to naukowcy. Jaką częścią załogi są naukowcy?',
    pieces: (b, fx, fy) => 'Zbiornik paliwa rakiety podzielono na ' + b + ' równych sekcji. Pierwszy stopień zużył ' + fx + ' paliwa, a drugi ' + fy + ' paliwa. Jaka część paliwa została?',
    amt: { u: 't', sum: (x, y) => 'Rakieta zabiera satelitę o masie ' + x + ' t i zapasy o masie ' + y + ' t. Ile ton ładunku zabiera razem?', rest: (x, y) => 'Rakieta może zabrać ' + x + ' t ładunku. Satelita waży ' + y + ' t. Ile ton zapasów można jeszcze dołożyć?' },
    route: (N, f) => ({ t: 'Łazik na Marsie ma do przejechania ' + N + ' m do krateru. Pokonał już ' + f + ' tej drogi. Ile metrów mu zostało?', u: 'm' }),
    mover: [['Samolot z częściami rakiety', 'leciał', [500, 600, 800], 'm'], ['Ciężarówka z modułem stacji', 'jechała', [40, 50, 60], 'f'], ['Pociąg z kosmodromu', 'jechał', [80, 100, 120], 'm']],
    count: (n) => 'Start rakiety na żywo ' + V(n, 'oglądało w internecie', 'oglądały w internecie') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile dni trwały misje różnych załóg na stacji kosmicznej.', l: ['Orion', 'Wega', 'Lira', 'Atlas'], one: (a) => 'Ile dni trwała misja załogi ' + a + '?', more: (a, b) => 'O ile dni dłużej trwała misja załogi ' + a + ' niż załogi ' + b + '?', all: 'Ile dni trwały wszystkie misje razem?' } });

  add({ id: 'ryby', k2t: ['robaka na przynętę', 'robaki na przynętę', 'robaków na przynętę'], name: 'Wędkarstwo', ico: '🎣',
    items: [['spławik', 'spławik', 450], ['żyłka', 'żyłkę', 1890], ['pudełko haczyków', 'pudełko haczyków', 790], ['zanęta', 'zanętę', 1250], ['podbierak', 'podbierak', 3990], ['kołowrotek', 'kołowrotek', 8950]],
    grp: (a, b) => 'Na zawody wędkarskie ' + V(a, 'przyjechało', 'przyjechały') + ' ' + os(a) + '. Na jednym pomoście mieści się ' + os(b) + '. Ile pomostów trzeba przygotować, żeby każdy miał miejsce?',
    per: (a, b) => 'Wędkarz ma ' + a + ' ' + p(a, 'robaka', 'robaki', 'robaków') + ' na przynętę i na jedną zasiadkę zabiera ' + b + '. Na ile pełnych zasiadek mu wystarczy?',
    nwd: (a, b) => 'W sklepie wędkarskim ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'spławik', 'spławiki', 'spławików') + ' i ' + b + ' ' + p(b, 'ciężarek', 'ciężarki', 'ciężarków') + '. Sprzedawca chce z nich zrobić jak najwięcej jednakowych zestawów, wykorzystując wszystko. Ile zestawów zrobi?',
    nww: (a, b) => 'Na jeziorze Kuba sprawdza swoją wędkę co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a tata swoją co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Właśnie sprawdzili razem. Po ilu minutach znów zrobią to w tej samej chwili?',
    part: (n, x) => 'Podczas zawodów złowiono ' + n + ' ' + p(n, 'rybę', 'ryby', 'ryb') + ', w tym ' + x + ' ' + p(x, 'okonia', 'okonie', 'okoni') + '. Pozostałe to płocie. Jaką częścią wszystkich ryb są płocie?',
    pieces: (b, fx, fy) => 'Puszkę zanęty podzielono na ' + b + ' równych porcji. Rano zużyto ' + fx + ' puszki, a po południu ' + fy + ' puszki. Jaka część zanęty została?',
    amt: { u: 'kg', sum: (x, y) => 'Ola złowiła szczupaka ważącego ' + x + ' kg i karpia ważącego ' + y + ' kg. Ile ważą obie ryby razem?', rest: (x, y) => 'Rekord łowiska to sum ważący ' + x + ' kg. Złowiony dziś sum waży ' + y + ' kg. Ilu kilogramów zabrakło do rekordu?' },
    route: (N, f) => ({ t: 'Ścieżka wokół jeziora ma ' + N + ' m. Wędkarze przeszli już ' + f + ' ścieżki, szukając dobrego miejsca. Ile metrów jeszcze im zostało?', u: 'm' }),
    mover: [['Łódź wędkarska', 'płynęła', [8, 10, 12, 15], 'f'], ['Kajak', 'płynął', [4, 5, 6], 'm'], ['Rowerzysta z wędkami', 'jechał', [12, 15, 18], 'm']],
    count: (n) => 'Do jeziora wpuszczono w tym roku ' + n + ' ' + p(n, 'narybek', 'narybki', 'narybków') + ' pstrąga.',
    chart: { t: 'Diagram pokazuje, ile ryb złowili uczestnicy zawodów.', l: ['Ola', 'Kuba', 'Igor', 'Zosia'], one: (a) => 'Ile ryb złowił(a) ' + a + '?', more: (a, b) => 'O ile więcej ryb złowił(a) ' + a + ' niż ' + b + '?', all: 'Ile ryb złowili wszyscy razem?' } });

  add({ id: 'tornada', k2t: ['kroplę deszczu', 'krople deszczu', 'kropli deszczu'], name: 'Tornada i burze', ico: '🌪️',
    items: [['wiatromierz', 'wiatromierz', 3490], ['deszczomierz', 'deszczomierz', 1590], ['krótkofalówka', 'krótkofalówkę', 5990], ['latarka burzowa', 'latarkę burzową', 2490], ['atlas chmur', 'atlas chmur', 3290], ['termometr', 'termometr', 990]],
    grp: (a, b) => 'Na wyprawę łowców burz ' + V(a, 'zapisało się', 'zapisały się') + ' ' + os(a) + '. Do jednego terenowego auta wsiada ' + os(b) + '. Ile aut potrzeba, żeby pojechali wszyscy?',
    per: (a, b) => 'Stacja pogodowa ma ' + a + ' ' + p(a, 'balon', 'balony', 'balonów') + ' do pomiarów pogody. Każdego dnia wypuszcza ' + b + '. Na ile pełnych dni wystarczy balonów?',
    nwd: (a, b) => 'Naukowcy mają ' + a + ' ' + p(a, 'czujnik', 'czujniki', 'czujników') + ' wiatru i ' + b + ' ' + p(b, 'czujnik', 'czujniki', 'czujników') + ' ciśnienia. Chcą zbudować jak najwięcej jednakowych stacji pomiarowych, wykorzystując wszystkie czujniki. Ile stacji zbudują?',
    nww: (a, b) => 'Radar A wysyła pomiar co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a radar B co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Właśnie wysłały pomiar razem. Po ilu minutach znów zrobią to jednocześnie?',
    part: (n, x) => 'W ciągu roku zaobserwowano w regionie ' + n + ' ' + p(n, 'burzę', 'burze', 'burz') + ', w tym ' + x + ' z gradem. Jaką częścią wszystkich burz były burze bez gradu?',
    pieces: (b, fx, fy) => 'Dzień obserwacji podzielono na ' + b + ' równych części. Przez ' + fx + ' dnia padał deszcz, a przez ' + fy + ' dnia wiał silny wiatr (w innym czasie). Przez jaką część dnia była spokojna pogoda?',
    amt: { u: 'cm', sum: (x, y) => 'W poniedziałek spadło ' + x + ' cm deszczu, a we wtorek ' + y + ' cm. Ile centymetrów deszczu spadło razem?', rest: (x, y) => 'Rzeka wyleje, gdy poziom wody wzrośnie o ' + x + ' m. Na razie wzrósł o ' + y + ' m. O ile metrów jeszcze może wzrosnąć, zanim wyleje?' },
    route: (N, f) => ({ t: 'Tornado przeszło trasę długości ' + N + ' km. Łowcy burz jechali za nim przez ' + f + ' tej trasy. Ilu kilometrów trasy tornada nie widzieli?', u: 'km' }),
    mover: [['Tornado', 'przesuwało się', [30, 40, 50, 60], 'n'], ['Front burzowy', 'przesuwał się', [20, 30, 40], 'm'], ['Samochód łowców burz', 'jechał', [60, 70, 80], 'm']],
    count: (n) => 'W ciągu jednej burzy czujniki zarejestrowały ' + n + ' ' + p(n, 'piorun', 'pioruny', 'piorunów') + '.',
    chart: { t: 'Diagram pokazuje liczbę dni burzowych w kolejnych miesiącach.', l: ['V', 'VI', 'VII', 'VIII', 'IX'], one: (a) => 'Ile dni burzowych było w miesiącu ' + a + '?', more: (a, b) => 'O ile więcej dni burzowych było w miesiącu ' + a + ' niż w miesiącu ' + b + '?', all: 'Ile dni burzowych było razem?' } });

  add({ id: 'pilka', k2t: ['karteczkę z piłkarzem', 'karteczki z piłkarzami', 'karteczek z piłkarzami'], name: 'Piłka nożna', ico: '⚽',
    items: [['piłka', 'piłkę', 8990], ['para getr', 'parę getrów', 2490], ['ochraniacze', 'ochraniacze', 3590], ['koszulka klubowa', 'koszulkę klubową', 15990], ['bilet na mecz', 'bilet na mecz', 4500], ['bidon', 'bidon', 1290]],
    grp: (a, b) => 'Na turniej przyjechało ' + a + ' ' + p(a, 'zawodnik', 'zawodników', 'zawodników') + '. W jednej szatni mieści się ' + os(b) + '. Ile szatni potrzeba?',
    per: (a, b) => 'Trener ma ' + a + ' ' + p(a, 'pachołek', 'pachołki', 'pachołków') + ' i na jedno ćwiczenie ustawia ' + b + '. Ile pełnych stanowisk ćwiczeń przygotuje?',
    nwd: (a, b) => 'Klub ma ' + a + ' ' + p(a, 'piłkę', 'piłki', 'piłek') + ' i ' + b + ' ' + p(b, 'znacznik', 'znaczniki', 'znaczników') + '. Trener chce je podzielić na jak najwięcej jednakowych zestawów treningowych, używając wszystkiego. Ile zestawów zrobi?',
    nww: (a, b) => 'Na boisku drużyna A ma przerwę na picie co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a drużyna B co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Na początku treningu piją razem. Po ilu minutach znów będą miały przerwę w tej samej chwili?',
    part: (n, x) => 'W sezonie drużyna rozegrała ' + n + ' ' + p(n, 'mecz', 'mecze', 'meczów') + ', z czego ' + x + ' wygrała. Jaką częścią wszystkich meczów były mecze niewygrane?',
    pieces: (b, fx, fy) => 'Mecz podzielono na ' + b + ' równych odcinków czasu. Przez ' + fx + ' meczu przy piłce była drużyna A, a przez ' + fy + ' meczu drużyna B. Przez jaką część meczu piłka była poza grą?',
    amt: { u: 'km', sum: (x, y) => 'Pomocnik przebiegł w pierwszej połowie ' + x + ' km, a w drugiej ' + y + ' km. Ile kilometrów przebiegł w całym meczu?', rest: (x, y) => 'Celem na trening jest ' + x + ' km biegu. Bramkarz przebiegł już ' + y + ' km. Ile kilometrów mu zostało?' },
    route: (N, f) => ({ t: 'Autokar z kibicami ma do przejechania ' + N + ' km na stadion. Przejechał już ' + f + ' trasy. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Autokar z drużyną', 'jechał', [60, 70, 80, 90], 'm'], ['Napastnik', 'biegł', [18, 24, 30], 'm'], ['Pociąg z kibicami', 'jechał', [80, 100, 120], 'm']],
    count: (n) => 'Na meczu reprezentacji na stadionie było ' + n + ' ' + p(n, 'kibic', 'kibiców', 'kibiców') + '.',
    chart: { t: 'Diagram pokazuje liczbę goli strzelonych przez drużyny w turnieju.', l: ['Orły', 'Lwy', 'Rysie', 'Żubry'], one: (a) => 'Ile goli strzeliła drużyna ' + a + '?', more: (a, b) => 'O ile więcej goli strzeliła drużyna ' + a + ' niż drużyna ' + b + '?', all: 'Ile goli strzeliły wszystkie drużyny razem?' } });

  add({ id: 'samoloty', k2t: ['papierowy samolot', 'papierowe samoloty', 'papierowych samolotów'], name: 'Samoloty i lotnictwo', ico: '✈️',
    items: [['model samolotu', 'model samolotu', 6990], ['mapa lotnicza', 'mapę lotniczą', 2490], ['słuchawki pilota', 'słuchawki pilota', 12990], ['bilet na pokaz lotniczy', 'bilet na pokaz lotniczy', 3500], ['szybowiec z balsy', 'szybowiec z balsy', 1590], ['plakat myśliwca', 'plakat myśliwca', 890]],
    grp: (a, b) => 'Na lot widokowy ' + V(a, 'zapisało się', 'zapisały się') + ' ' + os(a) + '. Do małego samolotu wsiada ' + os(b) + '. Ile lotów trzeba wykonać, żeby polecieli wszyscy?',
    per: (a, b) => 'Na pokład zabrano ' + a + ' ' + p(a, 'kanapkę', 'kanapki', 'kanapek') + '. Każdy pasażer dostaje ' + b + '. Ilu pasażerów dostanie pełną porcję?',
    nwd: (a, b) => 'Na lotnisku ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'walizka', 'walizki', 'walizek') + ' i ' + b + ' ' + p(b, 'plecak', 'plecaki', 'plecaków') + '. Trzeba je rozdzielić na jak najwięcej jednakowych wózków bagażowych, zabierając wszystko. Ile będzie wózków?',
    nww: (a, b) => 'Z lotniska samolot do Gdańska startuje co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a do Krakowa co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. O 6:00 wystartowały jednocześnie. Po ilu minutach znów wystartują w tej samej chwili?',
    part: (n, x) => 'Samolot ma ' + n + ' ' + p(n, 'miejsce', 'miejsca', 'miejsc') + ', z czego ' + x + ' to miejsca przy oknie. Jaką częścią wszystkich miejsc są miejsca, które nie są przy oknie?',
    pieces: (b, fx, fy) => 'Lot podzielono na ' + b + ' równych odcinków. Przez ' + fx + ' lotu samolot się wznosił, a przez ' + fy + ' lotu zniżał. Przez jaką część lotu leciał na stałej wysokości?',
    amt: { u: 'h', sum: (x, y) => 'Lot do Rzymu trwa ' + x + ' h, a z Rzymu do Aten ' + y + ' h. Ile godzin trwają oba loty razem?', rest: (x, y) => 'Lot trwa ' + x + ' h. Minęło już ' + y + ' h. Ile godzin lotu zostało?' },
    route: (N, f) => ({ t: 'Samolot leci na trasie długości ' + N + ' km. Pokonał już ' + f + ' trasy. Ile kilometrów zostało do lądowania?', u: 'km' }),
    mover: [['Samolot pasażerski', 'leciał', [600, 700, 800, 900], 'm'], ['Szybowiec', 'leciał', [60, 80, 90], 'm'], ['Śmigłowiec ratunkowy', 'leciał', [180, 200, 240], 'm']],
    count: (n) => 'W ciągu jednego dnia przez lotnisko ' + V(n, 'przeszło', 'przeszły') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile samolotów wylądowało na lotnisku w kolejnych godzinach.', l: ['6:00', '7:00', '8:00', '9:00', '10:00'], one: (a) => 'Ile samolotów wylądowało o godzinie ' + a + '?', more: (a, b) => 'O ile więcej samolotów wylądowało o ' + a + ' niż o ' + b + '?', all: 'Ile samolotów wylądowało razem?' } });

  add({ id: 'gry', k2t: ['monetę w grze', 'monety w grze', 'monet w grze'], name: 'Gry komputerowe', ico: '🎮',
    items: [['gra na konsolę', 'grę na konsolę', 15990], ['pad', 'pad', 24990], ['słuchawki', 'słuchawki', 8990], ['podkładka pod mysz', 'podkładkę pod mysz', 2990], ['karta podarunkowa', 'kartę podarunkową', 5000], ['figurka bohatera', 'figurkę bohatera', 3490]],
    grp: (a, b) => 'Na turniej e-sportowy zapisało się ' + a + ' ' + p(a, 'gracz', 'graczy', 'graczy') + '. Na jednym serwerze gra ' + b + ' ' + p(b, 'gracz', 'graczy', 'graczy') + '. Ile serwerów trzeba uruchomić, żeby zagrali wszyscy?',
    per: (a, b) => 'Masz ' + a + ' ' + p(a, 'monetę', 'monety', 'monet') + ' w grze. Jedna mikstura kosztuje ' + b + ' ' + p(b, 'monetę', 'monety', 'monet') + '. Ile mikstur możesz kupić?',
    nwd: (a, b) => 'W skrzyni ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'kryształ', 'kryształy', 'kryształów') + ' i ' + b + ' ' + p(b, 'złoty klucz', 'złote klucze', 'złotych kluczy') + '. Drużyna chce je podzielić na jak najwięcej jednakowych łupów, rozdając wszystko. Ile będzie łupów?',
    nww: (a, b) => 'W grze smok pojawia się co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a skrzynia ze skarbem co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Na starcie pojawiły się razem. Po ilu minutach znów pojawią się jednocześnie?',
    part: (n, x) => 'W gildii jest ' + n + ' ' + p(n, 'gracz', 'graczy', 'graczy') + ', z czego ' + x + ' gra magami. Pozostali grają wojownikami. Jaką częścią gildii są wojownicy?',
    pieces: (b, fx, fy) => 'Pasek życia bohatera ma ' + b + ' równych kratek. Goblin zabrał ' + fx + ' paska, a pułapka ' + fy + ' paska. Jaka część paska życia została?',
    amt: { u: 'h', sum: (x, y) => 'W sobotę grasz ' + x + ' h, a w niedzielę ' + y + ' h. Ile godzin grasz przez cały weekend?', rest: (x, y) => 'Przejście poziomu zajmuje średnio ' + x + ' h. Grasz już ' + y + ' h. Ile godzin jeszcze zostało?' },
    route: (N, f) => ({ t: 'Pobieranie aktualizacji ma ' + N + ' MB. Pobrało się już ' + f + ' pliku. Ile megabajtów zostało do pobrania?', u: 'MB' }),
    mover: [['Bohater na wierzchowcu', 'jechał', [20, 30, 40], 'm'], ['Statek w grze', 'płynął', [15, 20, 25], 'm'], ['Bolid w grze wyścigowej', 'jechał', [180, 200, 240], 'm']],
    count: (n) => 'Premierę nowej gry w pierwszy dzień kupiło ' + n + ' ' + p(n, 'gracz', 'graczy', 'graczy') + '.',
    chart: { t: 'Diagram pokazuje, ile punktów zdobyli gracze w rundzie.', l: ['Max', 'Lena', 'Tymek', 'Hania'], one: (a) => 'Ile punktów zdobył(a) ' + a + '?', more: (a, b) => 'O ile więcej punktów zdobył(a) ' + a + ' niż ' + b + '?', all: 'Ile punktów zdobyli wszyscy razem?' } });

  add({ id: 'zwierzeta', k2t: ['chrupkę dla psa', 'chrupki dla psa', 'chrupek dla psa'], name: 'Zwierzęta', ico: '🐾',
    items: [['karma dla psa', 'karmę dla psa', 4590], ['smycz', 'smycz', 2490], ['legowisko', 'legowisko', 8990], ['piłka dla psa', 'piłkę dla psa', 990], ['drapak dla kota', 'drapak dla kota', 12990], ['akwarium', 'akwarium', 15990]],
    grp: (a, b) => 'Schronisko ma ' + a + ' ' + p(a, 'psa', 'psy', 'psów') + ' do wyprowadzenia. Jeden wolontariusz wyprowadza naraz ' + b + ' ' + p(b, 'psa', 'psy', 'psów') + '. Ile spacerów trzeba zrobić, żeby wyszły wszystkie psy?',
    per: (a, b) => 'W worku ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'porcja', 'porcje', 'porcji') + ' karmy. Kot zjada dziennie ' + b + ' ' + p(b, 'porcję', 'porcje', 'porcji') + '. Na ile pełnych dni wystarczy karmy?',
    nwd: (a, b) => 'Do schroniska przyniesiono ' + a + ' ' + p(a, 'puszkę', 'puszki', 'puszek') + ' karmy i ' + b + ' ' + p(b, 'zabawkę', 'zabawki', 'zabawek') + '. Wolontariusze robią jak najwięcej jednakowych paczek, wykorzystując wszystko. Ile będzie paczek?',
    nww: (a, b) => 'Kotka dostaje jedzenie co ' + a + ' h, a królik co ' + b + ' h. Rano nakarmiono je razem. Po ilu godzinach znów będą karmione jednocześnie?',
    part: (n, x) => 'W schronisku ' + V(n, 'jest', 'są') + ' ' + n + ' ' + p(n, 'zwierzę', 'zwierzęta', 'zwierząt') + ', w tym ' + x + ' ' + p(x, 'kot', 'koty', 'kotów') + '. Pozostałe to psy. Jaką częścią wszystkich zwierząt są psy?',
    pieces: (b, fx, fy) => 'Miskę karmy podzielono na ' + b + ' równych porcji. Pies zjadł ' + fx + ' miski, a szczeniak ' + fy + ' miski. Jaka część karmy została?',
    amt: { u: 'kg', sum: (x, y) => 'Szczeniak ważył ' + x + ' kg, a przez miesiąc przybyło mu ' + y + ' kg. Ile teraz waży?', rest: (x, y) => 'Worek mieści ' + x + ' kg karmy. Jest w nim ' + y + ' kg. Ile kilogramów karmy można jeszcze dosypać?' },
    route: (N, f) => ({ t: 'Trasa spaceru z psem ma ' + N + ' m. Przeszliście już ' + f + ' trasy. Ile metrów zostało?', u: 'm' }),
    mover: [['Gepard', 'biegł', [60, 80, 90], 'm'], ['Koń', 'galopował', [30, 40, 50], 'm'], ['Bocian', 'leciał', [40, 45, 50], 'm']],
    count: (n) => 'W parku narodowym naliczono ' + n + ' ' + p(n, 'ptaka', 'ptaki', 'ptaków') + '.',
    chart: { t: 'Diagram pokazuje, ile zwierząt każdego gatunku zamieszkuje mini zoo.', l: ['kozy', 'owce', 'kury', 'kaczki'], one: (a) => 'Ile jest w mini zoo zwierząt z grupy „' + a + '"?', more: (a, b) => 'O ile więcej jest zwierząt z grupy „' + a + '" niż „' + b + '"?', all: 'Ile zwierząt jest w mini zoo razem?' } });

  add({ id: 'dinozaury', k2t: ['figurkę dinozaura', 'figurki dinozaurów', 'figurek dinozaurów'], name: 'Dinozaury', ico: '🦖',
    items: [['figurka T-rexa', 'figurkę T-rexa', 3990], ['zestaw paleontologa', 'zestaw paleontologa', 5990], ['atlas dinozaurów', 'atlas dinozaurów', 4590], ['bilet do muzeum', 'bilet do muzeum', 2500], ['odlew zęba', 'odlew zęba', 1890], ['pędzelek do wykopalisk', 'pędzelek do wykopalisk', 690]],
    grp: (a, b) => 'Na wykopaliska ' + V(a, 'jedzie', 'jadą') + ' ' + os(a) + '. Do jednego namiotu wchodzi ' + os(b) + '. Ile namiotów trzeba rozbić, żeby wszyscy mieli miejsce?',
    per: (a, b) => 'Paleontolodzy znaleźli ' + a + ' ' + p(a, 'kość', 'kości', 'kości') + '. Do jednej skrzyni pakują ' + b + ' ' + p(b, 'kość', 'kości', 'kości') + '. Ile skrzyń zapełnią do pełna?',
    nwd: (a, b) => 'W muzeum ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'skamieniałość', 'skamieniałości', 'skamieniałości') + ' muszli i ' + b + ' ' + p(b, 'ząb', 'zęby', 'zębów') + ' dinozaurów. Kurator chce urządzić jak najwięcej jednakowych gablot, wykorzystując wszystkie eksponaty. Ile będzie gablot?',
    nww: (a, b) => 'W parku dinozaurów robot T-rexa ryczy co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a robot triceratopsa co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Właśnie zaryczały razem. Po ilu minutach znów zaryczą jednocześnie?',
    part: (n, x) => 'W muzeum ' + V(n, 'jest', 'są') + ' ' + n + ' ' + p(n, 'szkielet', 'szkielety', 'szkieletów') + ' dinozaurów, z czego ' + x + ' to mięsożercy. Pozostałe to roślinożercy. Jaką częścią wszystkich szkieletów są roślinożercy?',
    pieces: (b, fx, fy) => 'Wykopalisko podzielono na ' + b + ' równych kwadratów. Pierwszego dnia przekopano ' + fx + ' terenu, a drugiego ' + fy + ' terenu. Jaka część terenu została do przekopania?',
    amt: { u: 't', sum: (x, y) => 'Jeden dinozaur ważył ' + x + ' t, a drugi ' + y + ' t. Ile ważyły razem?', rest: (x, y) => 'Dorosły dinozaur ważył ' + x + ' t, a młody ' + y + ' t. O ile ton cięższy był dorosły?' },
    route: (N, f) => ({ t: 'Ślady dinozaura ciągną się na długości ' + N + ' m. Naukowcy zbadali już ' + f + ' śladów. Ile metrów śladów zostało do zbadania?', u: 'm' }),
    mover: [['Welociraptor', 'biegł', [40, 50, 60], 'm'], ['Pteranodon', 'leciał', [30, 40, 50], 'm'], ['Jeep z paleontologami', 'jechał', [40, 50, 60], 'm']],
    count: (n) => 'W ciągu roku muzeum dinozaurów ' + V(n, 'odwiedziło', 'odwiedziły') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile kości znaleziono na wykopaliskach w kolejnych tygodniach.', l: ['1 tydz.', '2 tydz.', '3 tydz.', '4 tydz.'], one: (a) => 'Ile kości znaleziono w ' + a + '?', more: (a, b) => 'O ile więcej kości znaleziono w ' + a + ' niż w ' + b + '?', all: 'Ile kości znaleziono razem?' } });

  add({ id: 'muzyka', k2t: ['nutkę', 'nutki', 'nutek'], name: 'Muzyka', ico: '🎸',
    items: [['struny do gitary', 'struny do gitary', 3490], ['kostka do gitary', 'kostkę do gitary', 250], ['śpiewnik', 'śpiewnik', 2990], ['pałeczki do perkusji', 'pałeczki do perkusji', 3990], ['bilet na koncert', 'bilet na koncert', 8900], ['ukulele', 'ukulele', 14990]],
    grp: (a, b) => 'Na warsztaty muzyczne ' + V(a, 'przyjechało', 'przyjechały') + ' ' + os(a) + '. W jednej sali prób mieści się ' + os(b) + '. Ile sal trzeba przygotować?',
    per: (a, b) => 'Zespół ma ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ' na koncert, a jedna piosenka trwa ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Ile całych piosenek zdąży zagrać?',
    nwd: (a, b) => 'Szkoła muzyczna ma ' + a + ' ' + p(a, 'bęben', 'bębny', 'bębnów') + ' i ' + b + ' ' + p(b, 'tamburyn', 'tamburyny', 'tamburynów') + '. Chce podzielić je na jak najwięcej jednakowych zestawów dla grup, wykorzystując wszystkie. Ile będzie zestawów?',
    nww: (a, b) => 'W utworze bęben uderza co ' + a + ' ' + p(a, 'takt', 'takty', 'taktów') + ', a talerz co ' + b + ' ' + p(b, 'takt', 'takty', 'taktów') + '. W pierwszym takcie zagrały razem. Po ilu taktach znów zagrają razem?',
    part: (n, x) => 'W szkolnej orkiestrze ' + V(n, 'gra', 'grają') + ' ' + os(n) + ', z czego ' + x + ' gra na instrumentach dętych. Pozostali grają na smyczkowych. Jaką częścią orkiestry są smyczki?',
    pieces: (b, fx, fy) => 'Koncert podzielono na ' + b + ' równych części. ' + fx + ' koncertu zajęła gitara, a ' + fy + ' koncertu solo perkusji. Jaka część koncertu została na pozostałe utwory?',
    amt: { u: 'h', sum: (x, y) => 'W poniedziałek ćwiczysz na instrumencie ' + x + ' h, a we wtorek ' + y + ' h. Ile godzin ćwiczysz razem?', rest: (x, y) => 'Nauczyciel prosi o ' + x + ' h ćwiczeń tygodniowo. Masz już ' + y + ' h. Ile godzin jeszcze zostało?' },
    route: (N, f) => ({ t: 'Trasa koncertowa zespołu ma ' + N + ' km. Zespół przejechał już ' + f + ' trasy. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Bus z zespołem', 'jechał', [60, 70, 80], 'm'], ['Pociąg z orkiestrą', 'jechał', [80, 100, 120], 'm'], ['Samolot z gwiazdą rocka', 'leciał', [600, 700, 800], 'm']],
    count: (n) => 'Teledysk zespołu ' + V(n, 'obejrzało', 'obejrzały') + ' w pierwszym tygodniu ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile osób przyszło na koncerty w kolejne dni festiwalu.', l: ['pt', 'sob', 'ndz'], one: (a) => 'Ile osób (w setkach) przyszło w dniu „' + a + '"?', more: (a, b) => 'O ile setek osób więcej przyszło w dniu „' + a + '" niż w dniu „' + b + '"?', all: 'Ile setek osób przyszło razem?' } });

  add({ id: 'gotowanie', k2t: ['ciasteczko', 'ciasteczka', 'ciasteczek'], name: 'Gotowanie i pieczenie', ico: '🧁',
    items: [['mąka', 'mąkę', 390], ['tabliczka czekolady', 'tabliczkę czekolady', 590], ['masło', 'masło', 790], ['opakowanie jajek', 'opakowanie jajek', 1190], ['foremka do muffinek', 'foremkę do muffinek', 2490], ['posypka', 'posypkę', 450]],
    grp: (a, b) => 'Trzeba upiec ' + a + ' ' + p(a, 'muffinkę', 'muffinki', 'muffinek') + '. Do piekarnika mieści się naraz ' + b + ' ' + p(b, 'muffinka', 'muffinki', 'muffinek') + '. Ile razy trzeba będzie piec?',
    per: (a, b) => 'Masz ' + a + ' ' + p(a, 'ciastko', 'ciastka', 'ciastek') + ' i pakujesz po ' + b + ' do pudełka. Ile pudełek zapełnisz do pełna?',
    nwd: (a, b) => 'Upieczono ' + a + ' ' + p(a, 'pierniczek', 'pierniczki', 'pierniczków') + ' i ' + b + ' ' + p(b, 'babeczkę', 'babeczki', 'babeczek') + '. Chcesz zrobić jak najwięcej jednakowych talerzy, wykładając wszystko. Ile będzie talerzy?',
    nww: (a, b) => 'Minutnik ciasta dzwoni co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a minutnik zupy co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Właśnie zadzwoniły razem. Po ilu minutach znów zadzwonią jednocześnie?',
    part: (n, x) => 'Na kiermaszu było ' + n + ' ' + p(n, 'ciasto', 'ciasta', 'ciast') + ', w tym ' + x + ' z owocami. Jaką częścią wszystkich ciast były ciasta bez owoców?',
    pieces: (b, fx, fy) => 'Tort pokrojono na ' + b + ' równych kawałków. Goście zjedli ' + fx + ' tortu, a rodzina ' + fy + ' tortu. Jaka część tortu została?',
    amt: { u: 'kg', sum: (x, y) => 'Do ciasta potrzeba ' + x + ' kg mąki pszennej i ' + y + ' kg mąki żytniej. Ile mąki potrzeba razem?', rest: (x, y) => 'Przepis wymaga ' + x + ' kg cukru. W słoiku jest ' + y + ' kg. Ile cukru trzeba dokupić?' },
    route: (N, f) => ({ t: 'Ciasto piecze się ' + N + ' minut. Minęło już ' + f + ' czasu pieczenia. Ile minut zostało?', u: 'min' }),
    mover: [['Dostawca pizzy na skuterze', 'jechał', [30, 40, 45], 'm'], ['Food truck', 'jechał', [50, 60, 70], 'm'], ['Rowerowy kurier z ciastkami', 'jechał', [12, 15, 18], 'm']],
    count: (n) => 'Piekarnia upiekła przed świętami ' + n + ' ' + p(n, 'pączka', 'pączki', 'pączków') + '.',
    chart: { t: 'Diagram pokazuje, ile ciastek sprzedano na kiermaszu w kolejnych godzinach.', l: ['10', '11', '12', '13', '14'], one: (a) => 'Ile ciastek sprzedano o godzinie ' + a + '?', more: (a, b) => 'O ile więcej ciastek sprzedano o ' + a + ' niż o ' + b + '?', all: 'Ile ciastek sprzedano razem?' } });

  add({ id: 'rower', k2t: ['odblask', 'odblaski', 'odblasków'], name: 'Rower, rolki i hulajnoga', ico: '🚲',
    items: [['kask', 'kask', 8990], ['dzwonek', 'dzwonek', 1590], ['dętka', 'dętkę', 2290], ['lampka', 'lampkę', 3490], ['bidon', 'bidon', 1290], ['ochraniacze na kolana', 'ochraniacze na kolana', 4590]],
    grp: (a, b) => 'Na rajd rowerowy ' + V(a, 'zapisało się', 'zapisały się') + ' ' + os(a) + '. Jeden przewodnik prowadzi grupę ' + os(b) + '. Ilu przewodników potrzeba?',
    per: (a, b) => 'W serwisie ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'szprycha', 'szprychy', 'szprych') + '. Do jednego koła potrzeba ' + b + '. Ile kół da się w pełni naprawić?',
    nwd: (a, b) => 'Organizator rajdu ma ' + a + ' ' + p(a, 'baton', 'batony', 'batonów') + ' i ' + b + ' ' + p(b, 'bidon', 'bidony', 'bidonów') + '. Chce przygotować jak najwięcej jednakowych pakietów startowych, wykorzystując wszystko. Ile będzie pakietów?',
    nww: (a, b) => 'Na torze Ola przejeżdża okrążenie w ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a Bartek w ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Wystartowali razem. Po ilu minutach znów miną linię startu w tej samej chwili?',
    part: (n, x) => 'Na rajdzie było ' + n + ' ' + p(n, 'uczestnik', 'uczestników', 'uczestników') + ', w tym ' + x + ' na rolkach. Reszta jechała na rowerach. Jaką częścią uczestników byli rowerzyści?',
    pieces: (b, fx, fy) => 'Trasę podzielono na ' + b + ' równych odcinków. ' + fx + ' trasy biegło przez las, a ' + fy + ' wzdłuż rzeki. Jaka część trasy biegła ulicami?',
    amt: { u: 'km', sum: (x, y) => 'Rano przejeżdżasz ' + x + ' km, a po południu ' + y + ' km. Ile kilometrów to razem?', rest: (x, y) => 'Trasa ma ' + x + ' km. Za Tobą jest już ' + y + ' km. Ile kilometrów zostało?' },
    route: (N, f) => ({ t: 'Trasa rajdu ma ' + N + ' km. Uczestnicy przejechali już ' + f + ' trasy. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Rowerzysta', 'jechał', [12, 15, 18, 20], 'm'], ['Rolkarka', 'jechała', [10, 12, 15], 'f'], ['Hulajnoga elektryczna', 'jechała', [15, 18, 20], 'f']],
    count: (n) => 'Przez ścieżkę rowerową w czerwcu przejechało ' + n + ' ' + p(n, 'rowerzysta', 'rowerzystów', 'rowerzystów') + '.',
    chart: { t: 'Diagram pokazuje, ile kilometrów przejechała Zuzia w kolejne dni tygodnia.', l: ['pon', 'wt', 'śr', 'czw', 'pt'], one: (a) => 'Ile kilometrów przejechała w dniu „' + a + '"?', more: (a, b) => 'O ile więcej kilometrów przejechała w dniu „' + a + '" niż w dniu „' + b + '"?', all: 'Ile kilometrów przejechała razem?' } });

  add({ id: 'wyscigi', k2t: ['resoraka', 'resoraki', 'resoraków'], name: 'Wyścigi samochodowe', ico: '🏎️',
    items: [['model bolidu', 'model bolidu', 5990], ['czapka zespołu', 'czapkę zespołu', 4990], ['resorak', 'resoraka', 1290], ['bilet na wyścig', 'bilet na wyścig', 19900], ['tor do resoraków', 'tor do resoraków', 9990], ['rękawice kierowcy', 'rękawice kierowcy', 7990]],
    grp: (a, b) => 'Na kartingu jest ' + a + ' ' + p(a, 'chętny', 'chętnych', 'chętnych') + '. W jednym wyścigu startuje ' + b + ' ' + p(b, 'gokart', 'gokarty', 'gokartów') + '. Ile wyścigów trzeba rozegrać, żeby wszyscy pojechali?',
    per: (a, b) => 'Zespół ma ' + a + ' ' + p(a, 'opona', 'opony', 'opon') + ', a na jeden komplet potrzeba ' + b + '. Ile pełnych kompletów ma zespół?',
    nwd: (a, b) => 'Mechanicy mają ' + a + ' ' + p(a, 'klucz', 'klucze', 'kluczy') + ' i ' + b + ' ' + p(b, 'śrubokręt', 'śrubokręty', 'śrubokrętów') + '. Chcą podzielić je na jak najwięcej jednakowych skrzynek narzędziowych, używając wszystkiego. Ile będzie skrzynek?',
    nww: (a, b) => 'Bolid A robi okrążenie w ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a bolid B w ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Wystartowały razem. Po ilu minutach znów miną linię mety w tej samej chwili?',
    part: (n, x) => 'W sezonie odbyło się ' + n + ' ' + p(n, 'wyścig', 'wyścigi', 'wyścigów') + ', z czego ' + x + ' w deszczu. Jaką częścią wszystkich wyścigów były wyścigi na suchym torze?',
    pieces: (b, fx, fy) => 'Bak bolidu podzielono na ' + b + ' równych części. W pierwszym stincie zużyto ' + fx + ' paliwa, a w drugim ' + fy + ' paliwa. Jaka część paliwa została?',
    amt: { u: 's', sum: (x, y) => 'Pierwszy pit stop trwał ' + x + ' s, a drugi ' + y + ' s. Ile sekund trwały oba razem?', rest: (x, y) => 'Rekord pit stopu to ' + x + ' s. Zespół zrobił pit stop w ' + y + ' s. O ile sekund był wolniejszy od rekordu?' },
    route: (N, f) => ({ t: 'Wyścig ma ' + N + ' okrążeń. Kierowcy przejechali już ' + f + ' wyścigu. Ile okrążeń zostało?', u: 'okrążeń' }),
    mover: [['Bolid', 'jechał', [200, 240, 300], 'm'], ['Gokart', 'jechał', [40, 50, 60], 'm'], ['Samochód rajdowy', 'jechał', [90, 120, 150], 'm']],
    count: (n) => 'Wyścig na torze oglądało z trybun ' + n + ' ' + p(n, 'kibic', 'kibiców', 'kibiców') + '.',
    chart: { t: 'Diagram pokazuje punkty zdobyte przez zespoły w sezonie.', l: ['Red', 'Blue', 'Green', 'Gold'], one: (a) => 'Ile punktów zdobył zespół ' + a + '?', more: (a, b) => 'O ile więcej punktów zdobył zespół ' + a + ' niż zespół ' + b + '?', all: 'Ile punktów zdobyły wszystkie zespoły razem?' } });

  add({ id: 'klocki', k2t: ['klocek', 'klocki', 'klocków'], name: 'Klocki i budowanie', ico: '🧱',
    items: [['zestaw klocków', 'zestaw klocków', 14990], ['figurka', 'figurkę', 1590], ['płytka konstrukcyjna', 'płytkę konstrukcyjną', 2990], ['pudełko kółek', 'pudełko kółek', 1990], ['instrukcja budowy', 'instrukcję budowy', 990], ['silniczek', 'silniczek', 6990]],
    grp: (a, b) => 'Na warsztaty budowania z klocków ' + V(a, 'przyszło', 'przyszły') + ' ' + os(a) + '. Przy jednym stole pracuje ' + os(b) + '. Ile stołów trzeba przygotować?',
    per: (a, b) => 'Masz ' + a + ' ' + p(a, 'klocek', 'klocki', 'klocków') + ', a na jedną wieżę potrzeba ' + b + '. Ile całych wież zbudujesz?',
    nwd: (a, b) => 'W pudle ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'czerwony klocek', 'czerwone klocki', 'czerwonych klocków') + ' i ' + b + ' ' + p(b, 'niebieski klocek', 'niebieskie klocki', 'niebieskich klocków') + '. Chcesz rozdzielić je na jak najwięcej jednakowych woreczków, używając wszystkich. Ile będzie woreczków?',
    nww: (a, b) => 'Masz dwie zbudowane przez siebie maszyny: pierwsza piszczy co ' + a + ' ' + p(a, 'sekundę', 'sekundy', 'sekund') + ', a druga co ' + b + ' ' + p(b, 'sekundę', 'sekundy', 'sekund') + '. Włączasz je razem. Po ilu sekundach znów pisną jednocześnie?',
    part: (n, x) => 'Zestaw ma ' + n + ' ' + p(n, 'element', 'elementy', 'elementów') + ', z czego ' + x + ' to elementy specjalne. Reszta to zwykłe klocki. Jaką częścią zestawu są zwykłe klocki?',
    pieces: (b, fx, fy) => 'Budowa zamku ma ' + b + ' równych etapów. Pierwszego dnia powstało ' + fx + ' budowy, a drugiego ' + fy + ' budowy. Jaka część budowy została?',
    amt: { u: 'm', sum: (x, y) => 'Pierwsza wieża ma ' + x + ' m wysokości, a druga ' + y + ' m. Ile mają razem, postawione jedna na drugiej?', rest: (x, y) => 'Chcesz zbudować wieżę wysoką na ' + x + ' m. Masz już ' + y + ' m. Ile metrów brakuje?' },
    route: (N, f) => ({ t: 'Instrukcja ma ' + N + ' kroków. Wykonane jest już ' + f + ' instrukcji. Ile kroków zostało?', u: 'kroków' }),
    mover: [['Pociąg z klocków', 'jechał', [2, 3, 4], 'm'], ['Samochód zdalnie sterowany', 'jechał', [10, 12, 15], 'm'], ['Dron z klocków', 'leciał', [20, 25, 30], 'm']],
    count: (n) => 'Największa budowla z klocków w muzeum składa się z ' + n + ' ' + p(n, 'klocka', 'klocków', 'klocków') + '.',
    chart: { t: 'Diagram pokazuje, ile klocków każdego koloru jest w pudle.', l: ['czerwone', 'niebieskie', 'żółte', 'zielone'], one: (a) => 'Ile jest klocków w kolorze: ' + a + '?', more: (a, b) => 'O ile więcej jest klocków „' + a + '" niż „' + b + '"?', all: 'Ile klocków jest razem?' } });

  add({ id: 'oceany', k2t: ['rybkę', 'rybki', 'rybek'], name: 'Oceany i nurkowanie', ico: '🐠',
    items: [['maska do nurkowania', 'maskę do nurkowania', 7990], ['płetwy', 'płetwy', 9990], ['fajka', 'fajkę', 2990], ['bilet do oceanarium', 'bilet do oceanarium', 4500], ['pianka', 'piankę', 19990], ['wodoodporna latarka', 'wodoodporną latarkę', 5990]],
    grp: (a, b) => 'Na kurs nurkowania ' + V(a, 'zapisało się', 'zapisały się') + ' ' + os(a) + '. Jeden instruktor nurkuje z grupą ' + os(b) + '. Ilu instruktorów potrzeba?',
    per: (a, b) => 'Baza nurkowa ma ' + a + ' ' + p(a, 'butlę', 'butle', 'butli') + ' z powietrzem. Na jedno nurkowanie grupy potrzeba ' + b + '. Ile pełnych nurkowań da się zrobić?',
    nwd: (a, b) => 'W bazie ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'maska', 'maski', 'masek') + ' i ' + b + ' ' + p(b, 'para', 'pary', 'par') + ' płetw. Trzeba podzielić je na jak najwięcej jednakowych zestawów dla łodzi, używając wszystkiego. Ile będzie zestawów?',
    nww: (a, b) => 'Delfin wynurza się po oddech co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a foka co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Właśnie wynurzyły się razem. Po ilu minutach znów zrobią to jednocześnie?',
    part: (n, x) => 'W akwarium ' + V(n, 'pływa', 'pływają') + ' ' + n + ' ' + p(n, 'ryba', 'ryby', 'ryb') + ', w tym ' + x + ' ' + p(x, 'błazenek', 'błazenki', 'błazenków') + '. Jaką częścią wszystkich ryb są pozostałe ryby?',
    pieces: (b, fx, fy) => 'Nurkowanie podzielono na ' + b + ' równych etapów. ' + fx + ' czasu zajęło schodzenie, a ' + fy + ' wynurzanie. Jaką część czasu nurkowie oglądali rafę?',
    amt: { u: 'm', sum: (x, y) => 'Nurek zszedł na ' + x + ' m, a potem jeszcze ' + y + ' m głębiej. Na jakiej głębokości jest teraz?', rest: (x, y) => 'Wrak leży na głębokości ' + x + ' m. Nurek jest na ' + y + ' m. Ile metrów musi jeszcze zejść?' },
    route: (N, f) => ({ t: 'Statek badawczy ma do przepłynięcia ' + N + ' km. Pokonał już ' + f + ' trasy. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Statek badawczy', 'płynął', [20, 25, 30], 'm'], ['Delfin', 'płynął', [30, 40, 50], 'm'], ['Łódź podwodna', 'płynęła', [15, 20, 25], 'f']],
    count: (n) => 'Na rafie koralowej naukowcy policzyli ' + n + ' ' + p(n, 'rybę', 'ryby', 'ryb') + '.',
    chart: { t: 'Diagram pokazuje, ile zwierząt każdego gatunku zauważyli nurkowie.', l: ['żółwie', 'rekiny', 'płaszczki', 'ośmiornice'], one: (a) => 'Ile zauważono zwierząt z grupy „' + a + '"?', more: (a, b) => 'O ile więcej było zwierząt „' + a + '" niż „' + b + '"?', all: 'Ile zwierząt zauważono razem?' } });

  add({ id: 'gory', k2t: ['kamyk', 'kamyki', 'kamyków'], name: 'Góry i wspinaczka', ico: '🏔️',
    items: [['mapa szlaków', 'mapę szlaków', 1890], ['kijki trekkingowe', 'kijki trekkingowe', 8990], ['czołówka', 'czołówkę', 4590], ['bilet do schroniska', 'nocleg w schronisku', 6000], ['woreczek z magnezją', 'woreczek z magnezją', 2490], ['termos', 'termos', 5990]],
    grp: (a, b) => 'Na wycieczkę w góry ' + V(a, 'idzie', 'idą') + ' ' + os(a) + '. Jeden przewodnik prowadzi grupę ' + os(b) + '. Ilu przewodników trzeba?',
    per: (a, b) => 'Na ściance wspinaczkowej ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'chwyt', 'chwyty', 'chwytów') + '. Na jedną drogę wspinaczkową potrzeba ' + b + '. Ile pełnych dróg da się ułożyć?',
    nwd: (a, b) => 'W schronisku ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'koc', 'koce', 'koców') + ' i ' + b + ' ' + p(b, 'poduszka', 'poduszki', 'poduszek') + '. Trzeba przygotować jak najwięcej jednakowych pokoi, używając wszystkiego. Ile pokoi przygotują?',
    nww: (a, b) => 'Na szlaku znaki czerwone są co ' + a + ' m, a niebieskie co ' + b + ' m. Na początku szlaku stoją razem. Po ilu metrach znów będą w tym samym miejscu?',
    part: (n, x) => 'W grupie ' + V(n, 'jest', 'są') + ' ' + os(n) + ', z czego ' + x + ' już wcześniej było na szczycie. Jaką częścią grupy są osoby, które wchodzą pierwszy raz?',
    pieces: (b, fx, fy) => 'Szlak podzielono na ' + b + ' równych odcinków. Rano przeszliście ' + fx + ' szlaku, a po obiedzie ' + fy + ' szlaku. Jaka część szlaku została?',
    amt: { u: 'km', sum: (x, y) => 'Podejście do schroniska ma ' + x + ' km, a ze schroniska na szczyt ' + y + ' km. Ile kilometrów razem?', rest: (x, y) => 'Szlak na szczyt ma ' + x + ' km. Przeszliście ' + y + ' km. Ile kilometrów zostało?' },
    route: (N, f) => ({ t: 'Szlak ma ' + N + ' m przewyższenia. Wspięliście się już o ' + f + ' tej wysokości. Ile metrów w górę zostało?', u: 'm' }),
    mover: [['Turysta', 'szedł', [3, 4, 5], 'm'], ['Kolejka linowa', 'jechała', [18, 20, 24], 'f'], ['Narciarz', 'zjeżdżał', [30, 40, 50], 'm']],
    count: (n) => 'Na najwyższy szczyt w Tatrach w sezonie ' + V(n, 'weszło', 'weszły') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile osób weszło na szczyt w kolejne dni weekendu majowego.', l: ['1 V', '2 V', '3 V'], one: (a) => 'Ile osób (w setkach) weszło dnia ' + a + '?', more: (a, b) => 'O ile setek osób więcej weszło dnia ' + a + ' niż dnia ' + b + '?', all: 'Ile setek osób weszło razem?' } });

  add({ id: 'kosz', k2t: ['piłkę', 'piłki', 'piłek'], name: 'Koszykówka', ico: '🏀',
    items: [['piłka do koszykówki', 'piłkę do koszykówki', 9990], ['opaska na rękę', 'opaskę na rękę', 1490], ['buty do kosza', 'buty do kosza', 29990], ['bilet na mecz', 'bilet na mecz', 3900], ['koszulka zespołu', 'koszulkę zespołu', 12990], ['pompka do piłki', 'pompkę do piłki', 1990]],
    grp: (a, b) => 'Na obóz koszykarski przyjechało ' + a + ' ' + p(a, 'zawodnik', 'zawodników', 'zawodników') + '. Na jednym boisku ćwiczy ' + b + ' ' + p(b, 'zawodnik', 'zawodników', 'zawodników') + '. Ile boisk trzeba zarezerwować?',
    per: (a, b) => 'Trener ma ' + a + ' ' + p(a, 'piłkę', 'piłki', 'piłek') + ', a na jedno stanowisko rzutowe daje ' + b + '. Ile pełnych stanowisk przygotuje?',
    nwd: (a, b) => 'Klub ma ' + a + ' ' + p(a, 'piłkę', 'piłki', 'piłek') + ' i ' + b + ' ' + p(b, 'znacznik', 'znaczniki', 'znaczników') + '. Trener chce je podzielić na jak najwięcej jednakowych zestawów, używając wszystkiego. Ile będzie zestawów?',
    nww: (a, b) => 'Na treningu Ola rzuca do kosza co ' + a + ' ' + p(a, 'sekundę', 'sekundy', 'sekund') + ', a Tymek co ' + b + ' ' + p(b, 'sekundę', 'sekundy', 'sekund') + '. Pierwszy rzut oddali razem. Po ilu sekundach znów rzucą jednocześnie?',
    part: (n, x) => 'Drużyna oddała w meczu ' + n + ' ' + p(n, 'rzut', 'rzuty', 'rzutów') + ', z czego ' + x + ' trafiło do kosza. Jaką częścią wszystkich rzutów były rzuty niecelne?',
    pieces: (b, fx, fy) => 'Mecz podzielono na ' + b + ' równych odcinków. Przez ' + fx + ' meczu prowadziła drużyna A, a przez ' + fy + ' meczu drużyna B. Przez jaką część meczu był remis?',
    amt: { u: 'm', sum: (x, y) => 'Koszykarz ma ' + x + ' m wzrostu, a podskakuje na ' + y + ' m. Na jaką wysokość sięga głowa przy wyskoku?', rest: (x, y) => 'Obręcz wisi na wysokości ' + x + ' m. Wyciągasz rękę na ' + y + ' m. Ile metrów brakuje do obręczy?' },
    route: (N, f) => ({ t: 'Sezon ma ' + N + ' meczów. Drużyna rozegrała już ' + f + ' sezonu. Ile meczów zostało?', u: 'meczów' }),
    mover: [['Autokar z koszykarzami', 'jechał', [60, 70, 80], 'm'], ['Samolot z drużyną', 'leciał', [600, 700, 800], 'm'], ['Koszykarz w kontrataku', 'biegł', [18, 24, 27], 'm']],
    count: (n) => 'Na meczu finałowym w hali było ' + n + ' ' + p(n, 'kibic', 'kibiców', 'kibiców') + '.',
    chart: { t: 'Diagram pokazuje, ile punktów zdobyli zawodnicy w meczu.', l: ['Kuba', 'Adam', 'Wojtek', 'Bartek'], one: (a) => 'Ile punktów zdobył ' + a + '?', more: (a, b) => 'O ile więcej punktów zdobył ' + a + ' niż ' + b + '?', all: 'Ile punktów zdobyli razem?' } });

  add({ id: 'rysowanie', k2t: ['kredkę', 'kredki', 'kredek'], name: 'Rysowanie i komiksy', ico: '🎨',
    items: [['szkicownik', 'szkicownik', 2490], ['zestaw kredek', 'zestaw kredek', 3490], ['marker', 'marker', 690], ['komiks', 'komiks', 3290], ['farby akwarelowe', 'farby akwarelowe', 4590], ['pędzel', 'pędzel', 890]],
    grp: (a, b) => 'Na warsztaty komiksowe ' + V(a, 'zapisało się', 'zapisały się') + ' ' + os(a) + '. Przy jednym stole siedzi ' + os(b) + '. Ile stołów trzeba przygotować?',
    per: (a, b) => 'Masz ' + a + ' ' + p(a, 'kartkę', 'kartki', 'kartek') + ', a jeden komiks ma ' + b + ' ' + p(b, 'stronę', 'strony', 'stron') + '. Ile całych komiksów narysujesz?',
    nwd: (a, b) => 'Pracownia ma ' + a + ' ' + p(a, 'kredkę', 'kredki', 'kredek') + ' i ' + b + ' ' + p(b, 'pisak', 'pisaki', 'pisaków') + '. Trzeba je podzielić na jak najwięcej jednakowych piórników, używając wszystkich. Ile będzie piórników?',
    nww: (a, b) => 'W animacji ptak macha skrzydłami co ' + a + ' ' + p(a, 'klatkę', 'klatki', 'klatek') + ', a kot mruga co ' + b + ' ' + p(b, 'klatkę', 'klatki', 'klatek') + '. W pierwszej klatce zrobiły to razem. Po ilu klatkach znów zrobią to razem?',
    part: (n, x) => 'Komiks ma ' + n + ' ' + p(n, 'stronę', 'strony', 'stron') + ', z czego ' + x + ' jest w kolorze. Jaką częścią komiksu są strony czarno-białe?',
    pieces: (b, fx, fy) => 'Plakat podzielono na ' + b + ' równych pól. ' + fx + ' plakatu jest już pomalowane na niebiesko, a ' + fy + ' na zielono. Jaka część plakatu jest jeszcze niepomalowana?',
    amt: { u: 'l', sum: (x, y) => 'Do muralu zużyto ' + x + ' l farby białej i ' + y + ' l farby niebieskiej. Ile litrów farby zużyto razem?', rest: (x, y) => 'Na mural potrzeba ' + x + ' l farby. Masz ' + y + ' l. Ile litrów trzeba dokupić?' },
    route: (N, f) => ({ t: 'Mural ma mieć ' + N + ' m długości. Pomalowano już ' + f + ' muralu. Ile metrów zostało?', u: 'm' }),
    mover: [['Pociąg z wystawą komiksów', 'jechał', [80, 100, 120], 'm'], ['Rowerzysta z blokiem rysunkowym', 'jechał', [12, 15, 18], 'm'], ['Bus z artystami', 'jechał', [60, 70, 80], 'm']],
    count: (n) => 'Wystawę komiksów ' + V(n, 'obejrzało', 'obejrzały') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile rysunków zgłoszono do konkursu z każdej klasy.', l: ['6a', '6b', '6c', '6d'], one: (a) => 'Ile rysunków zgłosiła klasa ' + a + '?', more: (a, b) => 'O ile więcej rysunków zgłosiła klasa ' + a + ' niż klasa ' + b + '?', all: 'Ile rysunków zgłoszono razem?' } });

  // ---- dodatkowe zainteresowania (także z myślą o dziewczynkach) ----
  add({ id: 'konie', k2t: ['marchewkę dla konia', 'marchewki dla konia', 'marchewek dla konia'], name: 'Konie i jazda konna', ico: '🐴',
    items: [['kask jeździecki', 'kask jeździecki', 18900], ['szczotka do konia', 'szczotkę do konia', 2490], ['worek owsa', 'worek owsa', 4590], ['czaprak', 'czaprak', 8990], ['lekcja jazdy', 'lekcję jazdy', 7000], ['kostka cukru', 'kostkę cukru', 50]],
    grp: (a, b) => 'Na obóz jeździecki ' + V(a, 'przyjechało', 'przyjechały') + ' ' + os(a) + '. W jednej grupie na ujeżdżalni ' + V(b, 'jeździ', 'jeżdżą') + ' ' + os(b) + '. Ile grup trzeba utworzyć, żeby każdy pojeździł?',
    per: (a, b) => 'W stajni ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'marchewka', 'marchewki', 'marchewek') + '. Każdy koń dostaje po ' + b + '. Ile koni dostanie pełną porcję?',
    nwd: (a, b) => 'Instruktorka ma ' + a + ' ' + p(a, 'szczotkę', 'szczotki', 'szczotek') + ' i ' + b + ' ' + p(b, 'zgrzebło', 'zgrzebła', 'zgrzebeł') + '. Chce przygotować jak najwięcej jednakowych zestawów do czyszczenia koni, wykorzystując wszystko. Ile zestawów przygotuje?',
    nww: (a, b) => 'Klacz Iskra dostaje siano co ' + a + ' ' + p(a, 'godzinę', 'godziny', 'godzin') + ', a kuc Bursztyn co ' + b + ' ' + p(b, 'godzinę', 'godziny', 'godzin') + '. Właśnie dostały siano razem. Po ilu godzinach znów dostaną je w tym samym czasie?',
    part: (n, x) => 'W stadninie ' + V(n, 'mieszka', 'mieszkają') + ' ' + n + ' ' + p(n, 'koń', 'konie', 'koni') + ', w tym ' + x + ' ' + p(x, 'kuc', 'kuce', 'kuców') + '. Jaką częścią wszystkich koni są duże konie (nie kuce)?',
    pieces: (b, fx, fy) => 'Bela siana została podzielona na ' + b + ' równych porcji. Rano konie zjadły ' + fx + ' beli, a wieczorem ' + fy + ' beli. Jaka część siana została?',
    amt: { u: 'kg', sum: (x, y) => 'Koń zjadł rano ' + x + ' kg owsa, a wieczorem ' + y + ' kg owsa. Ile kilogramów owsa zjadł razem?', rest: (x, y) => 'Na dzień dla konia przygotowano ' + x + ' kg owsa. Koń zjadł już ' + y + ' kg. Ile kilogramów owsa zostało?' },
    route: (N, f) => ({ t: 'Trasa rajdu konnego ma ' + N + ' km. Jeźdźcy przejechali już ' + f + ' trasy. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Koń w kłusie', 'biegł', [12, 14, 16], 'm'], ['Przyczepa z koniami', 'jechała', [50, 60, 70], 'f'], ['Kucyk', 'szedł', [4, 5, 6], 'm']],
    count: (n) => 'Zawody jeździeckie ' + V(n, 'obejrzało', 'obejrzały') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile przeszkód bez zrzutki pokonały konie podczas treningu.', l: ['Iskra', 'Bursztyn', 'Gwiazda', 'Hebel'], one: (a) => 'Ile przeszkód pokonał koń ' + a + '?', more: (a, b) => 'O ile więcej przeszkód pokonał koń ' + a + ' niż ' + b + '?', all: 'Ile przeszkód pokonały wszystkie konie razem?' } });

  add({ id: 'taniec', k2t: ['cekin', 'cekiny', 'cekinów'], name: 'Taniec i balet', ico: '💃',
    items: [['baletki', 'baletki', 7990], ['spódniczka tiulowa', 'spódniczkę tiulową', 5490], ['bilet na spektakl', 'bilet na spektakl', 4500], ['gumka do włosów', 'gumkę do włosów', 290], ['bidon', 'bidon', 1990], ['strój do tańca', 'strój do tańca', 12900]],
    grp: (a, b) => 'Na warsztaty taneczne ' + V(a, 'zapisało się', 'zapisały się') + ' ' + os(a) + '. W jednej grupie ' + V(b, 'ćwiczy', 'ćwiczą') + ' ' + os(b) + '. Ile grup trzeba utworzyć?',
    per: (a, b) => 'Kostiumolożka ma ' + a + ' ' + p(a, 'cekin', 'cekiny', 'cekinów') + '. Na jeden kostium przyszywa ' + b + '. Ile kostiumów ozdobi w całości?',
    nwd: (a, b) => 'Szkoła tańca ma ' + a + ' ' + p(a, 'wstążkę', 'wstążki', 'wstążek') + ' i ' + b + ' ' + p(b, 'wachlarz', 'wachlarze', 'wachlarzy') + '. Trzeba z nich zrobić jak najwięcej jednakowych zestawów do układu, wykorzystując wszystko. Ile będzie zestawów?',
    nww: (a, b) => 'W układzie tanecznym Zosia robi piruet co ' + a + ' ' + p(a, 'takt', 'takty', 'taktów') + ', a Maja co ' + b + ' ' + p(b, 'takt', 'takty', 'taktów') + '. W pierwszym takcie zrobiły piruet razem. Po ilu taktach znów zrobią go razem?',
    part: (n, x) => 'W zespole tanecznym ' + V(n, 'tańczy', 'tańczą') + ' ' + os(n) + ', w tym ' + x + ' ' + p(x, 'chłopiec', 'chłopców', 'chłopców') + '. Jaką częścią zespołu są dziewczynki?',
    pieces: (b, fx, fy) => 'Spektakl podzielono na ' + b + ' równych części. Pierwszy akt zajął ' + fx + ' spektaklu, a drugi ' + fy + ' spektaklu. Jaka część spektaklu jeszcze została?',
    amt: { u: 'h', sum: (x, y) => 'W poniedziałek Lena ćwiczyła balet ' + x + ' h, a we wtorek ' + y + ' h. Ile godzin ćwiczyła razem?', rest: (x, y) => 'Próba trwa ' + x + ' h. Minęło już ' + y + ' h. Ile godzin próby zostało?' },
    route: (N, f) => ({ t: 'Korowód taneczny ma przejść ' + N + ' m ulicami miasta. Przeszedł już ' + f + ' trasy. Ile metrów zostało?', u: 'm' }),
    mover: [['Autokar z zespołem tanecznym', 'jechał', [60, 70, 80], 'm'], ['Tancerka na rolkach', 'jechała', [10, 12, 15], 'f'], ['Pociąg na festiwal tańca', 'jechał', [80, 100, 120], 'm']],
    count: (n) => 'Pokaz baletowy w telewizji ' + V(n, 'obejrzało', 'obejrzały') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile punktów zdobyły zespoły w konkursie tańca.', l: ['Iskry', 'Pointe', 'Rytm', 'Wir'], one: (a) => 'Ile punktów zdobył zespół ' + a + '?', more: (a, b) => 'O ile więcej punktów zdobył zespół ' + a + ' niż ' + b + '?', all: 'Ile punktów zdobyły wszystkie zespoły razem?' } });

  add({ id: 'moda', k2t: ['guzik', 'guziki', 'guzików'], name: 'Moda i projektowanie ubrań', ico: '👗',
    items: [['szkicownik', 'szkicownik', 1890], ['metr tkaniny', 'metr tkaniny', 2450], ['nici', 'nici', 390], ['koszulka do ozdobienia', 'koszulkę do ozdobienia', 2990], ['naszywka', 'naszywkę', 690], ['torba płócienna', 'torbę płócienną', 1590]],
    grp: (a, b) => 'Na pokaz mody przygotowano ' + a + ' ' + p(a, 'stylizację', 'stylizacje', 'stylizacji') + '. W jednym wyjściu na wybieg pokazuje się ' + b + '. Ile wyjść trzeba zaplanować, żeby pokazać wszystkie?',
    per: (a, b) => 'Projektantka ma ' + a + ' ' + p(a, 'guzik', 'guziki', 'guzików') + '. Do jednej kurtki potrzeba ' + b + '. Ile kurtek ozdobi w całości?',
    nwd: (a, b) => 'W pracowni krawieckiej ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'szpulka', 'szpulki', 'szpulek') + ' nici i ' + b + ' ' + p(b, 'centymetr krawiecki', 'centymetry krawieckie', 'centymetrów krawieckich') + '. Trzeba je podzielić na jak najwięcej jednakowych zestawów, wykorzystując wszystko. Ile będzie zestawów?',
    nww: (a, b) => 'Maszyna do szycia robi ozdobny ścieg co ' + a + ' ' + p(a, 'centymetr', 'centymetry', 'centymetrów') + ', a druga co ' + b + ' ' + p(b, 'centymetr', 'centymetry', 'centymetrów') + '. Na początku materiału ściegi są w tym samym miejscu. Po ilu centymetrach znów się spotkają?',
    part: (n, x) => 'Kolekcja ma ' + n + ' ' + p(n, 'ubranie', 'ubrania', 'ubrań') + ', z czego ' + x + ' to sukienki. Jaką częścią kolekcji są pozostałe ubrania?',
    pieces: (b, fx, fy) => 'Belę materiału podzielono na ' + b + ' równych części. Na sukienkę zużyto ' + fx + ' materiału, a na spódnicę ' + fy + ' materiału. Jaka część materiału została?',
    amt: { u: 'm', sum: (x, y) => 'Na sukienkę potrzeba ' + x + ' m tkaniny, a na żakiet ' + y + ' m. Ile metrów tkaniny potrzeba razem?', rest: (x, y) => 'Na projekt potrzeba ' + x + ' m tkaniny. Masz już ' + y + ' m. Ile metrów trzeba dokupić?' },
    route: (N, f) => ({ t: 'Wybieg na pokazie ma ' + N + ' m. Modelka przeszła już ' + f + ' wybiegu. Ile metrów zostało?', u: 'm' }),
    mover: [['Kurier z tkaninami', 'jechał', [50, 60, 70], 'm'], ['Pociąg na tydzień mody', 'jechał', [100, 120, 140], 'm'], ['Projektantka na hulajnodze', 'jechała', [10, 12, 15], 'f']],
    count: (n) => 'Transmisję z pokazu mody ' + V(n, 'obejrzało', 'obejrzały') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile projektów zgłosiły drużyny w szkolnym konkursie mody.', l: ['6a', '6b', '6c', '6d'], one: (a) => 'Ile projektów zgłosiła klasa ' + a + '?', more: (a, b) => 'O ile więcej projektów zgłosiła klasa ' + a + ' niż klasa ' + b + '?', all: 'Ile projektów zgłoszono razem?' } });

  add({ id: 'lyzwy', k2t: ['naklejkę z łyżwą', 'naklejki z łyżwami', 'naklejek z łyżwami'], name: 'Łyżwiarstwo i gimnastyka', ico: '⛸️',
    items: [['łyżwy', 'łyżwy', 19900], ['karnet na lodowisko', 'karnet na lodowisko', 6000], ['ochraniacze', 'ochraniacze', 4990], ['kostium gimnastyczny', 'kostium gimnastyczny', 8990], ['wstążka gimnastyczna', 'wstążkę gimnastyczną', 2490], ['termos', 'termos', 3490]],
    grp: (a, b) => 'Na lodowisko ' + V(a, 'przyszło', 'przyszły') + ' ' + os(a) + '. Na jedną sesję wpuszcza się ' + os(b) + '. Ile sesji trzeba zaplanować, żeby wszyscy pojeździli?',
    per: (a, b) => 'Trenerka ma ' + a + ' ' + p(a, 'cekin', 'cekiny', 'cekinów') + ' i na jeden kostium łyżwiarski naszywa ' + b + '. Ile kostiumów ozdobi w całości?',
    nwd: (a, b) => 'Klub gimnastyczny ma ' + a + ' ' + p(a, 'wstążkę', 'wstążki', 'wstążek') + ' i ' + b + ' ' + p(b, 'obręcz', 'obręcze', 'obręczy') + '. Trzeba je rozdzielić na jak najwięcej jednakowych zestawów, wykorzystując wszystko. Ile będzie zestawów?',
    nww: (a, b) => 'Na lodowisku Ala okrąża tor co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a Ola co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Wystartowały razem. Po ilu minutach znów miną start w tym samym momencie?',
    part: (n, x) => 'W sekcji gimnastycznej ' + V(n, 'trenuje', 'trenują') + ' ' + os(n) + ', z czego ' + x + ' ' + p(x, 'osoba ćwiczy', 'osoby ćwiczą', 'osób ćwiczy') + ' na równoważni. Jaką częścią sekcji są pozostali?',
    pieces: (b, fx, fy) => 'Taflę lodowiska podzielono na ' + b + ' równych stref. ' + fx + ' tafli zajęli hokeiści, a ' + fy + ' tafli łyżwiarki figurowe. Jaka część tafli jest wolna?',
    amt: { u: 'h', sum: (x, y) => 'W sobotę Nina trenowała ' + x + ' h, a w niedzielę ' + y + ' h. Ile godzin trenowała razem?', rest: (x, y) => 'Trening trwa ' + x + ' h. Minęło już ' + y + ' h. Ile godzin treningu zostało?' },
    route: (N, f) => ({ t: 'Trasa łyżwiarska na zamarzniętym jeziorze ma ' + N + ' m. Łyżwiarka przejechała już ' + f + ' trasy. Ile metrów zostało?', u: 'm' }),
    mover: [['Łyżwiarka szybka', 'jechała', [30, 35, 40], 'f'], ['Autokar z gimnastyczkami', 'jechał', [60, 70, 80], 'm'], ['Rolkarz', 'jechał', [12, 15, 18], 'm']],
    count: (n) => 'Mistrzostwa w łyżwiarstwie figurowym ' + V(n, 'obejrzało', 'obejrzały') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile skoków wykonały zawodniczki podczas treningu.', l: ['Ala', 'Ola', 'Nina', 'Lena'], one: (a) => 'Ile skoków wykonała ' + a + '?', more: (a, b) => 'O ile więcej skoków wykonała ' + a + ' niż ' + b + '?', all: 'Ile skoków wykonały razem?' } });

  add({ id: 'ogrod', k2t: ['nasionko', 'nasionka', 'nasionek'], name: 'Rośliny i ogród', ico: '🌻',
    items: [['doniczka', 'doniczkę', 690], ['torebka nasion', 'torebkę nasion', 390], ['konewka', 'konewkę', 2490], ['worek ziemi', 'worek ziemi', 1590], ['sadzonka truskawki', 'sadzonkę truskawki', 450], ['rękawice ogrodowe', 'rękawice ogrodowe', 1290]],
    grp: (a, b) => 'Babcia ma ' + a + ' ' + p(a, 'sadzonkę', 'sadzonki', 'sadzonek') + ' pomidorów. Do jednej skrzyni mieści się ' + b + '. Ile skrzyń potrzeba, żeby posadzić wszystkie?',
    per: (a, b) => 'W torebce ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'nasionko', 'nasionka', 'nasionek') + ' słonecznika. Do jednej doniczki wsiewa się ' + b + '. Ile doniczek obsieje się w całości?',
    nwd: (a, b) => 'Kwiaciarka ma ' + a + ' ' + p(a, 'tulipan', 'tulipany', 'tulipanów') + ' i ' + b + ' ' + p(b, 'żonkil', 'żonkile', 'żonkili') + '. Chce zrobić jak najwięcej jednakowych bukietów, zużywając wszystkie kwiaty. Ile bukietów zrobi?',
    nww: (a, b) => 'Storczyk podlewa się co ' + a + ' ' + p(a, 'dzień', 'dni', 'dni') + ', a kaktus co ' + b + ' ' + p(b, 'dzień', 'dni', 'dni') + '. Dziś podlano oba. Po ilu dniach znów podleje się je tego samego dnia?',
    part: (n, x) => 'Na grządce rośnie ' + n + ' ' + p(n, 'roślina', 'rośliny', 'roślin') + ', w tym ' + x + ' ' + p(x, 'truskawka', 'truskawki', 'truskawek') + '. Pozostałe to poziomki. Jaką częścią wszystkich roślin są poziomki?',
    pieces: (b, fx, fy) => 'Ogródek podzielono na ' + b + ' równych grządek. ' + fx + ' ogródka obsiano marchewką, a ' + fy + ' rzodkiewką. Jaka część ogródka jest jeszcze wolna?',
    amt: { u: 'kg', sum: (x, y) => 'Z ogrodu zebrano ' + x + ' kg truskawek i ' + y + ' kg malin. Ile kilogramów owoców zebrano razem?', rest: (x, y) => 'Na dżem potrzeba ' + x + ' kg truskawek. Zebrano już ' + y + ' kg. Ile kilogramów trzeba jeszcze zebrać?' },
    route: (N, f) => ({ t: 'Ścieżka w ogrodzie botanicznym ma ' + N + ' m. Wycieczka przeszła już ' + f + ' ścieżki. Ile metrów zostało?', u: 'm' }),
    mover: [['Pszczoła', 'leciała', [20, 24, 30], 'f'], ['Traktorek ogrodowy', 'jechał', [6, 8, 10], 'm'], ['Dostawczak z sadzonkami', 'jechał', [50, 60, 70], 'm']],
    count: (n) => 'W ogrodzie botanicznym rośnie ' + n + ' ' + p(n, 'roślina', 'rośliny', 'roślin') + '.',
    chart: { t: 'Diagram pokazuje, ile kwiatów zakwitło na rabatach.', l: ['róże', 'tulipany', 'maki', 'bratki'], one: (a) => 'Ile kwiatów zakwitło na rabacie „' + a + '”?', more: (a, b) => 'O ile więcej kwiatów zakwitło na rabacie „' + a + '” niż na rabacie „' + b + '”?', all: 'Ile kwiatów zakwitło razem?' } });

  add({ id: 'teatr', k2t: ['bilet do kina', 'bilety do kina', 'biletów do kina'], name: 'Teatr, film i aktorstwo', ico: '🎭',
    items: [['bilet do teatru', 'bilet do teatru', 4500], ['popcorn', 'popcorn', 1800], ['scenariusz', 'scenariusz', 2500], ['maska teatralna', 'maskę teatralną', 3490], ['peruka', 'perukę', 5990], ['klaps filmowy', 'klaps filmowy', 2990]],
    grp: (a, b) => 'Na spektakl ' + V(a, 'przyszło', 'przyszły') + ' ' + os(a) + '. W jednym rzędzie ' + V(b, 'mieści się', 'mieszczą się') + ' ' + os(b) + '. Ile rzędów trzeba zająć?',
    per: (a, b) => 'Teatr ma ' + a + ' ' + p(a, 'kostium', 'kostiumy', 'kostiumów') + '. Każdy aktor potrzebuje ' + b + '. Ilu aktorów dostanie pełny zestaw kostiumów?',
    nwd: (a, b) => 'W garderobie ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'kapelusz', 'kapelusze', 'kapeluszy') + ' i ' + b + ' ' + p(b, 'płaszcz', 'płaszcze', 'płaszczy') + '. Trzeba je rozdzielić na jak najwięcej jednakowych kompletów, wykorzystując wszystko. Ile będzie kompletów?',
    nww: (a, b) => 'Na planie filmowym jedna kamera robi zdjęcie co ' + a + ' ' + p(a, 'sekundę', 'sekundy', 'sekund') + ', a druga co ' + b + ' ' + p(b, 'sekundę', 'sekundy', 'sekund') + '. Teraz zrobiły zdjęcie razem. Po ilu sekundach znów zrobią je razem?',
    part: (n, x) => 'W kółku teatralnym ' + V(n, 'gra', 'grają') + ' ' + os(n) + ', z czego ' + x + ' ' + p(x, 'osoba gra', 'osoby grają', 'osób gra') + ' główne role. Jaką częścią kółka są pozostali aktorzy?',
    pieces: (b, fx, fy) => 'Film podzielono na ' + b + ' równych części. Wczoraj udało się obejrzeć ' + fx + ' filmu, a dziś ' + fy + ' filmu. Jaka część filmu została do obejrzenia?',
    amt: { u: 'h', sum: (x, y) => 'Pierwszy akt trwa ' + x + ' h, a drugi ' + y + ' h. Ile godzin trwają oba akty razem?', rest: (x, y) => 'Film trwa ' + x + ' h. Obejrzano już ' + y + ' h. Ile godzin filmu zostało?' },
    route: (N, f) => ({ t: 'Trasa objazdowa teatru ma ' + N + ' km. Aktorzy przejechali już ' + f + ' trasy. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Bus z aktorami', 'jechał', [60, 70, 80], 'm'], ['Ekipa filmowa', 'jechała', [50, 60, 70], 'f'], ['Pociąg na festiwal filmowy', 'jechał', [90, 100, 120], 'm']],
    count: (n) => 'Film w pierwszy weekend ' + V(n, 'obejrzało', 'obejrzały') + ' w kinach ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile osób przyszło na kolejne przedstawienia szkolnego teatru.', l: ['pon.', 'wt.', 'śr.', 'czw.', 'pt.'], one: (a) => 'Ile osób przyszło w dniu ' + a + '?', more: (a, b) => 'O ile więcej osób przyszło w dniu ' + a + ' niż w dniu ' + b + '?', all: 'Ile osób obejrzało wszystkie przedstawienia razem?' } });

  add({ id: 'podroze', k2t: ['pocztówkę', 'pocztówki', 'pocztówek'], name: 'Podróże i odkrywanie świata', ico: '🌍',
    items: [['przewodnik', 'przewodnik', 3990], ['mapa', 'mapę', 1490], ['walizka', 'walizkę', 19900], ['pocztówka', 'pocztówkę', 250], ['magnes na lodówkę', 'magnes na lodówkę', 990], ['bilet na prom', 'bilet na prom', 6500]],
    grp: (a, b) => 'Na wycieczkę po Krakowie ' + V(a, 'przyjechało', 'przyjechały') + ' ' + os(a) + '. Jeden przewodnik oprowadza grupę ' + b + ' osób. Ilu przewodników potrzeba?',
    per: (a, b) => 'Ola ma ' + a + ' ' + p(a, 'pocztówkę', 'pocztówki', 'pocztówek') + ' z podróży i każdej przyjaciółce wysyła ' + b + '. Ile przyjaciółek dostanie pełny komplet?',
    nwd: (a, b) => 'Biuro podróży ma ' + a + ' ' + p(a, 'mapę', 'mapy', 'map') + ' i ' + b + ' ' + p(b, 'przewodnik', 'przewodniki', 'przewodników') + '. Chce przygotować jak najwięcej jednakowych pakietów, wykorzystując wszystko. Ile będzie pakietów?',
    nww: (a, b) => 'Prom na wyspę odpływa co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a statek wycieczkowy co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. O 9:00 odpłynęły razem. Po ilu minutach znów odpłyną razem?',
    part: (n, x) => 'Na wycieczce ' + V(n, 'jest', 'są') + ' ' + os(n) + '. ' + x + ' z nich ' + p(x, 'była', 'były', 'było') + ' już za granicą. Jaką częścią grupy są osoby, które jeszcze nie były za granicą?',
    pieces: (b, fx, fy) => 'Podróż podzielono na ' + b + ' równych etapów. Pierwszego dnia przejechaliście ' + fx + ' drogi, a drugiego ' + fy + ' drogi. Jaka część drogi została?',
    amt: { u: 'kg', sum: (x, y) => 'Plecak waży ' + x + ' kg, a torba ' + y + ' kg. Ile kilogramów bagażu masz razem?', rest: (x, y) => 'Bagaż w samolocie może ważyć ' + x + ' kg. Twoja walizka waży ' + y + ' kg. Ile kilogramów możesz jeszcze dopakować?' },
    route: (N, f) => ({ t: 'Do celu podróży jest ' + N + ' km. Przejechaliście już ' + f + ' drogi. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Pociąg do Gdańska', 'jechał', [80, 100, 120], 'm'], ['Prom', 'płynął', [20, 25, 30], 'm'], ['Rowerzystka na wyprawie', 'jechała', [15, 18, 20], 'f']],
    count: (n) => 'W wakacje lotnisko ' + V(n, 'obsłużyło', 'obsłużyło') + ' ' + n + ' ' + p(n, 'pasażera', 'pasażerów', 'pasażerów') + '.',
    chart: { t: 'Diagram pokazuje, ile pocztówek wysłała klasa z różnych krajów.', l: ['Włochy', 'Grecja', 'Chorwacja', 'Francja'], one: (a) => 'Ile pocztówek przyszło z kraju: ' + a + '?', more: (a, b) => 'O ile więcej pocztówek przyszło z kraju ' + a + ' niż z kraju ' + b + '?', all: 'Ile pocztówek przyszło razem?' } });

  add({ id: 'eksperymenty', k2t: ['probówkę', 'probówki', 'probówek'], name: 'Eksperymenty i nauka', ico: '🔬',
    items: [['lupa', 'lupę', 1990], ['zestaw do kryształów', 'zestaw do kryształów', 4990], ['probówka', 'probówkę', 390], ['magnes', 'magnes', 890], ['mikroskop', 'mikroskop', 24900], ['fartuch laboratoryjny', 'fartuch laboratoryjny', 3490]],
    grp: (a, b) => 'Na warsztaty naukowe ' + V(a, 'zapisało się', 'zapisały się') + ' ' + os(a) + '. Przy jednym stanowisku ' + V(b, 'pracuje', 'pracują') + ' ' + os(b) + '. Ile stanowisk trzeba przygotować?',
    per: (a, b) => 'Laborantka ma ' + a + ' ' + p(a, 'probówkę', 'probówki', 'probówek') + '. Do jednego doświadczenia potrzeba ' + b + '. Ile doświadczeń można przeprowadzić?',
    nwd: (a, b) => 'W pracowni ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'magnes', 'magnesy', 'magnesów') + ' i ' + b + ' ' + p(b, 'bateria', 'baterie', 'baterii') + '. Trzeba je rozdzielić na jak najwięcej jednakowych zestawów, wykorzystując wszystko. Ile będzie zestawów?',
    nww: (a, b) => 'Jedna lampka w obwodzie miga co ' + a + ' ' + p(a, 'sekundę', 'sekundy', 'sekund') + ', a druga co ' + b + ' ' + p(b, 'sekundę', 'sekundy', 'sekund') + '. Teraz mignęły razem. Po ilu sekundach znów mrugną razem?',
    part: (n, x) => 'Z ' + n + ' ' + p(n, 'nasiona', 'nasion', 'nasion') + ' w doświadczeniu ' + x + ' ' + p(x, 'wykiełkowało', 'wykiełkowały', 'wykiełkowało') + '. Jaką częścią wszystkich nasion są te, które nie wykiełkowały?',
    pieces: (b, fx, fy) => 'Zlewkę podzielono kreskami na ' + b + ' równych części. Wlano ' + fx + ' zlewki wody i ' + fy + ' zlewki octu. Jaka część zlewki jest jeszcze pusta?',
    amt: { u: 'l', sum: (x, y) => 'Do doświadczenia zużyto ' + x + ' l wody i ' + y + ' l octu. Ile litrów płynów zużyto razem?', rest: (x, y) => 'W butli było ' + x + ' l wody destylowanej. Zużyto ' + y + ' l. Ile litrów zostało?' },
    route: (N, f) => ({ t: 'Ślimak w doświadczeniu ma do przejścia ' + N + ' cm. Przeszedł już ' + f + ' drogi. Ile centymetrów zostało?', u: 'cm' }),
    mover: [['Pociąg na festiwal nauki', 'jechał', [80, 100, 120], 'm'], ['Dron badawczy', 'leciał', [30, 40, 50], 'm'], ['Łódź badawcza', 'płynęła', [15, 20, 25], 'f']],
    count: (n) => 'Piknik naukowy ' + V(n, 'odwiedziło', 'odwiedziły') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, o ile centymetrów urosły fasolki w ciągu tygodnia.', l: ['fasolka A', 'fasolka B', 'fasolka C', 'fasolka D'], one: (a) => 'O ile urosła ' + a + '?', more: (a, b) => 'O ile bardziej urosła ' + a + ' niż ' + b + '?', all: 'Ile centymetrów urosły wszystkie fasolki razem?' } });

  add({ id: 'rekodzielo', k2t: ['koralik', 'koraliki', 'koralików'], name: 'Rękodzieło i biżuteria', ico: '🧶',
    items: [['słoiczek koralików', 'słoiczek koralików', 990], ['motek włóczki', 'motek włóczki', 1290], ['szydełko', 'szydełko', 890], ['zestaw do bransoletek', 'zestaw do bransoletek', 3490], ['klej brokatowy', 'klej brokatowy', 690], ['pudełko na biżuterię', 'pudełko na biżuterię', 2490]],
    grp: (a, b) => 'Na warsztaty szydełkowania ' + V(a, 'przyszło', 'przyszły') + ' ' + os(a) + '. Jedna instruktorka uczy ' + os(b) + '. Ile instruktorek potrzeba?',
    per: (a, b) => 'Masz ' + a + ' ' + p(a, 'koralik', 'koraliki', 'koralików') + ', a na jedną bransoletkę potrzeba ' + b + '. Ile całych bransoletek zrobisz?',
    nwd: (a, b) => 'Zuzia ma ' + a + ' ' + p(a, 'koralik', 'koraliki', 'koralików') + ' różowych i ' + b + ' ' + p(b, 'koralik', 'koraliki', 'koralików') + ' fioletowych. Chce zrobić jak najwięcej jednakowych bransoletek, wykorzystując wszystkie. Ile bransoletek zrobi?',
    nww: (a, b) => 'Na bransoletce co ' + a + ' ' + p(a, 'koralik', 'koraliki', 'koralików') + ' jest gwiazdka, a co ' + b + ' – serduszko. Pierwszy koralik ma oba wzory. Na którym kolejnym koraliku znów będą oba wzory? Podaj, po ilu koralikach.',
    part: (n, x) => 'W pudełku jest ' + n + ' ' + p(n, 'koralik', 'koraliki', 'koralików') + ', z czego ' + x + ' to perełki. Jaką częścią wszystkich koralików są pozostałe?',
    pieces: (b, fx, fy) => 'Motek włóczki podzielono na ' + b + ' równych części. Na szalik zużyłaś ' + fx + ' motka, a na czapkę ' + fy + ' motka. Jaka część włóczki została?',
    amt: { u: 'm', sum: (x, y) => 'Na naszyjnik zużyto ' + x + ' m sznurka, a na bransoletkę ' + y + ' m. Ile metrów sznurka zużyto razem?', rest: (x, y) => 'Szpulka miała ' + x + ' m sznurka. Zużyto ' + y + ' m. Ile metrów zostało?' },
    route: (N, f) => ({ t: 'Girlanda na kiermasz ma mieć ' + N + ' cm. Zrobiono już ' + f + ' girlandy. Ile centymetrów zostało?', u: 'cm' }),
    mover: [['Kurier z włóczką', 'jechał', [50, 60, 70], 'm'], ['Autobus na kiermasz', 'jechał', [40, 50, 60], 'm'], ['Rowerzystka z koszykiem', 'jechała', [12, 15, 18], 'f']],
    count: (n) => 'Kiermasz rękodzieła ' + V(n, 'odwiedziło', 'odwiedziły') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile bransoletek sprzedano na kiermaszu w kolejnych godzinach.', l: ['10:00', '11:00', '12:00', '13:00'], one: (a) => 'Ile bransoletek sprzedano o ' + a + '?', more: (a, b) => 'O ile więcej bransoletek sprzedano o ' + a + ' niż o ' + b + '?', all: 'Ile bransoletek sprzedano razem?' } });

  add({ id: 'siatkowka', k2t: ['piłkę do siatkówki', 'piłki do siatkówki', 'piłek do siatkówki'], name: 'Siatkówka', ico: '🏐',
    items: [['piłka do siatkówki', 'piłkę do siatkówki', 8990], ['nakolanniki', 'nakolanniki', 4990], ['bilet na mecz', 'bilet na mecz', 3500], ['koszulka reprezentacji', 'koszulkę reprezentacji', 14900], ['opaska na włosy', 'opaskę na włosy', 790], ['bidon', 'bidon', 1990]],
    grp: (a, b) => 'Na turniej siatkówki plażowej ' + V(a, 'przyszło', 'przyszły') + ' ' + os(a) + '. Jedna drużyna to ' + os(b) + '. Ile drużyn można utworzyć, żeby zagrali wszyscy (ostatnia może być niepełna)?',
    per: (a, b) => 'Klub ma ' + a + ' ' + p(a, 'piłkę', 'piłki', 'piłek') + '. Każda drużyna dostaje ' + b + '. Ile drużyn dostanie pełny komplet piłek?',
    nwd: (a, b) => 'Trenerka ma ' + a + ' ' + p(a, 'koszulkę', 'koszulki', 'koszulek') + ' i ' + b + ' ' + p(b, 'piłkę', 'piłki', 'piłek') + '. Chce przygotować jak najwięcej jednakowych zestawów treningowych, wykorzystując wszystko. Ile będzie zestawów?',
    nww: (a, b) => 'Na treningu Julia zagrywa co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a Wiktoria co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Właśnie zagrywały razem. Po ilu minutach znów zagrają w tej samej chwili?',
    part: (n, x) => 'W meczu drużyna zdobyła ' + n + ' ' + p(n, 'punkt', 'punkty', 'punktów') + ', z czego ' + x + ' ' + p(x, 'punkt', 'punkty', 'punktów') + ' blokiem. Jaką częścią wszystkich punktów są pozostałe punkty?',
    pieces: (b, fx, fy) => 'Trening podzielono na ' + b + ' równych części. ' + fx + ' treningu zajęła rozgrzewka, a ' + fy + ' ćwiczenie zagrywki. Jaka część treningu została na grę?',
    amt: { u: 'h', sum: (x, y) => 'W sobotę drużyna trenowała ' + x + ' h, a w niedzielę ' + y + ' h. Ile godzin trenowała razem?', rest: (x, y) => 'Turniej trwa ' + x + ' h. Minęło już ' + y + ' h. Ile godzin turnieju zostało?' },
    route: (N, f) => ({ t: 'Przed meczem drużyna biega ' + N + ' m wokół boiska. Przebiegła już ' + f + ' tej trasy. Ile metrów zostało?', u: 'm' }),
    mover: [['Autokar z siatkarkami', 'jechał', [60, 70, 80], 'm'], ['Pociąg na finał', 'jechał', [90, 100, 120], 'm'], ['Kibicka na rowerze', 'jechała', [12, 15, 18], 'f']],
    count: (n) => 'Mecz reprezentacji w hali ' + V(n, 'oglądało', 'oglądały') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile punktów zdobyły zawodniczki w meczu.', l: ['Julia', 'Wiktoria', 'Maja', 'Zuza'], one: (a) => 'Ile punktów zdobyła ' + a + '?', more: (a, b) => 'O ile więcej punktów zdobyła ' + a + ' niż ' + b + '?', all: 'Ile punktów zdobyły razem?' } });

  add({ id: 'swinki', k2t: ['jabłko dla świnki', 'jabłka dla świnki', 'jabłek dla świnki'], name: 'Świnki', ico: '🐷',
    items: [['worek karmy dla świnek', 'worek karmy dla świnek', 3490], ['szczotka do drapania', 'szczotkę do drapania', 1590], ['maskotka świnka', 'maskotkę świnkę', 4990], ['bilet do minizoo', 'bilet do minizoo', 2500], ['skarbonka świnka', 'skarbonkę świnkę', 2990], ['kosz jabłek', 'kosz jabłek', 1200]],
    grp: (a, b) => 'Do minizoo ' + V(a, 'przyjechało', 'przyjechały') + ' ' + os(a) + ', żeby karmić świnki. Do zagrody wchodzi naraz ' + os(b) + '. Ile grup trzeba utworzyć, żeby wszyscy weszli?',
    per: (a, b) => 'Gospodyni ma ' + a + ' ' + p(a, 'jabłko', 'jabłka', 'jabłek') + ' i każdej śwince daje po ' + b + '. Ile świnek dostanie pełną porcję?',
    nwd: (a, b) => 'W minizoo ' + V(a, 'jest', 'są') + ' ' + a + ' ' + p(a, 'marchewka', 'marchewki', 'marchewek') + ' i ' + b + ' ' + p(b, 'jabłko', 'jabłka', 'jabłek') + '. Opiekunka chce przygotować jak najwięcej jednakowych misek dla świnek, wykorzystując wszystko. Ile misek przygotuje?',
    nww: (a, b) => 'Świnka Pola tarza się w błocie co ' + a + ' ' + p(a, 'minutę', 'minuty', 'minut') + ', a świnka Kropka co ' + b + ' ' + p(b, 'minutę', 'minuty', 'minut') + '. Właśnie zrobiły to razem. Po ilu minutach znów wskoczą do błota w tej samej chwili?',
    part: (n, x) => 'Na farmie ' + V(n, 'mieszka', 'mieszkają') + ' ' + n + ' ' + p(n, 'świnka', 'świnki', 'świnek') + ', w tym ' + x + ' ' + p(x, 'prosiaczek', 'prosiaczki', 'prosiaczków') + '. Jaką częścią wszystkich świnek są dorosłe świnki?',
    pieces: (b, fx, fy) => 'Zagrodę dla świnek podzielono na ' + b + ' równych części. ' + fx + ' zagrody zajmuje błotna kałuża, a ' + fy + ' – domek. Jaka część zagrody jest wolna?',
    amt: { u: 'kg', sum: (x, y) => 'Rano świnki zjadły ' + x + ' kg karmy, a wieczorem ' + y + ' kg. Ile kilogramów karmy zjadły razem?', rest: (x, y) => 'W worku było ' + x + ' kg karmy. Świnki zjadły ' + y + ' kg. Ile kilogramów karmy zostało?' },
    route: (N, f) => ({ t: 'Ścieżka wokół farmy ma ' + N + ' m. Świnka przebiegła już ' + f + ' ścieżki. Ile metrów zostało?', u: 'm' }),
    mover: [['Świnka', 'biegła', [8, 10, 12], 'f'], ['Traktor z karmą', 'jechał', [15, 20, 25], 'm'], ['Bus do minizoo', 'jechał', [50, 60, 70], 'm']],
    count: (n) => 'Minizoo ze świnkami w tym roku ' + V(n, 'odwiedziło', 'odwiedziły') + ' ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile jabłek zjadły świnki w ciągu tygodnia.', l: ['Pola', 'Kropka', 'Fistaszek', 'Różyczka'], one: (a) => 'Ile jabłek zjadła świnka ' + a + '?', more: (a, b) => 'O ile więcej jabłek zjadła świnka ' + a + ' niż ' + b + '?', all: 'Ile jabłek zjadły wszystkie świnki razem?' } });

  // literatura młodzieżowa – zadania nawiązują do popularnych serii (klany leśnych kotów, obóz herosów, rezerwat magicznych stworzeń)
  add({ id: 'literatura', k2t: ['zakładkę do książki', 'zakładki do książki', 'zakładek do książki'], name: 'Literatura młodzieżowa', ico: '📚',
    items: [['tom sagi', 'tom sagi', 3990], ['zakładka do książki', 'zakładkę do książki', 590], ['koszulka Obozu Herosów', 'koszulkę Obozu Herosów', 5990], ['mapa magicznego rezerwatu', 'mapę magicznego rezerwatu', 1490], ['notes czytelnika', 'notes czytelnika', 1290], ['figurka kota wojownika', 'figurkę kota wojownika', 2490]],
    grp: (a, b) => 'Do Obozu Herosów przybyło ' + a + ' ' + p(a, 'półbóg', 'półbogów', 'półbogów') + '. W jednym domku mieszka ' + b + ' herosów. Ile domków trzeba przygotować, żeby każdy miał miejsce?',
    per: (a, b) => 'Patrol łowiecki Klanu Pioruna upolował ' + a + ' ' + p(a, 'mysz', 'myszy', 'myszy') + '. Każdy starszy kot w obozie dostaje ' + b + '. Ilu starszych dostanie pełną porcję?',
    nwd: (a, b) => 'Opiekunowie magicznego rezerwatu mają ' + a + ' ' + p(a, 'fiolkę', 'fiolki', 'fiolek') + ' mleka dla wróżek i ' + b + ' ' + p(b, 'kryształ ochronny', 'kryształy ochronne', 'kryształów ochronnych') + '. Chcą przygotować jak najwięcej jednakowych zestawów, wykorzystując wszystko. Ile będzie zestawów?',
    nww: (a, b) => 'Strażnicy Klanu Pioruna zmieniają się co ' + a + ' ' + p(a, 'godzinę', 'godziny', 'godzin') + ', a strażnicy Klanu Rzeki co ' + b + ' ' + p(b, 'godzinę', 'godziny', 'godzin') + '. O świcie zmienili się jednocześnie. Po ilu godzinach znów zmienią się w tej samej chwili?',
    part: (n, x) => 'W Obozie Herosów trenuje ' + n + ' ' + p(n, 'półbóg', 'półbogów', 'półbogów') + ', z czego ' + x + ' to dzieci Ateny. Jaką częścią obozowiczów są pozostali?',
    pieces: (b, fx, fy) => 'Mapę magicznego rezerwatu podzielono na ' + b + ' równych pól. Kendra zbadała ' + fx + ' rezerwatu, a Seth ' + fy + ' rezerwatu. Jaka część rezerwatu jest jeszcze niezbadana?',
    amt: { u: 'l', sum: (x, y) => 'Do eliksiru dla wróżek dodano ' + x + ' l rosy i ' + y + ' l nektaru. Ile litrów płynów jest w eliksirze?', rest: (x, y) => 'Kocioł mieści ' + x + ' l eliksiru. Wlano już ' + y + ' l. Ile litrów można jeszcze dolać?' },
    route: (N, f) => ({ t: 'Droga z obozu klanu do Księżycowego Kamienia ma ' + N + ' km. Koty przeszły już ' + f + ' drogi. Ile kilometrów zostało?', u: 'km' }),
    mover: [['Pegaz z herosem', 'leciał', [60, 80, 100], 'm'], ['Kot wojownik', 'biegł', [10, 12, 15], 'm'], ['Rydwan z obozu', 'jechał', [30, 40, 50], 'm']],
    count: (n) => 'Najnowszy tom ulubionej sagi kupiło w pierwszym tygodniu ' + os(n) + '.',
    chart: { t: 'Diagram pokazuje, ile zwierzyny przyniosły patrole czterech klanów.', l: ['Pioruna', 'Rzeki', 'Wiatru', 'Cienia'], one: (a) => 'Ile zwierzyny przyniósł patrol Klanu ' + a + '?', more: (a, b) => 'O ile więcej zwierzyny przyniósł patrol Klanu ' + a + ' niż Klanu ' + b + '?', all: 'Ile zwierzyny przyniosły wszystkie patrole razem?' } });

  MP.THEMES = T;
  MP.THEME_LIST = Object.keys(T).filter(k => !T[k].hidden);
  MP.interests = [];             // ustawiane przez UI z profilu ucznia
  MP.curTheme = T.szkola;        // motyw bieżącego zadania (ustawiany przez buildItem)
  MP.th = () => { MP.themeUsed = true; return MP.curTheme || T.szkola; };
  // ---------- zadania z treścią kl. 1–3: wiele przedmiotów na każde zainteresowanie i różne historyjki ----------
  // formy: [biernik l.poj. (1), l.mn. (2–4), dopełniacz l.mn. (5+)]; „w grze” = przedmiot wirtualny (bez pudełek i stołów)
  const N3 = (s) => s.split('|').map(x => x.split('/'));
  const K2N = {
    szkola: N3('naklejkę/naklejki/naklejek|kredkę/kredki/kredek|zeszyt/zeszyty/zeszytów|gumkę/gumki/gumek|ołówek/ołówki/ołówków'),
    kosmos: N3('naklejkę z rakietą/naklejki z rakietami/naklejek z rakietami|kartę z planetą/karty z planetami/kart z planetami|świecącą gwiazdkę/świecące gwiazdki/świecących gwiazdek|naszywkę misji/naszywki misji/naszywek misji|model rakiety/modele rakiet/modeli rakiet'),
    ryby: N3('robaka na przynętę/robaki na przynętę/robaków na przynętę|haczyk/haczyki/haczyków|spławik/spławiki/spławików|błystkę/błystki/błystek|ciężarek/ciężarki/ciężarków'),
    tornada: N3('zdjęcie burzy/zdjęcia burzy/zdjęć burzy|naklejkę z piorunem/naklejki z piorunami/naklejek z piorunami|kartę z chmurą/karty z chmurami/kart z chmurami|rysunek tornada/rysunki tornad/rysunków tornad|wiatraczek/wiatraczki/wiatraczków'),
    pilka: N3('karteczkę z piłkarzem/karteczki z piłkarzami/karteczek z piłkarzami|piłkę/piłki/piłek|koszulkę/koszulki/koszulek|szalik kibica/szaliki kibica/szalików kibica|bilet na mecz/bilety na mecz/biletów na mecz'),
    samoloty: N3('papierowy samolot/papierowe samoloty/papierowych samolotów|model samolotu/modele samolotów/modeli samolotów|naklejkę z samolotem/naklejki z samolotami/naklejek z samolotami|zdjęcie samolotu/zdjęcia samolotów/zdjęć samolotów|bilet lotniczy/bilety lotnicze/biletów lotniczych'),
    gry: N3('monetę w grze/monety w grze/monet w grze|diament w grze/diamenty w grze/diamentów w grze|skrzynkę ze skarbem w grze/skrzynki ze skarbem w grze/skrzynek ze skarbem w grze|kartę z bohaterem/karty z bohaterami/kart z bohaterami|figurkę z gry/figurki z gry/figurek z gry'),
    zwierzeta: N3('chrupkę dla psa/chrupki dla psa/chrupek dla psa|smakołyk dla kota/smakołyki dla kota/smakołyków dla kota|marchewkę dla królika/marchewki dla królika/marchewek dla królika|ziarenko dla chomika/ziarenka dla chomika/ziarenek dla chomika|naklejkę ze zwierzątkiem/naklejki ze zwierzątkami/naklejek ze zwierzątkami'),
    dinozaury: N3('figurkę dinozaura/figurki dinozaurów/figurek dinozaurów|skamielinę/skamieliny/skamielin|kartę z dinozaurem/karty z dinozaurami/kart z dinozaurami|jajo dinozaura/jaja dinozaurów/jaj dinozaurów|naklejkę z T-Reksem/naklejki z T-Reksem/naklejek z T-Reksem'),
    muzyka: N3('kostkę do gitary/kostki do gitary/kostek do gitary|płytę/płyty/płyt|strunę/struny/strun|bilet na koncert/bilety na koncert/biletów na koncert|naklejkę z nutką/naklejki z nutkami/naklejek z nutkami'),
    gotowanie: N3('ciasteczko/ciasteczka/ciasteczek|babeczkę/babeczki/babeczek|truskawkę/truskawki/truskawek|jajko/jajka/jajek|naleśnik/naleśniki/naleśników'),
    rower: N3('odblask/odblaski/odblasków|naklejkę na rower/naklejki na rower/naklejek na rower|dzwonek rowerowy/dzwonki rowerowe/dzwonków rowerowych|dętkę/dętki/dętek|kółko do hulajnogi/kółka do hulajnogi/kółek do hulajnogi'),
    wyscigi: N3('resoraka/resoraki/resoraków|oponę/opony/opon|puchar/puchary/pucharów|flagę w szachownicę/flagi w szachownicę/flag w szachownicę|bilet na wyścig/bilety na wyścig/biletów na wyścig'),
    klocki: N3('klocek/klocki/klocków|ludzika z klocków/ludziki z klocków/ludzików z klocków|płytkę konstrukcyjną/płytki konstrukcyjne/płytek konstrukcyjnych|okienko z klocków/okienka z klocków/okienek z klocków|kółko z klocków/kółka z klocków/kółek z klocków'),
    oceany: N3('muszelkę/muszelki/muszelek|rozgwiazdę z plastiku/rozgwiazdy z plastiku/rozgwiazd z plastiku|perłę/perły/pereł|kamyk z plaży/kamyki z plaży/kamyków z plaży|naklejkę z rybką/naklejki z rybkami/naklejek z rybkami'),
    gory: N3('kamyk/kamyki/kamyków|szyszkę/szyszki/szyszek|karabińczyk/karabińczyki/karabińczyków|odznakę turystyczną/odznaki turystyczne/odznak turystycznych|pocztówkę z gór/pocztówki z gór/pocztówek z gór'),
    kosz: N3('piłkę do kosza/piłki do kosza/piłek do kosza|kartę z koszykarzem/karty z koszykarzami/kart z koszykarzami|opaskę na rękę/opaski na rękę/opasek na rękę|bilet na mecz/bilety na mecz/biletów na mecz|koszulkę drużyny/koszulki drużyny/koszulek drużyny'),
    rysowanie: N3('kredkę/kredki/kredek|flamaster/flamastry/flamastrów|kartkę/kartki/kartek|komiks/komiksy/komiksów|pędzelek/pędzelki/pędzelków'),
    konie: N3('marchewkę dla konia/marchewki dla konia/marchewek dla konia|kostkę cukru/kostki cukru/kostek cukru|podkowę/podkowy/podków|rozetę z zawodów/rozety z zawodów/rozet z zawodów|jabłko dla konia/jabłka dla konia/jabłek dla konia'),
    taniec: N3('cekin/cekiny/cekinów|wstążkę/wstążki/wstążek|spinkę do włosów/spinki do włosów/spinek do włosów|medal/medale/medali|bilet na pokaz/bilety na pokaz/biletów na pokaz'),
    moda: N3('guzik/guziki/guzików|łatkę/łatki/łatek|szpulkę nici/szpulki nici/szpulek nici|wieszak/wieszaki/wieszaków|kawałek materiału/kawałki materiału/kawałków materiału'),
    lyzwy: N3('naklejkę z łyżwą/naklejki z łyżwami/naklejek z łyżwami|medal/medale/medali|wstążkę do gimnastyki/wstążki do gimnastyki/wstążek do gimnastyki|bilet na lodowisko/bilety na lodowisko/biletów na lodowisko|ochraniacz/ochraniacze/ochraniaczy'),
    ogrod: N3('nasionko/nasionka/nasionek|doniczkę/doniczki/doniczek|tulipana/tulipany/tulipanów|sadzonkę/sadzonki/sadzonek|truskawkę/truskawki/truskawek'),
    teatr: N3('bilet do kina/bilety do kina/biletów do kina|maskę/maski/masek|kostium/kostiumy/kostiumów|plakat/plakaty/plakatów|bilet do teatru/bilety do teatru/biletów do teatru'),
    podroze: N3('pocztówkę/pocztówki/pocztówek|magnes na lodówkę/magnesy na lodówkę/magnesów na lodówkę|znaczek/znaczki/znaczków|zdjęcie z podróży/zdjęcia z podróży/zdjęć z podróży|muszelkę/muszelki/muszelek'),
    eksperymenty: N3('probówkę/probówki/probówek|magnes/magnesy/magnesów|kryształ/kryształy/kryształów|baterię/baterie/baterii|szkiełko/szkiełka/szkiełek'),
    rekodzielo: N3('koralik/koraliki/koralików|bransoletkę/bransoletki/bransoletek|kłębek włóczki/kłębki włóczki/kłębków włóczki|pompon/pompony/pomponów|guzik/guziki/guzików'),
    siatkowka: N3('piłkę do siatkówki/piłki do siatkówki/piłek do siatkówki|kartę z siatkarką/karty z siatkarkami/kart z siatkarkami|nakolannik/nakolanniki/nakolanników|bilet na mecz/bilety na mecz/biletów na mecz|koszulkę drużyny/koszulki drużyny/koszulek drużyny'),
    swinki: N3('jabłko dla świnki/jabłka dla świnki/jabłek dla świnki|marchewkę dla świnki/marchewki dla świnki/marchewek dla świnki|naklejkę ze świnką/naklejki ze świnkami/naklejek ze świnkami|maskotkę świnki/maskotki świnek/maskotek świnek|kolbę kukurydzy/kolby kukurydzy/kolb kukurydzy'),
    literatura: N3('zakładkę do książki/zakładki do książki/zakładek do książki|książkę/książki/książek|komiks/komiksy/komiksów|naklejkę z bohaterem/naklejki z bohaterami/naklejek z bohaterami|pocztówkę z ilustracją/pocztówki z ilustracjami/pocztówek z ilustracjami'),
  };
  Object.keys(K2N).forEach(k => { if (T[k]) T[k].k2n = K2N[k]; });
  // przedmiot do zadania: losowy z listy motywu bieżącego zadania
  MP.k2noun = (r, real) => { const th = MP.th(); let L = th.k2n || [th.k2t || T.szkola.k2t]; if (real) { const L2 = L.filter(w => !/ w grze$/.test(w[0])); L = L2.length ? L2 : T.szkola.k2n; } return r.pick(L); }; // real: bez przedmiotów z gier (nie kupujemy ich za prawdziwe pieniądze)
  const virt = (W) => / w grze$/.test(W[0]);
  const V2 = (n, sg, pl) => few(n) ? pl : sg; // zgoda czasownika z liczbą: „leżą 3”, „leży 5”
  const DEFKIDS = [['Ola', 'f'], ['Kuba', 'm'], ['Zosia', 'f'], ['Antek', 'm'], ['Hania', 'f'], ['Staś', 'm'], ['Lena', 'f'], ['Franek', 'm'], ['Maja', 'f'], ['Tymek', 'm']];
  const vg = (g, m, f) => g === 'f' ? f : m;
  // historyjka do działania: op = add (a + b), sub (a − b, a > b), mul (a grup po b), div (a·b rozdzielone na b → a).
  // Zwraca { prompt, ans – zdanie odpowiedzi, h – pierwsza wskazówka, W – przedmiot }. Liczby się nie zmieniają.
  MP.wordAS = (r, a, b, op) => {
    const W = MP.k2noun(r), v = virt(W), sh = (f) => f.replace(/ (w|z|ze|dla|na|do) .*$/, ''), WS = W.map(sh);
    const t = (n) => n + ' ' + p(n, W[0], W[1], W[2]), ts = (n) => n + ' ' + p(n, WS[0], WS[1], WS[2]), G = WS[2]; // pełna nazwa raz, potem krótka: „4 diamenty w grze… ile diamentów”
    const [nm, g] = MP.pickKid(r, DEFKIDS), [nm2] = MP.pickKid(r, DEFKIDS, nm);
    const S = (arr) => { const ok = arr.filter(x => !(v && x.phys) && !(x.virt && !v)); return r.pick(ok); };
    if (op === 'add') { const s = a + b; const T2 = [
      { q: nm + ' ' + vg(g, 'miał', 'miała') + ' ' + t(a) + '. ' + vg(g, 'Dostał', 'Dostała') + ' jeszcze ' + ts(b) + '. Ile ' + G + ' ma teraz?', ans: nm + ' ma ' + ts(s) + '.', h: 'Czy teraz ma więcej, czy mniej? Więcej – dodajemy.' },
      { q: 'Rano ' + nm + ' ' + vg(g, 'dostał', 'dostała') + ' od babci ' + t(a) + ', a po południu od dziadka ' + ts(b) + '. Ile ' + G + ' ' + vg(g, 'dostał', 'dostała') + ' razem?', ans: 'razem ' + ts(s) + '.', h: 'Od babci i od dziadka – łączymy, czyli dodajemy.' },
      { q: nm + ' ma ' + t(a) + ', a ' + nm2 + ' – ' + ts(b) + '. Ile ' + G + ' mają razem?', ans: 'razem mają ' + ts(s) + '.', h: '„Razem” – dodajemy.' },
      { q: 'W poniedziałek ' + nm + ' ' + vg(g, 'kupił', 'kupiła') + ' ' + t(a) + ', a we wtorek jeszcze ' + ts(b) + '. Ile ' + G + ' ' + vg(g, 'kupił', 'kupiła') + ' w sumie?', ans: 'w sumie ' + ts(s) + '.', h: 'Zakupy z dwóch dni łączymy – dodajemy.', phys: true },
      { q: 'W pudełku ' + V2(a, 'było', 'były') + ' ' + t(a) + '. ' + nm + ' ' + vg(g, 'dołożył', 'dołożyła') + ' ' + ts(b) + '. Ile ' + G + ' jest teraz w pudełku?', ans: 'w pudełku jest ' + ts(s) + '.', h: 'Dołożono – jest więcej, więc dodajemy.', phys: true },
      { q: nm + ' ' + vg(g, 'wygrał', 'wygrała') + ' w konkursie ' + t(b) + '. Wcześniej ' + vg(g, 'miał', 'miała') + ' ' + ts(a) + '. Ile ' + G + ' ma teraz?', ans: nm + ' ma ' + ts(s) + '.', h: 'Doszło więcej – dodajemy. Kolejność liczb w zadaniu nie ma znaczenia.' },
    ]; const x = S(T2); return { prompt: x.q, ans: x.ans, h: x.h, W }; }
    if (op === 'sub') { const d = a - b; const T2 = [
      { q: nm + ' ' + vg(g, 'miał', 'miała') + ' ' + t(a) + '. ' + vg(g, 'Dał', 'Dała') + ' ' + r.pick(['koledze', 'koleżance', 'młodszemu bratu', 'siostrze']) + ' ' + ts(b) + '. Ile ' + G + ' ' + vg(g, 'mu', 'jej') + ' zostało?', ans: 'zostało ' + ts(d) + '.', h: 'Zostało więcej czy mniej? Mniej – odejmujemy.' },
      { q: 'W pudełku ' + V2(a, 'było', 'były') + ' ' + t(a) + '. ' + nm + ' ' + vg(g, 'wyjął', 'wyjęła') + ' ' + ts(b) + '. Ile ' + G + ' zostało w pudełku?', ans: 'w pudełku zostało ' + ts(d) + '.', h: 'Wyjęto część – zostało mniej, więc odejmujemy.', phys: true },
      { q: nm + ' ma ' + t(a) + ', a ' + nm2 + ' – ' + ts(b) + '. O ile więcej ' + G + ' ma ' + nm + '?', ans: 'o ' + d + ' więcej.', h: '„O ile więcej” – sprawdzamy różnicę, czyli odejmujemy.' },
      { q: nm + ' chce mieć ' + t(a) + '. Ma już ' + ts(b) + '. Ile ' + G + ' jeszcze ' + vg(g, 'mu', 'jej') + ' brakuje?', ans: 'brakuje ' + ts(d) + '.', h: 'Ile brakuje do ' + a + '? Odejmujemy to, co już jest.' },
      { q: 'Na urodzinach ' + nm + ' ' + vg(g, 'rozdał', 'rozdała') + ' gościom ' + t(b) + ' ze swoich ' + a + ' ' + G + '. Ile ' + G + ' ' + vg(g, 'mu', 'jej') + ' zostało?', ans: 'zostało ' + ts(d) + '.', h: 'Rozdane ubywa – odejmujemy.', phys: true },
      { q: nm + ' ' + vg(g, 'miał', 'miała') + ' ' + t(a) + '. ' + vg(g, 'Podarował', 'Podarowała') + ' ' + ts(b) + ' na szkolny kiermasz. Ile ' + G + ' ' + vg(g, 'mu', 'jej') + ' zostało?', ans: 'zostało ' + ts(d) + '.', h: 'Podarowane ubywa – odejmujemy.', phys: true },
      { q: nm + ' ' + vg(g, 'miał', 'miała') + ' ' + t(a) + ' i ' + vg(g, 'wydał', 'wydała') + ' ' + ts(b) + ' w sklepie w grze. Ile ' + G + ' ' + vg(g, 'mu', 'jej') + ' zostało?', ans: 'zostało ' + ts(d) + '.', h: 'Wydane ubywa – odejmujemy.', virt: true },
    ]; const x = S(T2); return { prompt: x.q, ans: x.ans, h: x.h, W }; }
    if (op === 'mul') { const m = a * b; const T2 = [
      { q: 'W każdym z ' + a + ' pudełek jest po ' + t(b) + '. Ile ' + G + ' jest we wszystkich pudełkach?', ans: 'razem ' + ts(m) + '.', h: 'Każde pudełko ma tyle samo – to mnożenie.', phys: true },
      { q: 'Przez ' + a + ' dni ' + nm + ' ' + vg(g, 'odkładał', 'odkładała') + ' codziennie po ' + t(b) + '. Ile ' + G + ' ' + vg(g, 'odłożył', 'odłożyła') + ' razem?', ans: 'razem ' + ts(m) + '.', h: 'Codziennie tyle samo – to mnożenie.' },
      { q: a + ' dzieci dostało po ' + t(b) + '. Ile ' + G + ' dostały wszystkie dzieci razem?', ans: 'razem ' + ts(m) + '.', h: 'Każde dziecko dostało tyle samo – to mnożenie.' },
      { q: 'Na ' + a + ' półkach leży po ' + t(b) + '. Ile ' + G + ' leży na wszystkich półkach?', ans: 'razem ' + ts(m) + '.', h: 'Na każdej półce tyle samo – to mnożenie.', phys: true },
    ]; const x = S(T2); return { prompt: x.q, ans: x.ans, h: x.h, W }; }
    const tot = a * b; const T2 = [
      { q: nm + ' ' + vg(g, 'rozdzielił', 'rozdzieliła') + ' ' + t(tot) + ' po równo między ' + b + ' ' + p(b, 'dziecko', 'dzieci', 'dzieci') + '. Ile ' + G + ' dostało każde dziecko?', ans: 'każde dziecko dostało ' + ts(a) + '.', h: 'Dzielimy po równo – to dzielenie.' },
      { q: nm + ' ' + vg(g, 'pakuje', 'pakuje') + ' ' + t(tot) + ' do woreczków, po ' + b + ' do każdego. Ile woreczków zapełni?', ans: a + ' ' + p(a, 'woreczek', 'woreczki', 'woreczków') + '.', h: 'Ile razy ' + b + ' mieści się w ' + tot + '? To dzielenie.', phys: true },
      { q: t(tot).replace(/^./, (c) => c.toUpperCase()) + ' trzeba podzielić po równo na ' + b + ' ' + p(b, 'drużynę', 'drużyny', 'drużyn') + '. Ile ' + G + ' dostanie każda drużyna?', ans: 'każda drużyna dostanie ' + ts(a) + '.', h: 'Po równo na drużyny – to dzielenie.' },
    ]; const x = S(T2); return { prompt: x.q, ans: x.ans, h: x.h, W, tot };
  };
  // historyjka z zainteresowań / bliskich osób do działania pisemnego (kl. 4–6); działanie zostaje pod spodem, żeby ćwiczyć ten sam rachunek
  MP.storyOp = (r, a, b, op, sign) => {
    const th = MP.curTheme; if ((!th || th.id === 'szkola') && !(MP.people || []).length) return null;
    const big = op === 'mul' || op === 'div' ? a * b : Math.max(a, b); if (big > 300) return null; // „5177 piłek” brzmi absurdalnie – duże liczby zostają bez historyjki
    if (!r.chance(0.4)) return null; const x = MP.wordAS(r, a, b, op); return x.prompt + '<br><b>' + sign + '</b>';
  };
  // krótka historyjka do „Oblicz” w kl. 1–3 (z zainteresowań; null = samo działanie). Losowanie na końcu generatora.
  MP.storyAS = (r, a, b, sub) => {
    const th = MP.curTheme; if (!th || th.id === 'szkola' || !r.chance(0.4)) return null;
    const x = MP.wordAS(r, a, b, sub ? 'sub' : 'add');
    return x.prompt + '<br><b>' + a + (sub ? ' − ' : ' + ') + b + ' = ?</b>';
  };
})(MP);
