# Audyt wersji mobilnej: każdy ekran × szerokości telefonów → elementy poza ekranem, małe przyciski,
# pola powodujące zoom na iPhonie, ucięty tekst, zasłonięte przyciski, okna większe niż ekran.
import asyncio, json, re, sys, collections
from playwright.async_api import async_playwright
from e2e2 import onboard, UNLOCK
from fbmock import MOCK
SIM = re.search(r'SIM = r"""(.*?)"""', open('shots.py').read(), re.S).group(1)
LOC = 'http://localhost:8765/index.html'; FB = 'http://localhost:8766/index.html'
CFG = "window.MWK_FIREBASE={apiKey:'x',authDomain:'x',projectId:'x'};"
AUDIT = r"""
window.__audit = function () {
  const vw = innerWidth, vh = innerHeight, out = [];
  const vis = e => { const s = getComputedStyle(e); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const scroller = e => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (/(auto|scroll|hidden|clip)/.test(s.overflowX) && p.scrollWidth > p.clientWidth + 1) return p; } return null; };
  const nm = e => { const c = typeof e.className === 'string' ? e.className.trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.') : ''; return e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (c ? '.' + c : '') + (e.dataset.act ? '[' + e.dataset.act + ']' : '') + ' „' + ((e.innerText || e.value || e.getAttribute('aria-label') || '') + '').trim().replace(/\s+/g, ' ').slice(0, 28) + '”'; };
  const skip = e => e.closest('svg,.katex,.sr-only,#srlive');
  if (document.documentElement.scrollWidth > vw + 1) out.push(['STRONA-SZERSZA-NIZ-EKRAN', 'html', document.documentElement.scrollWidth + 'px']);
  const all = [...document.querySelectorAll('#app *, header.top *, .modal *, .toast *')];
  for (const e of all) { if (skip(e) || !vis(e)) continue; const r = e.getBoundingClientRect(); if (r.right > vw + 1 || r.left < -1) {
      if ([...e.children].some(c => { const q = c.getBoundingClientRect(); return q.width && (q.right > vw + 1 || q.left < -1); })) continue;
      const sc = scroller(e); out.push([sc ? 'UKRYTE-W-PRZEWIJANIU-POZIOMYM' : 'POZA-EKRANEM', nm(e), Math.round(r.left) + '..' + Math.round(r.right) + (sc ? ' w ' + nm(sc) : '')]); } }
  for (const e of document.querySelectorAll('button, a[href], input:not([type=hidden]), select, textarea, [data-opt], [role=button]')) { if (skip(e) || !vis(e)) continue; const r = e.getBoundingClientRect(); if (r.height < 32 || r.width < 32) out.push(['MALY-PRZYCISK(<32px)', nm(e), Math.round(r.width) + 'x' + Math.round(r.height)]); }
  for (const e of document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]), select, textarea')) { if (!vis(e)) continue; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 16) out.push(['POLE<16px(iPhone-zoomuje)', nm(e), f + 'px']); }
  for (const e of all) { if (skip(e) || !vis(e) || e.children.length > 3) continue; const s = getComputedStyle(e); if (/(hidden|clip)/.test(s.overflowX + s.overflow) && e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 0) out.push(['UCIETY-TEKST', nm(e), e.scrollWidth + '>' + e.clientWidth]); }
  for (const e of all) { if (skip(e) || !vis(e)) continue; if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 12) out.push(['MALY-TEKST(<12px)', nm(e), f + 'px']); }
  for (const e of document.querySelectorAll('#app button, #app input, header.top button, .modal button')) { if (!vis(e)) continue; const r = e.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; if (x < 0 || x > vw || y < 0 || y > vh) continue; const t = document.elementFromPoint(x, y); if (t && t !== e && !e.contains(t) && !t.contains(e) && !t.closest('label')?.contains(e)) out.push(['ZASLONIETY', nm(e), 'przez ' + nm(t)]); }
  for (const e of document.querySelectorAll('.modal .card')) { const r = e.getBoundingClientRect(); if (r.height > vh || r.top < 0) out.push(['OKNO-WIEKSZE-NIZ-EKRAN', nm(e), Math.round(r.height) + 'px']); }
  const h = document.querySelector('header.top'); if (h && getComputedStyle(h).position.match(/sticky|fixed/) && h.getBoundingClientRect().height > vh * 0.3) out.push(['NAGLOWEK-ZAJMUJE>30%', 'header', Math.round(h.getBoundingClientRect().height) + 'px']);
  return out;
};"""
R = collections.defaultdict(lambda: {'n': 0, 'where': set(), 'ex': ''})
def add(found, where):
    for t, el, ex in found:
        k = (t, re.sub(r'\d+', '#', el)); R[k]['n'] += 1; R[k]['where'].add(where); R[k]['ex'] = ex
