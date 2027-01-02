"""Local Cloudflare-output rehearsal. All edits and caches use disposable copies."""
import hashlib
import json
import os
import shutil
import subprocess
import tempfile
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import urlopen
from urllib.error import HTTPError

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
RUNTIME = {'index.html','app.js','style.css','database.js'}
FILES = RUNTIME | {'manifest.json','icon-192.png','icon-512.png'}
BLOCK = ['docs/prototypes/r2/P02-B8.html','docs/PROJECT_WORKFLOW.md',
         'docs/requirements/r2/assets/DL-10/b8-en-01.png','AGENTS.md',
         'scripts/build-test.mjs','tests/dl238/check.py','src/r2/database.js',
         'tests/p06/run.py','src/r2/app.js','tests/p05/run.py','drive-sync.js','.git/config']
MARKER = b'DL238_DISPOSABLE_EXCLUDED'
SW = 'service-worker.js'


def build():
    subprocess.run(['node','scripts/build-test.mjs'],cwd=work,check=True,stdout=subprocess.PIPE)
    assert {p.name for p in dist.iterdir()} == FILES | {SW}
    assert all(p.is_file() and not p.is_symlink() for p in dist.iterdir())
    assert (dist/'database.js').read_bytes() == (ROOT/'src/r2/database.js').read_bytes()
    assert all('GOOGLE_BOOKS_API_KEY' not in (dist/name).read_text() for name in RUNTIME)
    assert 'drive-sync' not in (dist/'index.html').read_text()
    return {p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in dist.iterdir()}


def wait_js(page, expression, arg=None):
    # Evaluate directly so Playwright does not require unsafe-eval in the app CSP.
    for _ in range(100):
        if page.evaluate(expression, arg):
            return
        page.wait_for_timeout(60)
    raise AssertionError(expression)


class Handler(SimpleHTTPRequestHandler):
    legacy = False
    fallback = False
    disconnected = False

    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(dist),**kwargs)

    def log_message(self,*args):
        pass

    def do_GET(self):
        if self.disconnected:
            self.close_connection=True
            return
        path = self.path.lstrip('/')
        if self.legacy and path in [SW,*BLOCK[:3],'drive-sync.js']:
            data = (ROOT/SW).read_bytes() if path==SW else MARKER
            self.send_response(200)
            self.send_header('Content-Type','application/javascript' if path==SW else 'text/plain')
            self.send_header('Cache-Control','no-store')
            self.end_headers()
            self.wfile.write(data)
            return
        if self.fallback and path in BLOCK:
            self.path='/index.html'
        super().do_GET()


def direct():
    for path in FILES | {SW}:
        assert urlopen(base+path).read()==(dist/path).read_bytes()
    for fallback in (False,True):
        Handler.fallback=fallback
        for path in BLOCK:
            try:
                response=urlopen(base+path)
                assert fallback and response.read()==(dist/'index.html').read_bytes()
            except HTTPError as error:
                assert not fallback and error.code==404
    Handler.fallback=False


