# Wszystkie działy otwarte: nowy uczeń kl. 6 w połowie roku może od razu ćwiczyć dowolny dział/temat (np. ostatni)
import asyncio
from playwright.async_api import async_playwright
from e2e2 import onboard
R = []
def ok(c, m): R.append(c); print(('  ✓ ' if c else '  ✗ ') + m)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); errs = []
        for g in (6, 5, 3, 2):
            pg = await (await b.new_context(viewport={'width': 360, 'height': 740}, is_mobile=True, has_touch=True)).new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            await pg.goto('http://localhost:8765/index.html'); await pg.wait_for_timeout(400); await onboard(pg, 'Leon', g, ['gry'])
            if await pg.locator('[data-act=welcomed]').count(): await pg.click('[data-act=welcomed]')
            info = await pg.evaluate("""()=>{const E=MP.engine,S=window.__mp.S; let gated=0, all=0; MP.DZIALY.forEach(dz=>dz.topics.forEach(t=>t.skills.filter(MP.isReady).forEach(id=>{all++; if(E.gateBlockers(S,id).length) gated++;}))); return {gated, all, last: MP.DZIALY[MP.DZIALY.length-1].id, lastName: MP.DZIALY[MP.DZIALY.length-1].name}}""")
            await pg.evaluate("d=>window.__mp.go('dzial',{id:d})", info['last']); await pg.wait_for_timeout(200)
            t = await pg.inner_text('#app'); ok('🔒' not in t, f'kl{g}: ostatni dział „{info["lastName"]}” bez kłódek (umiejętności z wymaganiami: {info["gated"]}/{info["all"]})')
            # każdy temat każdego działu: wejście i start lekcji bez przekierowania do „Najpierw podstawy”
            tops = await pg.evaluate("MP.DZIALY.flatMap(dz=>dz.topics.filter(t=>t.skills.some(MP.isReady)).map(t=>({id:t.id, sk:t.skills.filter(MP.isReady)})))")
            blocked = []; hints = 0
            for tp in tops:
                await pg.evaluate("t=>window.__mp.go('topic',{id:t})", tp['id']); await pg.wait_for_timeout(40)
                if await pg.locator('.skcard.locked').count(): blocked.append(tp['id'])
                hints += await pg.locator('.skcard', has_text='przyda się').count()
            ok(not blocked, f'kl{g}: żaden z {len(tops)} tematów nie ma zablokowanych umiejętności {blocked[:3]}')
            ok(hints > 0 or info['gated'] == 0, f'kl{g}: zamiast blokady podpowiedź „przyda się…” ({hints})')
            last = tops[-1]; await pg.evaluate("t=>window.__mp.go('topic',{id:t})", last['id']); await pg.wait_for_timeout(100)
            await pg.locator('.skcard[data-learn]').last.click(); await pg.wait_for_timeout(300)
            if await pg.locator('[data-act=cardnext]').count(): await pg.click('[data-act=cardnext]'); await pg.wait_for_timeout(200)
            for _ in range(3):
                if await pg.locator('.task').count(): break
                nx = pg.locator('[data-act=cardnext], [data-act=start], #app .bigcard .btn.pri').first
                if await nx.count(): await nx.click(); await pg.wait_for_timeout(200)
            t = await pg.inner_text('#app')
            if not await pg.locator('.task').count(): print('   EKRAN:', t[:300].replace('\n', ' | '))
            ok(await pg.locator('.task').count() > 0 and 'Najpierw podstawy' not in t, f'kl{g}: ostatnia umiejętność ostatniego tematu – lekcja startuje od razu')
            await pg.context.close()
        ok(not errs, 'brak błędów JS ' + str(errs[:3]))
        await b.close()
    print(f'\nWYNIK: {sum(R)}/{len(R)}')
asyncio.run(main())
