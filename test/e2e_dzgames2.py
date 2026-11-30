# Minigry dopasowane do działów (kl. 2, 3, 5, 6): każdy silnik da się przejść na telefonie
import asyncio, itertools
from e2e2 import onboard
from playwright.async_api import async_playwright
res = []
def ok(c, m): res.append((bool(c), m)); print(('  ✓ ' if c else '  ✗ ') + m)
async def play(pg, eng):
    if eng == 'memory':
        ks = await pg.evaluate("[...document.querySelectorAll('.mcard')].map(b=>b.dataset.k)")
        done = set()
        for k in ks:
            if k in done: continue
            idx = [i for i, x in enumerate(ks) if x == k]
            await pg.click(f'.mcard[data-i="{idx[0]}"]'); await pg.click(f'.mcard[data-i="{idx[1]}"]'); done.add(k); await pg.wait_for_timeout(60)
        await pg.wait_for_timeout(700)
        return await pg.locator('.gend:not([hidden])').count() == 1
    if eng == 'combo':
        for _ in range(3):
            st = await pg.evaluate("(()=>({t:+document.querySelector('.ctgt b').textContent.replace(/[^0-9]/g,''), v:[...document.querySelectorAll('.ctile')].map(b=>+b.dataset.v), mul: !!document.querySelector('.ctgt').textContent.match(/Iloczyn/)}))()")
            sol = None
            for r in ([2] if st['mul'] else [2, 3]):
                for c in itertools.combinations(range(9), r):
                    vals = [st['v'][i] for i in c]
                    val = vals[0] * vals[1] if st['mul'] else sum(vals)
                    if val == st['t']: sol = c; break
                if sol: break
            if not sol: return False
            for i in sol: await pg.click(f'.ctile[data-i="{i}"]')
            await pg.wait_for_timeout(450)
        return int(await pg.inner_text('.gsc')) >= 3
    if eng == 'axis':
        for _ in range(2):
            await pg.click('[data-stop]'); await pg.wait_for_timeout(1300)
        return await pg.locator('.atgt b').count() == 1
    # catch
    await pg.wait_for_timeout(2500); n = await pg.locator('.gitem').count(); return n >= 1
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); errs = []
        for g in (2, 3, 5, 6):
            pg = await (await b.new_context(viewport={'width': 390, 'height': 860}, has_touch=True)).new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400); await onboard(pg, 'Test', g, ['pilka'])
            if await pg.locator('[data-act=welcomed]').count(): await pg.click('[data-act=welcomed]')
            dzs = await pg.evaluate("MP.DZIALY.filter(z=>MP.games.forDz(z.id)).map(z=>[z.id, MP.games._dz[z.id].map(f=>f().engine||'catch')])")
            ok(len(dzs) == await pg.evaluate("MP.DZIALY.length"), f'kl. {g}: każdy dział ma swoją grę ({len(dzs)} działów)')
            seen = set(); bad = []
            for dz, engs in dzs:
                for e in engs:
                    for attempt in range(8):
                        await pg.evaluate(f"window.__mp.go('game', {{dz:'{dz}', back:{{name:'start'}}}})"); await pg.wait_for_timeout(120)
                        cur = await pg.evaluate("document.querySelector('.game').className.match(/g-(\\w+)/)[1]")
                        if cur == e: break
                    await pg.click('[data-g=go]'); await pg.wait_for_timeout(200)
                    w = await pg.evaluate("document.documentElement.scrollWidth")
                    good = await play(pg, e)
                    if not good or w > 392: bad.append(f'{dz}/{e} (szer. {w})')
                    if e not in seen: await pg.screenshot(path=f'/home/claude/ux/game_{g}_{e}.png'); seen.add(e)
            ok(not bad, f'kl. {g}: wszystkie gry działają i mieszczą się na telefonie' + (' – problemy: ' + ', '.join(bad) if bad else f' ({", ".join(sorted(seen))})'))
            await pg.context.close()
        ok(not errs, 'brak błędów JS ' + str(errs[:3]))
        await b.close()
    bad = [m for c, m in res if not c]; print(f'\nWYNIK: {len(res) - len(bad)}/{len(res)}')
asyncio.run(main())
