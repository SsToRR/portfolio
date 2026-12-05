"""T3-80/T3-81: security headers and the downed-node state.
Usage: browser_security_check.py URL
Checks the Content-Security-Policy header is served, fonts still load under it, there are no
console errors or CSP violations at 1440 and 390px, and a capsule taken down by
"inject a failure" is aria-disabled until it recovers."""
from playwright.sync_api import sync_playwright
import sys
url=sys.argv[1]; bad=[]
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome")
    for w,h in [(1440,900),(390,844)]:
        pg=b.new_page(viewport={"width":w,"height":h})
        pg.on("console", lambda m: m.type in ("error","warning") and bad.append(m.text))
        pg.on("pageerror", lambda e: bad.append(str(e)))
        r = pg.goto(url, wait_until="load"); pg.wait_for_timeout(1500)
        csp = r.headers.get("content-security-policy", "")
        print(w, "CSP header", "present" if "script-src 'self'" in csp else "MISSING")
        if "script-src 'self'" not in csp: bad.append("no CSP header")
        fonts=pg.evaluate("document.fonts.check('16px Unbounded')")
        print(w, "fonts ok" if fonts else "FONTS MISSING", "graph nodes", pg.locator("a.g-node").count())
        if w==1440:
            pg.click("[data-chaos]"); pg.wait_for_timeout(300)
            print("aria-disabled while down:", pg.locator('a.g-node[aria-disabled="true"]').count())
            pg.wait_for_timeout(4500)
            print("aria-disabled after recovery:", pg.locator('a.g-node[aria-disabled="true"]').count())
    b.close()
print("console problems:", bad or "none")
sys.exit(1 if bad else 0)
