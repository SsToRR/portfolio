"""Extra browser checks for TSIS task 6: keyboard, reduced motion, copy feedback,
error handling (blocked CDNs, no JavaScript) and cross-browser runs.

Needs: pip install playwright && python -m playwright install firefox webkit
Run:   python3 -m http.server 8765 --directory dist   (in another terminal)
       python3 scripts/browser_extra_check.py [base_url]
Each check prints PASS/FAIL with its test id (T3-26 ... T3-33 in docs/05-testing.md).
"""

import asyncio
import sys

from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/"
results: list[tuple[str, str, bool, str]] = []


def record(tid: str, name: str, ok: bool, note: str = "") -> None:
    results.append((tid, name, ok, note))
    print(f"{'PASS' if ok else 'FAIL'}  {tid}  {name}  {note}")


async def keyboard(browser) -> None:
    ctx = await browser.new_context(viewport={"width": 1440, "height": 900})
    page = await ctx.new_page()
    await page.goto(BASE + "?lang=en")
    await page.wait_for_timeout(800)
    # Skip link is the first tab stop and moves focus to <main>.
    await page.keyboard.press("Tab")
    first = await page.evaluate("document.activeElement.className")
    await page.keyboard.press("Enter")
    await page.wait_for_timeout(200)
    main_focused = await page.evaluate("document.activeElement.id === 'main'")
    record("T3-26", "skip link is first tab stop and focuses main", first == "skip-link" and main_focused, f"first={first}")
    # Semester tabs: ArrowLeft moves selection and the SQL query follows.
    await page.focus("#term-4")
    await page.keyboard.press("ArrowLeft")
    sel = await page.evaluate("document.querySelector('[role=tab][aria-selected=true]').id")
    q = await page.text_content("#qterm")
    focused = await page.evaluate("document.activeElement.id")
    record("T3-27", "course tabs operate with arrow keys", sel == "term-3" and focused == "term-3" and "2025-26 Spring" in q, f"{sel} {q}")
    # Timeline rows: ArrowDown selects the next role and shows exactly one card.
    await page.focus(".row >> nth=0")
    await page.keyboard.press("ArrowDown")
    visible = await page.evaluate("[...document.querySelectorAll('.span-card')].filter(e => !e.hidden).map(e => e.id)")
    record("T3-27b", "timeline rows operate with arrow keys", visible == ["e-amorix"], str(visible))
    await ctx.close()
    # Mobile menu closes with Escape and returns focus to the button.
    ctx = await browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    page = await ctx.new_page()
    await page.goto(BASE + "?lang=ru")
    await page.wait_for_timeout(600)
    await page.click(".menu-btn")
    opened = await page.evaluate("document.querySelector('#trace').classList.contains('open')")
    await page.keyboard.press("Escape")
    closed = await page.evaluate("!document.querySelector('#trace').classList.contains('open') && document.activeElement.classList.contains('menu-btn')")
    record("T3-28", "mobile menu opens, Escape closes it and restores focus", opened and closed)
    await ctx.close()


async def reduced_motion(browser) -> None:
    ctx = await browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = await ctx.new_page()
    errors: list[str] = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    await page.goto(BASE + "?lang=kk")
    await page.wait_for_timeout(800)
    packets = await page.evaluate("document.querySelectorAll('.packet').length")
    hidden = await page.evaluate("[...document.querySelectorAll('.reveal')].filter(e => getComputedStyle(e).opacity !== '1').length")
    cursor = await page.evaluate("document.documentElement.classList.contains('has-cursor')")
    record("T3-29", "reduced motion: no packets, no custom cursor, all content visible", packets == 0 and hidden == 0 and not cursor and not errors,
           f"packets={packets} hidden={hidden} cursor={cursor} errors={errors}")
    await ctx.close()


