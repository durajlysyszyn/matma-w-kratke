# Klasówka jak w szkole: test diagnostyczny → wynik → plan → próbny sprawdzian (telefon 360 px), kl. 2 i 5
import asyncio
from playwright.async_api import async_playwright
from e2e2 import onboard
R = []
def ok(c, m): R.append(c); print(('  ✓ ' if c else '  ✗ ') + m)
async def txt(pg): return await pg.inner_text('#app')
async def answer_some(pg, k):
    if await pg.locator('#ans [data-opt]').count(): await pg.locator('#ans [data-opt]').first.click(); return
    if await pg.locator('#ans .rsel button, #ans [data-rsel]').count(): await pg.locator('#ans .rsel button, #ans [data-rsel]').first.click(); return
    if await pg.locator('#inp').count(): await pg.click('#inp'); await pg.keyboard.type(str(k + 1)); return
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); errs = []
        for g, dz in ((5, 'Ułamki zwykłe'), (2, 'Dodawanie i odejmowanie')):
            print(f'— klasa {g}, dział „{dz}”')
            pg = await (await b.new_context(viewport={'width': 360, 'height': 740}, is_mobile=True, has_touch=True)).new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400); await onboard(pg, 'Ola', g, ['zwierzeta'])
            if await pg.locator('[data-act=welcomed]').count(): await pg.click('[data-act=welcomed]')
            await pg.evaluate("window.__mp.go('sprawdzian')"); await pg.wait_for_timeout(200)
            det = pg.locator('#prepform details', has_text=dz).first; await det.locator('input.alldz').click()
            await pg.click('#prepform button[type=submit]'); await pg.wait_for_timeout(300)
            t = await txt(pg); ok('Część I' in t and 'Część II' in t and ('mistrza' in t or 'chętnych' in t), 'karta kroku 1 opisuje budowę klasówki')
            await pg.screenshot(path=f'/home/claude/ux/kl{g}_karta.png', full_page=True)
            await pg.click('[data-act=prepdiag]'); await pg.wait_for_timeout(400)
            specs = await pg.evaluate("window.__mp.S.prep.exam.specs.map(s=>({p:s.part,b:!!s.bonus,pts:s.pts}))")
            n = len(specs); nm = len([s for s in specs if not s['b']])
            ok(specs[-1]['b'] and all(specs[i]['p'] <= specs[i + 1]['p'] for i in range(n - 1)), f'{n} zadań: część I ({len([s for s in specs if s["p"]==1])}), część II ({len([s for s in specs if s["p"]==2])}), dodatkowe na końcu')
            t = await txt(pg); ok('Część I · zadania zamknięte' in t and 'Zadanie 1 z ' + str(nm) in t, 'pierwsze zadanie: nagłówek części I i numeracja „1 z ' + str(nm) + '”')
            ok(await pg.locator('.qnav button').count() == n, 'pasek numerów zadań (można przeskakiwać)')
            await pg.screenshot(path=f'/home/claude/ux/kl{g}_zad1.png')
            ok(await pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), 'nic nie wystaje poza ekran (360 px)')
            for k in range(n):
                await answer_some(pg, k)
                sp = specs[k]
                if k + 1 < n and specs[k + 1]['p'] == 2 and sp['p'] == 1:
                    await pg.click('[data-act=exnext]'); await pg.wait_for_timeout(150); t = await txt(pg); ok('Część II · zadania otwarte' in t, 'przejście do części II pokazuje jej nagłówek'); await pg.screenshot(path=f'/home/claude/ux/kl{g}_cz2.png'); continue
                if k + 1 < n: await pg.click('[data-act=exnext]'); await pg.wait_for_timeout(100)
            t = await txt(pg); ok('Zadanie dodatkowe' in t and ('dla mistrza' in t or 'dla chętnych' in t), 'ostatnie: zadanie dodatkowe (⭐)'); await pg.screenshot(path=f'/home/claude/ux/kl{g}_mistrz.png')
            await pg.click('[data-qn="0"]'); await pg.wait_for_timeout(100); ok('Zadanie 1 z' in await txt(pg), 'powrót do zadania 1 z paska numerów')
            await pg.evaluate("window.__mp.S.prep.exam.start-=50*60000"); await pg.click('[data-qn="1"]'); await pg.wait_for_timeout(1300)
            tm = await pg.inner_text('#timer'); ok('czas minął' in tm and 'Zadanie 2' in await txt(pg), f'po czasie test się nie zamyka (miękki limit): „{tm}”')
            await pg.click('[data-act=exfinish]'); await pg.wait_for_timeout(200)
            if await pg.locator('.modal [data-y]').count(): await pg.click('.modal [data-y]')
            await pg.wait_for_timeout(400); t = await txt(pg)
            ok('Wynik testu diagnostycznego' in t and 'Część I · zadania zamknięte' in t and 'Część II · zadania otwarte' in t, 'wynik: punkty w części I i II')
            ok('min dłużej niż na lekcji' in t, 'wynik pokazuje przekroczenie czasu')
            ok(await pg.locator('[data-go2=sprawdzian]', has_text='plan').count() == 1, 'przycisk „Zobacz swój plan powtórki”')
            await pg.screenshot(path=f'/home/claude/ux/kl{g}_wynik.png', full_page=True)
            await pg.click('[data-go2=sprawdzian] >> text=plan'); await pg.wait_for_timeout(200); t = await txt(pg)
            ok('Krok 2' in t and 'Krok 3' in t, 'plan powtórki po teście')
            await pg.click('[data-act=examstart]'); await pg.wait_for_timeout(300)
            sp2 = await pg.evaluate("window.__mp.S.prep.exam.specs.map(s=>s.part)"); ok(sp2[0] == 1 and 3 in sp2 and not await pg.evaluate("!!window.__mp.S.prep.exam.soft"), f'próbny sprawdzian: ta sama budowa ({len(sp2)} zadań), twardy limit czasu')
            await pg.click('[data-act=exfinish]'); await pg.wait_for_timeout(200)
            if await pg.locator('.modal [data-y]').count(): await pg.click('.modal [data-y]')
            await pg.wait_for_timeout(300); t = await txt(pg); ok('Wynik próbnego sprawdzianu' in t and 'Część I' in t, 'wynik próbnego sprawdzianu z podziałem na części')
            await pg.context.close()
        ok(not errs, 'brak błędów JS: ' + str(errs[:3]))
        await b.close()
    print(f'\nWYNIK: {sum(R)}/{len(R)}')
asyncio.run(main())
