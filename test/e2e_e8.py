# Zadania w stylu egzaminu ósmoklasisty w przeglądarce: P/F, dokończ zdanie, TAK/NIE; nauka, test i próbny sprawdzian
import asyncio
from e2e2 import onboard
from playwright.async_api import async_playwright
res = []
def ok(c, m): res.append((bool(c), m)); print(('  ✓ ' if c else '  ✗ ') + m)
SET = """([sk, ty, seed])=>{const S=window.__mp.S; const s=S.session; const spec={kind:'item',skill:sk,d:2,type:'e8',th:'szkola',seed}; s.cur={spec,attempts:0,hints:0,solShown:false,t0:Date.now(),tl:Date.now(),resp:null,fb:null,recorded:false,done:false}; window.__mp.go('lesson',{from:'start'}); const it=MP.engine.buildItem(spec); return [it.type, it.answer.correct];}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); errs = []
        pg = await (await b.new_context(viewport={'width': 390, 'height': 860}, has_touch=True)).new_page(); pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400); await onboard(pg, 'Szymon', 7, ['pilka'])
        if await pg.locator('[data-act=welcomed]').count(): await pg.click('[data-act=welcomed]')
        await pg.evaluate("window.__mp.go('start')"); await pg.click('.nextstep [data-act=rec]'); await pg.wait_for_timeout(200)
        # znajdź ziarna dające po kolei pf, ab, tn
        seeds = await pg.evaluate("""(()=>{const out={}; for(const sk of ['mean','root_ops','div_rules','pow_rules','pyth']) for(let k=1;k<400;k++){const it=MP.engine.buildItem({kind:'item',skill:sk,d:2,type:'e8',th:'szkola',seed:k}); if(it.e8 && !out[it.type]) out[it.type]=[sk,k];} return out;})()""")
        ok(all(t in seeds for t in ['pf', 'ab', 'tn', 'choice']), 'kl. 7: są zadania P/F, dokończ zdanie, TAK/NIE i A–D: ' + str(seeds))
        for ty in ['pf', 'ab', 'tn']:
            sk, sd = seeds[ty]; info = await pg.evaluate(SET, [sk, ty, sd]); await pg.wait_for_timeout(200)
            if await pg.locator('[data-act=cardnext]').count(): await pg.click('[data-act=cardnext]'); await pg.wait_for_timeout(100)
            ok(await pg.locator('.e8tag').count() == 1 and await pg.locator('.rrow').count() == len(info[1]), f'{ty}: znaczek „jak na egzaminie” i {len(info[1])} wiersze')
            await pg.click('[data-act=checkans]'); await pg.wait_for_timeout(100)
            ok('każdym wierszu' in await pg.inner_text('.fb') or 'wierszu' in await pg.inner_text('.fb'), f'{ty}: bez zaznaczenia → prośba o zaznaczenie w każdym wierszu')
            for i, c in enumerate(info[1]): await pg.click(f'[data-rsel="{i}:{c}"]')
            if ty == 'pf': await pg.screenshot(path='/home/claude/ux/e8_pf.png', full_page=True)
            if ty == 'ab': await pg.screenshot(path='/home/claude/ux/e8_ab.png', full_page=True)
            await pg.click('[data-act=checkans]'); await pg.wait_for_timeout(200)
            fb = await pg.inner_text('.fb'); ok(await pg.locator('.rrow.rok').count() == len(info[1]), f'{ty}: poprawne odpowiedzi zaliczone, wiersze na zielono („{fb[:40]}”)')
        # zła odpowiedź – pokazuje, który wiersz był zły
        sk, sd = seeds['pf']; info = await pg.evaluate(SET, [sk, 'pf', sd]); await pg.wait_for_timeout(150)
        await pg.click(f'[data-rsel="0:{1 - info[1][0]}"]'); await pg.click(f'[data-rsel="1:{info[1][1]}"]'); await pg.click('[data-act=checkans]'); await pg.wait_for_timeout(150)
        hist = await pg.evaluate(f"window.__mp.S.skills['{sk}'].hist.slice(-1)[0]")
        ok(hist['ok'] is False and hist['ty'] == 'pf', 'zła odpowiedź zapisana jako błędna, typ pf (liczy się jak zadanie zamknięte)')
        w = await pg.evaluate("document.documentElement.scrollWidth"); ok(w <= 392, f'bez poziomego przewijania na telefonie ({w}px)')
        ok(not errs, 'brak błędów JS ' + str(errs[:2]))
        await b.close()
    bad = [m for c, m in res if not c]; print(f'\nWYNIK: {len(res) - len(bad)}/{len(res)}')
asyncio.run(main())