async def copy_feedback(browser) -> None:
    ctx = await browser.new_context(viewport={"width": 1440, "height": 900}, permissions=["clipboard-read", "clipboard-write"])
    page = await ctx.new_page()
    await page.goto(BASE + "?lang=ru")
    await page.wait_for_timeout(600)
    await page.click("[data-copy]")
    await page.wait_for_timeout(300)
    toast = await page.text_content("#toast")
    clip = await page.evaluate("navigator.clipboard.readText()")
    record("T3-30", "copy email puts the address on the clipboard with Russian feedback", clip == "miras.ibraev.10@mail.ru" and toast == "Email скопирован", f"{toast!r}")
    await ctx.close()


async def error_handling(browser) -> None:
    # All third-party font hosts unreachable: the page must still render and run.
    ctx = await browser.new_context(viewport={"width": 1440, "height": 900})
    page = await ctx.new_page()
    errors: list[str] = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    await ctx.route("**/*", lambda route: route.abort() if any(h in route.request.url for h in ("fonts.googleapis", "fonts.gstatic", "cdn.prtner.ai")) else route.continue_())
    await page.goto(BASE + "?lang=kk")
    await page.wait_for_timeout(1200)
    lang = await page.evaluate("document.documentElement.lang")
    h1 = await page.evaluate("document.querySelector('h1').getAttribute('aria-label')")
    record("T3-31", "fonts and pixel-font CDN blocked: page renders in Kazakh with fallback fonts, no JS errors", lang == "kk" and h1 == "Мирас Ибраев" and not errors, f"errors={errors}")
    await ctx.close()
    # JavaScript disabled: every section is readable in English.
    ctx = await browser.new_context(viewport={"width": 1440, "height": 900}, java_script_enabled=False)
    page = await ctx.new_page()
    await page.goto(BASE)
    await page.wait_for_timeout(500)
    nojs = await page.evaluate("document.documentElement.classList.contains('no-js')")
    hidden = await page.evaluate("[...document.querySelectorAll('.reveal')].filter(e => getComputedStyle(e).opacity !== '1').length")
    sections = await page.evaluate("document.querySelectorAll('main section').length")
    record("T3-32", "JavaScript disabled: all 9 sections present and visible", nojs and hidden == 0 and sections == 9, f"sections={sections} hidden={hidden}")
    await ctx.close()


async def cross_browser(p) -> None:
    for engine in ("chromium", "firefox", "webkit"):
        browser = await (p.chromium.launch(channel="chrome") if engine == "chromium" else getattr(p, engine).launch())
        problems = []
        for vp, mobile in (({"width": 1280, "height": 800}, False), ({"width": 390, "height": 844}, True)):
            opts = {"viewport": vp}
            if mobile and engine != "firefox":
                opts.update(is_mobile=True, has_touch=True)
            ctx = await browser.new_context(**opts)
            page = await ctx.new_page()
            errors: list[str] = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            await page.goto(BASE + "?lang=en")
            await page.wait_for_timeout(1200)
            await page.click("[data-lang=kk]")
            await page.wait_for_timeout(700)
            if await page.evaluate("document.documentElement.lang") != "kk":
                problems.append(f"{vp['width']}: language switch failed")
            if await page.evaluate("document.documentElement.scrollWidth > window.innerWidth"):
                problems.append(f"{vp['width']}: horizontal overflow")
            problems += [f"{vp['width']}: {e}" for e in errors]
            await ctx.close()
        await browser.close()
        record("T3-33", f"cross-browser ({engine}): loads, switches to Kazakh, no overflow or JS errors at 1280 and 390", not problems, "; ".join(problems))


async def main() -> int:
    async with async_playwright() as p:
        chrome = await p.chromium.launch(channel="chrome")
        for check in (keyboard, reduced_motion, copy_feedback, error_handling):
            await check(chrome)
        await chrome.close()
        await cross_browser(p)
    failed = [r for r in results if not r[2]]
    print(f"\n{len(results) - len(failed)}/{len(results)} passed")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
