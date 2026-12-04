"""Deployed-site checks for AC-13 (run against the public HTTPS URL).

Needs: pip install playwright  (uses the locally installed Google Chrome)
Run:   python3 scripts/live_check.py https://ibrayev-miras.vercel.app/ [screenshot_dir]

Checks: HTTP redirects to HTTPS; every request the page makes succeeds (no 4xx/5xx);
each language sets <html lang>, title and meta description and shows its own script
(Kazakh-specific letters on KK); every in-page link has a target; external links are
HTTPS; the footer build stamp is a real commit hash. Saves hero screenshots per language
for desktop and mobile when a directory is given.
"""

import asyncio
import re
import sys
import urllib.request

from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "https://ibrayev-miras.vercel.app/"
OUT = sys.argv[2] if len(sys.argv) > 2 else None
KAZAKH_LETTERS = set("әғқңөұүһі")
results = []


def check(name, ok, detail=""):
    results.append(ok)
    print(f"{'PASS' if ok else 'FAIL'}  {name}  {detail}")


async def main() -> int:
    http_url = BASE.replace("https://", "http://", 1)
    with urllib.request.urlopen(http_url, timeout=20) as r:
        check("http redirects to https", r.geturl().startswith("https://"), r.geturl())

    async with async_playwright() as p:
        browser = await p.chromium.launch(channel="chrome")
        titles = {}
        for name, vp, mobile in (("desktop", {"width": 1440, "height": 900}, False), ("mobile", {"width": 390, "height": 844}, True)):
            ctx = await browser.new_context(viewport=vp, is_mobile=mobile, has_touch=mobile)
            page = await ctx.new_page()
            bad, errors = [], []
            page.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status >= 400 else None)
            page.on("requestfailed", lambda r: bad.append(f"failed {r.url}"))
            page.on("pageerror", lambda e: errors.append(str(e)))
            for lang in ("en", "kk", "ru"):
                await page.goto(f"{BASE}?lang={lang}", wait_until="networkidle")
                await page.wait_for_timeout(1500)
                info = await page.evaluate("""() => ({
                    lang: document.documentElement.lang,
                    charset: document.characterSet,
                    title: document.title,
                    desc: document.querySelector('meta[name=description]').content,
                    text: document.body.innerText,
                    overflow: document.documentElement.scrollWidth > window.innerWidth,
                })""")
                titles[(name, lang)] = (info["title"], info["desc"])
                check(f"{name}/{lang}: html lang + UTF-8", info["lang"] == lang and info["charset"] == "UTF-8", f"{info['lang']} {info['charset']}")
                check(f"{name}/{lang}: no horizontal overflow", not info["overflow"])
                if lang == "kk":
                    found = sorted(KAZAKH_LETTERS & set(info["text"].lower()))
                    check(f"{name}/kk: Kazakh letters render", len(found) >= 5, "".join(found))
                if lang == "ru":
                    check(f"{name}/ru: Cyrillic text", bool(re.search("[а-я]{4,}", info["text"])))
                if OUT:
                    await page.screenshot(path=f"{OUT}/{name}-{lang}.png")
            check(f"{name}: every request succeeded", not bad, "; ".join(bad[:5]))
            check(f"{name}: no JavaScript errors", not errors, "; ".join(errors[:3]))
            await ctx.close()

        for lang in ("kk", "ru"):
            check(f"title/description translated ({lang})", titles[("desktop", lang)] != titles[("desktop", "en")], titles[("desktop", lang)][0])

        page = await browser.new_page()
        await page.goto(BASE, wait_until="networkidle")
        anchors = await page.evaluate("""() => [...document.querySelectorAll('a[href^="#"]')]
            .map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.querySelector(h))""")
        check("every in-page link has a target", not anchors, ", ".join(anchors))
        ext = await page.evaluate("""() => [...document.querySelectorAll('a[href^="http"]')].map(a => a.href)""")
        check("external links use HTTPS", all(u.startswith("https://") for u in ext), ", ".join(sorted(set(ext))))
        mail = await page.evaluate("""() => [...document.querySelectorAll('a[href^="mailto:"]')].map(a => a.href)""")
        check("contact email link present", bool(mail), ", ".join(sorted(set(mail))))
        build = await page.evaluate("document.querySelector('[data-build]').textContent")
        check("footer build stamp is a commit hash", bool(re.fullmatch("[0-9a-f]{7}", build)), build)
        await browser.close()

    print(f"\n{sum(results)}/{len(results)} passed")
    return 0 if all(results) else 1


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
