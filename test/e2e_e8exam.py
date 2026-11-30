# Próbny egzamin ósmoklasisty (kl. 7–8): start, odpowiedzi różnych form, wynik w działach, brak dla młodszych klas
import asyncio
from e2e2 import onboard
from playwright.async_api import async_playwright
res = []
def ok(c, m): res.append((bool(c), m)); print(('  ✓ ' if c else '  ✗ ') + m)
async def kid(b, g, errs):
    pg = await (await b.new_context(viewport={'width': 390, 'height': 860}, has_touch=True)).new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400); await onboard(pg, 'Ola', g, ['muzyka'])
    if await pg.locator('[data-act=welcomed]').count(): await pg.click('[data-act=welcomed]')
    await pg.evaluate("window.__mp.go('sprawdzian')"); await pg.wait_for_timeout(200); return pg
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); errs = []
        pg6 = await kid(b, 6, errs); ok(await pg6.locator('.e8card').count() == 0, 'kl. 6: brak próbnego egzaminu ósmoklasisty'); await pg6.context.close()
        pg = await kid(b, 8, errs)
        ok(await pg.locator('.e8card [data-act=e8start]').count() == 1, 'kl. 8: karta „Próbny egzamin ósmoklasisty” w zakładce Sprawdzian')
        await pg.screenshot(path='/home/claude/ux/e8card.png')
        await pg.select_option('#e8tl', '170'); await pg.click('[data-act=e8start]'); await pg.wait_for_timeout(300)
        X = await pg.evaluate("(()=>{const X=window.__mp.S.e8.exam; return {n:X.specs.length, pts:X.specs.reduce((a,s)=>a+s.pts,0), limit:X.limit, open:X.specs.filter(s=>s.open).length}})()")
        ok(X['n'] == 21 and X['pts'] == 30 and X['open'] == 6 and X['limit'] == 170, f'arkusz: {X["n"]} zadań, {X["pts"]} pkt, otwartych {X["open"]}, czas {X["limit"]} min')
        tm = await pg.inner_text('#timer'); ok(tm.startswith('16') or tm.startswith('17'), f'zegar odlicza od 170 min ({tm})')
        # odpowiedz poprawnie na wszystkie zamknięte, na otwarte – pierwsze dwa poprawnie, reszta pusta
        sol = await pg.evaluate("(()=>window.__mp.S.e8.exam.specs.map(sp=>{const it=MP.engine.buildItem(sp); const a=it.answer; return {t:it.type, a: a.kind==='choice'?a.correct: a.kind==='rows'?a.correct: MP.util.plain(MP.util.fmtNum(a.value))};}))()")
        types = set()
        for i, s in enumerate(sol):
            types.add(s['t'])
            if s['t'] == 'choice': await pg.click(f'[data-opt="{s["a"]}"]')
            elif s['t'] in ('pf', 'ab', 'tn'):
                for r_, c in enumerate(s['a']): await pg.click(f'[data-rsel="{r_}:{c}"]')
            elif s['t'] == 'input' and i < 17:
                await pg.fill('#inp', s['a'])
            if i == 3: await pg.screenshot(path='/home/claude/ux/e8exam.png')
            if i < 20: await pg.click('[data-act=exnext]'); await pg.wait_for_timeout(60)
        ok({'choice', 'input'} <= types and len(types & {'pf', 'ab', 'tn'}) >= 1, 'w arkuszu są różne formy: ' + ', '.join(sorted(types)))
        await pg.click('[data-act=exfinish]'); await pg.wait_for_timeout(150)
        if await pg.locator('.modal [data-y]').count(): await pg.click('.modal [data-y]')
        await pg.wait_for_timeout(300)
        t = await pg.inner_text('#app')
        ok('Wynik próbnego egzaminu ósmoklasisty' in t and 'Wynik w działach' in t, 'ekran wyniku z podziałem na działy')
        r = await pg.evaluate("(()=>{const x=window.__mp.S.exams.slice(-1)[0]; return {pts:x.pts,max:x.max,e8:x.e8}})()")
        exp = 15 + sum(1 for _ in [0]) * 0
        ok(r['e8'] and r['max'] == 30 and r['pts'] >= 15 + 4, f'punkty: {r["pts"]}/{r["max"]} (zamknięte 15/15 + 2 otwarte)')
        ok(await pg.evaluate("window.__mp.S.e8.exam") is None, 'egzamin zamknięty, wynik zapisany')
        await pg.evaluate("window.__mp.go('sprawdzian')"); await pg.wait_for_timeout(150)
        ok('pkt' in await pg.inner_text('.e8card'), 'karta pokazuje poprzedni wynik')
        await pg.screenshot(path='/home/claude/ux/e8res.png', full_page=False)
        ok(not errs, 'brak błędów JS ' + str(errs[:2]))
        await b.close()
    bad = [m for c, m in res if not c]; print(f'\nWYNIK: {len(res) - len(bad)}/{len(res)}')
asyncio.run(main())
