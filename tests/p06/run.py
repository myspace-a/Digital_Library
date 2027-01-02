"""Disposable browser workflows against generated Test files. No live services."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import subprocess
import threading
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[2]
checks = []
errors = []


def wait_js(page, expression, arg=None):
    # Evaluate directly so Playwright does not require unsafe-eval in the app CSP.
    for _ in range(100):
        if page.evaluate(expression, arg):
            return
        page.wait_for_timeout(60)
    raise AssertionError(expression)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT/'dist'), **kwargs)

    def log_message(self, *args):
        pass


def check(name, passed):
    assert passed, name
    checks.append(name)
    print('PASS', name, flush=True)


def run(p):
    p.set_default_timeout(3500)
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto(base)
    wait_js(p,'!!navigator.serviceWorker.controller')
    loc = p.locator
    click = lambda sel: loc(sel).last.click()
    act = lambda name: click(f'[data-action="{name}"]')
    submit = lambda: click('[type=submit]')
    fill = lambda key, value: loc('#'+key).fill(value)
    close = lambda: p.keyboard.press('Escape')
    state = lambda: p.evaluate("async()=> (await import('/database.js')).read()")
    dialog = loc('dialog').last

    def idle():
        expect(loc('dialog')).to_have_count(0)

    def snapshot(name):
        check('no overflow '+name, p.evaluate("""()=>[document.documentElement,
            ...document.querySelectorAll('dialog,.inner')].every(e=>e.scrollWidth<=e.clientWidth+1)"""))
        if os.getenv('P06_SHOTS'):
            p.screenshot(path=str(Path(os.environ['P06_SHOTS'])/(name+'.png')))

    def add_shelf(name):
        click('header [data-action=add]')
        fill('name', name)
        submit()
        idle()

    def english():
        act('menu')
        act('language')

    def shelf_action(name):
        p.get_by_role('button', name='Actions: '+name, exact=True).click()

    def add_book(title):
        click('header [data-action=add]')
        fill('title', title)
        submit()
        idle()

    check('empty isolated database', state()=={'books':[], 'shelves':[]})
    p.evaluate("localStorage.setItem('synthetic','untouched')")
    click('header [data-action=add]')
    fill('title','Bozza')
    act('newShelf')
    fill('name','  Studio  ')
    submit()
    expect(loc('dialog')).to_have_count(1)
    first = state()['shelves'][0]
    check('first inline shelf, trim, draft and selection', first['name']=='Studio' and
          loc('#title').input_value()=='Bozza' and loc('#shelfId').input_value()==first['id'])
    p.go_back()
    expect(loc('dialog')).to_have_count(2)
    check('Back focuses Keep editing', p.evaluate("document.activeElement.textContent")=='Continua a modificare')
    close()
    check('Escape keeps draft', loc('#title').input_value()=='Bozza')
    close()
    act('discard')
    idle()
    check('independent shelf survives discard', state()=={'books':[], 'shelves':[first]})
    english()
    act('shelves')
    add_shelf('Viaggi')
    click('header [data-action=add]')
    fill('name',' studio ')
    submit()
    check('duplicate shelf prevented', loc('#nameError').is_visible() and len(state()['shelves'])==2)
    close()
    act('discard')
    snapshot('shelves')
    loc('input[type=search]').fill('Stu')
    click('article .grow')
    click('header [data-action=add]')
    check('context preselection',loc('#shelfId').input_value()==first['id'])
    snapshot('manual')
    fill('title','  ')
    loc('#shelfId').select_option('')
    submit()
    check('two errors, title focus',loc('[aria-invalid=true]').count()==2 and
          p.evaluate('document.activeElement.id')=='title' and not state()['books'])
    loc('#shelfId').select_option(first['id'])
    fill('title','La città di carta')
    fill('author','Marta Galli')
    p.context.set_offline(True)
    submit()
    idle()
    row = state()['books'][0]
    check('offline save with defaults', row['isbn'] is None and row['shelfId']==first['id'] and
          [row[k] for k in ('language','format','status','ownership')]==['it','paper','to_read','owned'])
    check('committed counts', 'Studio · 1 book / Library · 1 book' in loc('.notice').inner_text())
    act('find')
    check('saved copy focused',p.evaluate("!!document.activeElement.closest('.saved')"))
    snapshot('saved')
    p.context.set_offline(False)
    click('.path button')
    check('breadcrumb restores search',loc('input').input_value()=='Stu')
    act('clear')
    act('books')
    click(f'.chips [data-id="{first["id"]}"]')
    click('header [data-action=add]')
    check('filter does not preselect',not loc('#shelfId').input_value())
    close()
    idle()
    p.reload()
    english()
    check('reload persisted',state()['books']==[row] and loc('article').count()==1)
    act('open')
    act('edit')
    fill('title','Cancelled')
    close()
    act('discard')
    close()
    check('cancel edit',state()['books']==[row])
    act('actions')
    act('edit')
    dest = next(s for s in state()['shelves'] if s!=first)
    loc('#shelfId').select_option(dest['id'])
    click('summary')
    fill('volume','01')
    fill('publisher','Casa')
    loc('#language').select_option('unknown')
    check('Scenario A edit boundary',loc('#isbn').is_editable() is False and not loc('#genre').count())
    submit()
    idle()
    moved=state()['books'][0]
    check('edit and move preserve identity',moved['id']==row['id'] and moved['volume']=='01'
          and moved['series'] is None and moved['shelfId']==dest['id'] and moved['language']=='unknown')
    click('header [data-action=add]')
    fill('title','<b>Prova</b>')
    fill('isbn','123-x')
    check('ISBN warning',loc('#warning').is_visible())
    p.evaluate("""()=>{
      window.oldAdd=IDBObjectStore.prototype.add;
      IDBObjectStore.prototype.add=function(...args){
        throw new DOMException('test','QuotaExceededError')
      }
    }""")
    submit()
    expect(dialog.locator('.feedback')).to_contain_text('Storage full')
    check('quota failure, retained draft and counts',loc('#title').input_value()=='<b>Prova</b>'
          and state()['books']==[moved] and '1 book' in loc('.count').inner_text())
    p.evaluate("""()=>{
      IDBObjectStore.prototype.add=window.oldAdd;
      window.lock=indexedDB.open('digital-library-r2-dev');
      lock.onsuccess=()=>{
        const tx=lock.result.transaction('books','readwrite');
        const spin=()=>{if(!window.unlock) tx.objectStore('books').count().onsuccess=spin};
        spin();
        tx.oncomplete=()=>lock.result.close();
        window.locked=true
      }
    }""")
    wait_js(p,'window.locked')
    p.evaluate("""()=>{const f=document.querySelector('form'); f.requestSubmit(); f.requestSubmit()}""")
    check('repeat disabled before commit',loc('[type=submit]').is_disabled() and
          'Saving' in loc('.feedback').inner_text() and '1 book' in loc('.count').inner_text())
    p.evaluate('window.unlock=true')
    idle()
    books=state()['books']
    check('retry commits once, warning nonblocking, safe text',len(books)==2 and
          any(b['isbn']=='123X' for b in books) and not loc('article strong b').count())
    add_book('Third')
    act('shelves')
    shelf_action('Viaggi')
    act('rename')
    fill('name','Viaggio')
    submit()
    idle()
    old=state()
    check('rename stable',dict(dest,name='Viaggio') in old['shelves'] and len(old['books'])==3)
    shelf_action('Viaggio')
    act('rename')
    fill('name','STUDIO')
    submit()
    expect(dialog).to_contain_text('Merge shelves')
    close()
    close()
    act('discard')
    close()
    check('collision offers merge, cancel safe',state()==old)
    shelf_action('Viaggio')
    act('delete')
    loc('#destination').select_option(first['id'])
    submit()
    p.evaluate("""()=>{
        window.put=IDBObjectStore.prototype.put; window.n=0;
        IDBObjectStore.prototype.put=function(...args) {
          if (++window.n===2) throw Error('simulated fault');
          return window.put.apply(this,args)
        }
    }""")
    submit()
    expect(dialog.locator('.feedback')).to_contain_text('Save failed')
    check('partial merge rolled back',state()==old and p.evaluate('window.n')==2)
    p.evaluate('()=>{IDBObjectStore.prototype.put=window.put}')
    submit()
    idle()
    after=state()
    check('atomic merge and stable UUIDs',after['shelves']==[first] and
          after['books']==[dict(b,shelfId=first['id']) for b in old['books']])
    click('article .grow')
    for index in range(3):
        click('article .grow')
        act('delete')
        if not index:
            close()
            check('cancel deletion',state()==after)
            act('delete')
        submit()
        idle()
        check('confirmed deletion '+str(index+1),len(state()['books'])==2-index)
    act('shelves')
    shelf_action('Studio')
    act('delete')
    submit()
    idle()
    check('last empty shelf deleted',state()=={'shelves':[], 'books':[]})
    # Rehearse B8 totals with synthetic fixtures that never enter the application bundle.
    add_shelf('Studio')
    add_shelf('Viaggi')
    bookshelves = {s['name']:s['id'] for s in state()['shelves']}
    p.evaluate("""async ids=>{
      const db=await import('/database.js');
      await db.write(['Studio','Studio','Viaggi'].map((name,i)=>({
        op:'addBook', data:{title:'Sample '+i,shelfId:ids[name]}
      })))
    }""",bookshelves)
    p.reload()
    english()
    act('shelves')
    loc('article').filter(has_text='Studio').locator('button').first.click()
    click('header [data-action=add]')
    fill('title','La città di carta')
    fill('author','Marta Galli')
    snapshot('filled')
    submit()
    idle()
    check('B8 totals', 'Studio · 3 books / Library · 4 books' in loc('.notice').inner_text()
          and len(state()['books'])==4 and loc('article').count()==3)
    snapshot('journey')
    act('find')
    p.keyboard.press('Enter')
    p.keyboard.press('Shift+Tab')
    check('focus stays in dialog',p.evaluate("!!document.activeElement.closest('dialog')"))
    close()
    check('dialog focus restored',p.evaluate("!!document.activeElement.closest('.saved')"))
    loc('input[type=search]').fill('no match')
    act('find')
    check('find after search',loc('.saved').count()==1)
    p.set_viewport_size(dict(width=320,height=640))
    snapshot('narrow')
    click('header [data-action=add]')
    fill('title','Titolo molto lungo '*15)
    for value,valid in [('0-306-40615-2',True),('9780306406157',True),
                        ('9780306406158',False),('123',False)]:
        fill('isbn',value)
        check('ISBN '+value,loc('#warning').is_visible()!=valid)
    p.set_viewport_size(dict(width=320,height=310))
    snapshot('keyboard')
    check('Save and Cancel within reduced viewport',p.evaluate("""()=>[...document.querySelectorAll('footer button')]
        .every(el=>el.getBoundingClientRect().bottom<=innerHeight+1 && el.getBoundingClientRect().top>=0)"""))
    p.set_viewport_size(dict(width=320,height=640))
    p.evaluate("document.documentElement.style.fontSize='150%'")
    snapshot('large')
    close()
    act('discard')
    p.evaluate("document.documentElement.style.fontSize=''")
    p.set_viewport_size(dict(width=1200,height=800))
    snapshot('desktop')
    act('shelves')
    shelf_action('Viaggi')
    act('rename')
    fill('name',' studio ')
    submit()
    submit()
    idle()
    check('confirmed rename collision',len(state()['shelves'])==1 and
          all(b['shelfId']==bookshelves['Studio'] for b in state()['books']))
    act('books')
    loc('article').filter(has_text='La città di carta').locator('button').first.click()
    act('delete')
    p.evaluate("""async()=>{
      const db=await import('/database.js');
      const b=(await db.read()).books.find(b=>b.title==='La città di carta');
      await db.write([{op:'editBook',id:b.id,data:{title:'Updated'}}]);
    }""")
    submit()
    expect(dialog.locator('.feedback')).to_contain_text('Data changed')
    check('stale deletion refused',len(state()['books'])==4)
    close()
    close()
    p.evaluate("""()=>{window.originalOpen=IDBFactory.prototype.open;
        IDBFactory.prototype.open=()=>{throw Error('test')}}""")
    act('menu')
    act('refresh')
    expect(loc('main [role=alert]')).to_be_visible()
    p.evaluate("()=>{IDBFactory.prototype.open=window.originalOpen}")
    act('retry')
    expect(loc('article')).to_have_count(4)
    check('unavailable storage recovered without reset',len(state()['books'])==4)
    # Synthetic response only. No external cover traffic.
    click('header [data-action=add]')
    fill('title','Cover')
    loc('#shelfId').select_option(bookshelves['Studio'])
    click('summary')
    fill('coverUrl','https://fixture.invalid/cover.png')
    submit()
    idle()
    p.evaluate("""async()=>{
      window.fetchOrig=window.fetch;
      const sample=await fetch('/icon-192.png');
      window.fetch=async (url,options)=>{
        if (String(url)!=='https://fixture.invalid/cover.png' || options.credentials!=='omit')
          throw Error('unexpected');
        return sample.clone()
      }
    }""")
    act('find')
    p.keyboard.press('Enter')
    act('cover')
    expect(dialog.locator('.feedback')).to_contain_text('Cover saved')
    p.evaluate("()=>{window.fetch=async()=>{throw Error('offline')}}")
    act('cover')
    expect(dialog.locator('.feedback')).to_contain_text('unavailable')
    p.evaluate("()=>{window.fetch=window.fetchOrig}")
    close()
    expect(loc('.saved img')).to_have_count(1)
    check('cached thumbnail retained on failure',len(state()['books'])==5)
    act('find')
    p.keyboard.press('Enter')
    act('edit')
    click('summary')
    fill('coverUrl','')
    submit()
    idle()
    wait_js(p,"async()=> (await (await caches.open('dl-r2-covers')).keys()).length===0")
    check('cleared URL removes thumbnail',not loc('.saved img').count())
    check('rejected unsafe operations', p.evaluate("""async()=>{
      const db=await import('/database.js');
      const snapshot=await db.read();
      const source=snapshot.shelves[0], b=snapshot.books[0];
      const invalid=[
        [{op:'deleteShelf',id:source.id,data:{expected:source}}],
        [{op:'mergeShelves',id:source.id,data:{expected:source,destinationId:source.id,
            destinationName:source.name,bookIds:snapshot.books.map(b=>b.id)}}],
        [{op:'mergeShelves',id:source.id,data:{expected:source,destinationId:crypto.randomUUID()}}],
        [{op:'deleteBook',id:b.id,data:{expected:b}},{op:'deleteShelf',id:source.id,data:{expected:source}}]
      ];
      for (const ops of invalid) {
        try {await db.write(ops); return false} catch {}
        if (JSON.stringify(await db.read())!==JSON.stringify(snapshot)) return false;
      }
      return true
    }"""))
    check('legacy storage unchanged',p.evaluate("localStorage.synthetic")=='untouched')
    check('no uncaught errors',not errors)


if __name__=='__main__':
    subprocess.run(['node','scripts/build-test.mjs'],cwd=ROOT,check=True)
    with ThreadingHTTPServer(('127.0.0.1',0),Handler) as server, sync_playwright() as pw:
        base='http://127.0.0.1:%s/' % server.server_port
        threading.Thread(target=server.serve_forever,daemon=True).start()
        browser=pw.chromium.launch(executable_path=os.getenv('P05_CHROMIUM'),args=['--disable-gpu'])
        try:
            page=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
            run(page)
            print(browser.version,len(checks),'checks passed')
        finally:
            print(errors)
            browser.close()
            server.shutdown()
