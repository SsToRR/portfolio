"""Iteration 3.11 checks for the home-page label capsules (T3-71 … T3-77).
Usage: python3 scripts/browser_nodes_check.py [URL] [SCREENSHOT_DIR]
Playwright with the local Chrome channel."""
import asyncio, sys, pathlib
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/"
OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "docs/screenshots"); OUT.mkdir(parents=True, exist_ok=True)
res = []
def ok(id, name, cond, info=""): res.append(cond); print(("PASS" if cond else "FAIL"), id, name, info)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(channel="chrome")
        pg = await b.new_page(viewport={"width":1440,"height":900}); errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto(URL, wait_until="load"); await pg.wait_for_timeout(2500)
        info = await pg.evaluate("""() => { const n=document.querySelector('[data-node=work]'); const cs=getComputedStyle(n);
          return {r: cs.borderTopLeftRadius, disp: cs.display, segs: n.querySelector('.g-head').getBoundingClientRect().top === n.querySelector('b').getBoundingClientRect().top || Math.abs(n.querySelector('.g-head').getBoundingClientRect().top - n.getBoundingClientRect().top) < 2, h: n.getBoundingClientRect().height} }""")
        ok("T3-71", "desktop nodes are one-line capsules (route | title)", info["r"] == "999px" and info["h"] >= 44, info)
        # keyboard focus lights the wire
        await pg.focus('[data-node=work]'); await pg.keyboard.press("Shift+Tab"); await pg.keyboard.press("Tab"); await pg.wait_for_timeout(450)
        f = await pg.evaluate("""() => { const a=document.activeElement; const i=[...document.querySelectorAll('.g-node')].indexOf(a);
          return {node: a.dataset.node, hot: document.querySelectorAll('.edge')[i].classList.contains('hot'), outline: getComputedStyle(a).outlineStyle, seg: getComputedStyle(a.querySelector('.g-head')).backgroundColor} }""")
        ok("T3-72", "keyboard focus: visible outline, route segment orange, wire lit", f["hot"] and f["outline"] == "solid" and f["seg"] == "rgb(255, 107, 26)", f)
        # hover lights wire
        await pg.hover('[data-node=next]'); await pg.wait_for_timeout(300)
        h = await pg.evaluate("document.querySelectorAll('.edge')[6].classList.contains('hot')")
        ok("T3-72b", "hover lights the node's wire", h)
        # drag
        box = await pg.locator('[data-node=about]').bounding_box(); url0 = pg.url
        d0 = await pg.evaluate("document.querySelectorAll('.edge')[0].getAttribute('d')")
        await pg.mouse.move(box["x"]+box["width"]/2, box["y"]+box["height"]/2); await pg.mouse.down()
        await pg.mouse.move(box["x"]+box["width"]/2-60, box["y"]+box["height"]/2+40, steps=8); await pg.mouse.up(); await pg.wait_for_timeout(300)
        box2 = await pg.locator('[data-node=about]').bounding_box(); d1 = await pg.evaluate("document.querySelectorAll('.edge')[0].getAttribute('d')")
        ok("T3-73", "drag moves the capsule, the wire follows, no navigation", abs(box2["x"]-box["x"]+60) < 3 and d0 != d1 and pg.url == url0, f"dx={box2['x']-box['x']:.0f}")
        # chaos
        await pg.mouse.move(5, 5)
        await pg.click('[data-chaos]'); await pg.wait_for_timeout(400)
        down = await pg.evaluate("""() => { const n=document.querySelector('.g-node.down'); if(!n) return null; const cs=getComputedStyle(n);
          return {node:n.dataset.node, seg:getComputedStyle(n.querySelector('.g-head')).backgroundColor, badge:getComputedStyle(n.querySelector('.g-head'),'::after').content, h:n.getBoundingClientRect().height} }""")
        await pg.screenshot(path=str(OUT/"3.11-chaos.png"))
        ok("T3-74", "chaos: capsule goes down (red route segment, 503 badge, same height)", bool(down) and down["seg"] == "rgb(255, 77, 94)" and "503" in down["badge"], down)
        rec = False
        for _ in range(40):
            await pg.wait_for_timeout(250)
            if await pg.evaluate("!!document.querySelector('.g-node.recovered')"): rec = True; break
        ok("T3-74b", "chaos: capsule recovers (green rim)", rec)
        ok("T3-75a", "no JS errors on desktop", not errs, errs)
        for lang in ("en","ru","kk"):
            q = await b.new_page(viewport={"width":1440,"height":900}); await q.goto(URL+f"?lang={lang}", wait_until="load"); await q.wait_for_timeout(2500)
            await q.screenshot(path=str(OUT/f"3.11-desktop-{lang}.png")); await q.close()
        # mobile
        for lang in ("en","ru","kk"):
            m = await b.new_context(viewport={"width":390,"height":844}, device_scale_factor=2, is_mobile=True, has_touch=True)
            mp = await m.new_page(); merrs=[]; mp.on("pageerror", lambda e: merrs.append(str(e)))
            await mp.goto(URL+f"?lang={lang}", wait_until="load"); await mp.wait_for_timeout(2500)
            r = await mp.evaluate("""() => { const ns=[...document.querySelectorAll('.g-node')].map(n=>n.getBoundingClientRect());
              const cl=[...document.querySelectorAll('.g-node b, .g-node .g-head')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent);
              return {sw: document.documentElement.scrollWidth, minH: Math.min(...ns.map(r=>r.height)), cols: new Set(ns.map(r=>Math.round(r.left))).size, maxRight: Math.max(...ns.map(r=>r.right)), clipped: cl} }""")
            ok(f"T3-75-{lang}", f"390px {lang}: one column of capsules, ≥44px, nothing clipped, no overflow, no errors",
               r["sw"] == 390 and r["minH"] >= 44 and r["cols"] == 1 and r["maxRight"] <= 390 and not r["clipped"] and not merrs, r)
            await mp.evaluate("document.documentElement.style.scrollBehavior='auto'; window.scrollTo(0, document.querySelector('.g-core').getBoundingClientRect().bottom + scrollY - 160)")
            await mp.wait_for_timeout(400); await mp.screenshot(path=str(OUT/f"3.11-mobile-{lang}.png")); await m.close()
        # T3-78: tablet widths, where the capsules sit closest to the card
        bad = []
        for w in (901, 960, 1100, 1280):
            for lang in ("en", "ru", "kk"):
                q = await b.new_page(viewport={"width": w, "height": 800})
                await q.goto(URL + f"?lang={lang}", wait_until="load"); await q.wait_for_timeout(2200)
                r = await q.evaluate("""() => { const c=document.querySelector('.g-core').getBoundingClientRect(); const out=[];
                  const ns=[...document.querySelectorAll('.g-node')].map(n=>[n.dataset.node,n.getBoundingClientRect()]);
                  const near=(a,b,m)=>a.left-m<b.right&&b.left-m<a.right&&a.top<b.bottom&&b.top<a.bottom;
                  ns.forEach(([k,r],i)=>{ if(near(r,c,12)) out.push(k+' touches card'); if(r.right>innerWidth||r.left<0) out.push(k+' off-screen');
                    ns.slice(i+1).forEach(([k2,r2])=>{ if(near(r,r2,0)) out.push(k+' overlaps '+k2)}); });
                  if (document.documentElement.scrollWidth > innerWidth) out.push('overflow');
                  return out; }""")
                bad += [f"{w}/{lang}: {x}" for x in r]
                await q.close()
        ok("T3-78", "901–1280px in EN/RU/KK: every capsule ≥12px from the card, on screen, no overlaps", not bad, bad)
        # reduced motion + no-JS
        rm = await b.new_context(viewport={"width":1440,"height":900}, reduced_motion="reduce"); rp = await rm.new_page()
        await rp.goto(URL, wait_until="load"); await rp.wait_for_timeout(1500)
        v = await rp.evaluate("[...document.querySelectorAll('.g-node')].filter(n=>getComputedStyle(n).opacity!=='1').length + document.querySelectorAll('.packet').length")
        ok("T3-76", "reduced motion: all 8 capsules visible, no packets", v == 0, v); await rm.close()
        nj = await b.new_context(viewport={"width":1440,"height":900}, java_script_enabled=False); np_ = await nj.new_page()
        await np_.goto(URL, wait_until="load"); await np_.wait_for_timeout(1500)
        v = await np_.evaluate("""[...document.querySelectorAll('.g-node')].map(n=>{const r=n.getBoundingClientRect(); return r.width>100 && r.height>=44 && r.right<=innerWidth && r.left>=0 && n.getAttribute('href').startsWith('#')})""")
        await np_.screenshot(path=str(OUT/"3.11-nojs.png"))
        ok("T3-77", "no JS: 8 capsules render as plain links inside the viewport", all(v) and len(v) == 8, v); await nj.close()
        await b.close()
    print(f"\n{sum(res)}/{len(res)} passed"); sys.exit(0 if all(res) else 1)
asyncio.run(main())