async def aud(pg, where):
    await pg.wait_for_timeout(120); add(await pg.evaluate("window.__audit()"), where)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox']); errs = []
        for W, H in ((320, 568), (360, 740), (390, 844)):
            mk = lambda: b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True, device_scale_factor=2)
            # 1) ekrany logowania (z kontem)
            ctx = await mk(); await ctx.route('**/firebase-config.js', lambda r: r.fulfill(body=CFG, content_type='text/javascript'))
            await ctx.add_init_script(MOCK + AUDIT); pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
            await pg.goto(FB); await pg.wait_for_timeout(700); await aud(pg, f'{W}:role')
            for a, nmv in (('[data-auth=preg]', 'rejestracja rodzica'), ('[data-auth=slog]', 'logowanie ucznia')):
                await pg.goto(FB); await pg.wait_for_timeout(600)
                if await pg.locator(a).count(): await pg.click(a); await aud(pg, f'{W}:{nmv}')
            await ctx.close()
            # 2) tryb lokalny: onboarding krok po kroku
            ctx = await mk(); await ctx.add_init_script(AUDIT); pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
            await pg.goto(LOC); await pg.wait_for_timeout(500); await aud(pg, f'{W}:onboarding-1')
            await pg.fill('#nm', 'Maksymilian'); await pg.click('[data-ob="1"]'); await aud(pg, f'{W}:onboarding-klasa')
            await pg.click('[data-grade="3"]'); await pg.click('[data-ob="2"]'); await aud(pg, f'{W}:onboarding-awatar')
            await pg.click('[data-avk=hair][data-avd="1"]'); await pg.click('[data-ob="3"]'); await aud(pg, f'{W}:onboarding-4')
            if await pg.locator('[data-helper]').count(): await pg.click('[data-helper=robot]'); await pg.click('[data-ob="4"]'); await aud(pg, f'{W}:onboarding-5')
            await pg.click('[data-int=gry]'); await pg.click('[data-ob=done]'); await pg.wait_for_timeout(300); await aud(pg, f'{W}:po-onboardingu')
            if await pg.locator('[data-act=welcomed]').count(): await pg.click('[data-act=welcomed]')
            # dane: 3 tygodnie nauki
            for g in (2, 3, 5, 6):
                await pg.evaluate("g=>{const S=window.__mp.S; S.profile.grade=g; MP.setGrade&&MP.setGrade(g); MP.store.save(S, window.__mp.CID);}", g)
                await pg.evaluate(SIM + ";window.__sim({days:21,skip:[3,9,15],per:2,base:0.8,p:{},code:{},speed:{}})")
                for v, prm in (('start', None), ('sprawdzian', None), ('profil', None), ('dzieci', None), ('pustaw', None), ('pustaw', {'tab': 'nauka'}), ('postepy', None)):
                    await pg.evaluate("([v,p])=>window.__mp.go(v,p)", [v, prm]); await aud(pg, f'{W}:kl{g}:{v}')
                    await pg.evaluate("window.scrollTo(0,99999)"); await aud(pg, f'{W}:kl{g}:{v}(dół)')
                dz = await pg.evaluate("MP.DZIALY.filter(z=>z.grade==%d||true).slice(0,40).map(z=>z.id)" % g)
                for d in dz[:3]:
                    await pg.evaluate("d=>window.__mp.go('dzial',{id:d})", d); await aud(pg, f'{W}:kl{g}:dział')
                tp = await pg.evaluate("(document.querySelector('[data-topic]')||{}).dataset?.topic")
                if tp: await pg.evaluate("t=>window.__mp.go('topic',{id:t})", tp); await aud(pg, f'{W}:kl{g}:temat')
                # lekcja: pierwsze zadania + zła odpowiedź + podpowiedź
                await pg.evaluate("window.__mp.go('start')")
                st = pg.locator('#app [data-act=start], #app [data-act=go], #app .nextstep button').first
                if await st.count():
                    await st.click(); await pg.wait_for_timeout(250)
                    for k in range(6):
                        await aud(pg, f'{W}:kl{g}:lekcja')
                        if await pg.locator('[data-act=cardnext]').count(): await pg.click('[data-act=cardnext]'); continue
                        if await pg.locator('#inp:not([disabled])').count(): await pg.fill('#inp', '9999'); await pg.click('[data-act=checkans]'); await aud(pg, f'{W}:kl{g}:lekcja-błąd')
                        elif await pg.locator('[data-opt]:not([disabled])').count(): await pg.locator('[data-opt]').first.click(); await pg.click('[data-act=checkans]'); await aud(pg, f'{W}:kl{g}:lekcja-błąd')
                        if await pg.locator('[data-act=hint]').count(): await pg.click('[data-act=hint]'); await aud(pg, f'{W}:kl{g}:podpowiedź')
                        nx = pg.locator('[data-act=next], [data-act=showsol], [data-act=skip]').first
                        if await nx.count(): await nx.click(); await pg.wait_for_timeout(150)
                    await pg.evaluate("window.scrollTo(0,99999)"); await aud(pg, f'{W}:kl{g}:lekcja(dół)')
                # gry działów
                gl = await pg.evaluate("Object.keys(MP.games._dz||{})")
                for d in (gl if W == 320 else gl[:6]):
                    await pg.evaluate("d=>window.__mp.go('game',{dz:d})", d); await aud(pg, f'{W}:gra-intro')
                    if await pg.locator('[data-g=go]').count():
                        await pg.click('[data-g=go]'); await pg.wait_for_timeout(500); await aud(pg, f'{W}:gra-{d}')
                        btn = pg.locator('.gplay button, .gmem button, .gaxis button, .gcombo button').first
                        if await btn.count():
                            try: await btn.click(timeout=800)
                            except Exception: pass
                            await aud(pg, f'{W}:gra-{d}')
                    if await pg.locator('[data-g=skip]').count(): await pg.click('[data-g=skip]'); await aud(pg, f'{W}:gra-koniec')
                # okno dialogowe
                await pg.evaluate("window.__mp.go('profil')")
                bt = pg.locator('#app .btn.danger').first
                if await bt.count(): await bt.click(); await aud(pg, f'{W}:okno-potwierdzenia'); await pg.keyboard.press('Escape'); await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.remove())")
            await ctx.close()
        await b.close()
    rows = sorted(R.items(), key=lambda kv: (kv[0][0], -kv[1]['n']))
    for (t, el), v in rows:
        w = sorted(v['where']); print(f"{t:32} {el[:70]:70} x{v['n']:<4} {v['ex'][:40]:40} | {', '.join(w[:4])}{' …+'+str(len(w)-4) if len(w)>4 else ''}")
    print('BŁĘDY JS:', errs[:10])
asyncio.run(main())