def browse(pw,legacy):
    Handler.legacy=legacy
    ctx=pw.chromium.launch_persistent_context(str(work/('old' if legacy else 'new')),
        executable_path=os.getenv('P05_CHROMIUM'),headless=True,
        args=['--disable-gpu','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'])
    try:
        ctx.route('https://**/*',lambda route: route.abort())
        page=ctx.pages[0]
        errors=[]
        page.on('pageerror',lambda error: errors.append(error.name))
        page.set_default_timeout(10000)
        page.goto(base)
        wait_js(page,'!!navigator.serviceWorker.controller')
        if legacy:
            page.evaluate("""async paths=>{
                localStorage.setItem('dl238','synthetic');
                for (const path of paths) await (await fetch(path)).text();
            }""",BLOCK[:3])
            wait_js(page,"""async paths=>(await Promise.all(paths.map(async path=>
              (await (await caches.match(path))?.text())==='DL238_DISPOSABLE_EXCLUDED'))).every(Boolean)""",
              arg=BLOCK[:3])
            Handler.legacy=False
            page.evaluate("""async()=>{
              const sw=navigator.serviceWorker;
              const old=sw.controller;
              await (await sw.ready).update();
              window.previousWorker=old;
            }""")
            wait_js(page,'navigator.serviceWorker.controller !== window.previousWorker')
        wait_js(page,"""async()=> (await caches.keys()).some(n=>n.startsWith('dl-test-shell-'))
            && !(await caches.match('docs/PROJECT_WORKFLOW.md'))
            && (await fetch('AGENTS.md')).status===404""")
        if legacy:
            assert page.evaluate("localStorage.dl238")== 'synthetic'
        for offline in (False,True):
            Handler.disconnected=offline
            ctx.set_offline(offline)
            if not offline:
                worker = page.evaluate("async()=> (await fetch('/service-worker.js')).text()")
                assert worker == (dist/SW).read_text()
            # A worker-served reload can reset navigator.onLine in headless Chromium.
            # Check the transition first, then probe a network-only path after reload.
            wait_js(page,'expected => navigator.onLine === expected', arg=not offline)
            page.reload()
            assert page.evaluate("""async()=> {
              try {return (await fetch('/service-worker.js',{cache:'no-store'})).ok}
              catch {return false}
            }""") == (not offline)
            page.locator('#hamburgerBtn').click()
            page.locator('#sideDrawer').wait_for(state='visible')
            assert page.evaluate("""async paths=>{
              for(const p of paths) {
                if(await caches.match(p)) throw Error('cached '+p);
                const r=await fetch(p);
                if(r.status!==404 || (await r.text()).includes('DL238_DISPOSABLE_EXCLUDED')) throw Error('status '+r.status+' '+p);
              }
              return true;
            }""",BLOCK)
            assert page.evaluate("""async files=>{
              for(const p of files) if(!(await fetch(p)).ok) return false;
              return true;
            }""",sorted(FILES))
        assert not errors,errors
        return ctx.browser.version
    finally:
        Handler.disconnected=False
        ctx.close()


with tempfile.TemporaryDirectory() as tmp:
    work=Path(tmp)
    dist=work/'dist'
    for name in {('src/r2/'+n if n in RUNTIME else n) for n in FILES} | {'scripts/test-worker.js','scripts/build-test.mjs'}:
        (work/name).parent.mkdir(exist_ok=True,parents=True)
        shutil.copyfile(ROOT/name,work/name)
    for name in BLOCK:
        if (work/name).exists():
            continue
        (work/name).parent.mkdir(exist_ok=True,parents=True)
        (work/name).write_bytes(MARKER)
    server=ThreadingHTTPServer(('127.0.0.1',0),Handler)
    base='http://127.0.0.1:%s/' % server.server_port
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        original=build()
        direct()
        (work/BLOCK[1]).write_text('documentation-only edit')
        assert build()==original
        direct()
        with (work/'src/r2/style.css').open('a') as f:
            f.write('\n/* synthetic style change */\n')
        changed=build()
        assert {k for k in changed if changed[k]!=original[k]}=={'style.css',SW}
        direct()
        shutil.copyfile(ROOT/'src/r2/style.css',work/'src/r2/style.css')
        assert build()==original
        with sync_playwright() as pw:
            for legacy in (False,True):
                version=browse(pw,legacy)
        (dist/'unknown.txt').write_bytes(MARKER)
        assert subprocess.run(['node','scripts/build-test.mjs'],cwd=work,capture_output=True).returncode
        assert (dist/'unknown.txt').read_bytes()==MARKER
        print(json.dumps(dict(browser=version,assets=original,excluded=BLOCK,builds=3,
            direct='404 and homepage fallback passed',profiles=['fresh','v7 upgrade'],
            checks='online, offline, menu, assets, denied cache, unexpected output guard passed'),indent=2))
    finally:
        server.shutdown()
        server.server_close()
