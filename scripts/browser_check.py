"""Optional browser checks for the Trace portfolio.

Needs: pip install playwright  (uses the locally installed Google Chrome)
Run:   python3 -m http.server 8765 --directory dist   (in another terminal)
       python3 scripts/browser_check.py [base_url] [screenshot_dir]
"""

import asyncio
import sys

from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8765/"
OUT = sys.argv[2] if len(sys.argv) > 2 else None


async def main() -> int:
    failures = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(channel="chrome")
        for name, vp, mobile in (("desktop", {"width": 1440, "height": 900}, False), ("mobile", {"width": 390, "height": 844}, True)):
            ctx = await browser.new_context(viewport=vp, is_mobile=mobile, has_touch=mobile)
            page = await ctx.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            for lang in ("en", "kk", "ru"):
                await page.goto(f"{BASE}?lang={lang}")
                await page.wait_for_timeout(800)
                if await page.evaluate("document.documentElement.lang") != lang:
                    failures.append(f"{name}/{lang}: html lang not set")
                if await page.evaluate("document.documentElement.scrollWidth > window.innerWidth"):
                    failures.append(f"{name}/{lang}: horizontal overflow")
                if OUT:
                    await page.screenshot(path=f"{OUT}/{name}-{lang}.png", full_page=True)
            await page.locator("#experience").scroll_into_view_if_needed()
            await page.locator(".row").nth(2).click()
            visible = await page.evaluate("[...document.querySelectorAll('.span-card')].filter(e => e.offsetParent).length")
            if visible != 1:
                failures.append(f"{name}: expected 1 experience card, got {visible}")
            failures += [f"{name}: JS error {e}" for e in errors]
            await ctx.close()
        await browser.close()
    print("\n".join(failures) or "All browser checks passed.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
