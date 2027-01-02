"""Run from any directory. Only two intercepted loopback origins are permitted."""
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
MODULE = HERE.parents[1] / 'src/r2/database.js'
ORIGINS = ('http://127.0.0.1:38001', 'http://127.0.0.1:38002')
checks = []
unexpected = []


def serve(route):
    url = route.request.url
    if url in [o + '/' for o in ORIGINS]:
        route.fulfill(content_type='text/html', body='<title>P05</title>')
    elif url in [o + '/database.js' for o in ORIGINS]:
        route.fulfill(content_type='text/javascript', body=MODULE.read_text())
    else:
        unexpected.append('unapproved request')
        route.abort()


def run():
    if not MODULE.is_file():
        raise FileNotFoundError(MODULE)
    with sync_playwright() as pw, TemporaryDirectory(prefix='dl241-') as profile:
        for phase in ('create', 'restart'):
            context = pw.chromium.launch_persistent_context(
                profile, executable_path=os.getenv('P05_CHROMIUM'), headless=True,
                service_workers='block', args=['--disable-gpu'])
            try:
                context.route('**/*', serve)
                tab = context.pages[0]
                tab.on('console', lambda _: unexpected.append('console output'))
                tab.on('pageerror', lambda _: unexpected.append('page error'))
                tab.goto(ORIGINS[0])
                tab.evaluate("async()=>{window.api=await import('/database.js')}")
                version = tab.evaluate('navigator.userAgent').split('Chrome/')[-1].split()[0]
                if phase == 'create':
                    saved = tab.evaluate((HERE / 'create.js').read_text())
                    checks.extend(saved['checks'])
                else:
                    context.set_offline(True)
                    checks.extend(tab.evaluate((HERE / 'restart.js').read_text(), saved['ids']))
                    context.set_offline(False)
                    tab.goto(ORIGINS[1])
                    if not tab.evaluate("""async()=>localStorage.length===0 &&
                        (await indexedDB.databases()).length===0 &&
                        (await (await import('/database.js')).read()).books.length===0"""):
                        raise AssertionError('second origin contaminated')
                    checks.append('independent origin')
            finally:
                context.close()
    if unexpected:
        raise AssertionError(unexpected)
    checks.append('no unexpected requests, console output or uncaught errors')
    print(json.dumps(dict(browser=version, passed=len(checks), checks=checks), indent=2))


if __name__ == '__main__':
    run()
