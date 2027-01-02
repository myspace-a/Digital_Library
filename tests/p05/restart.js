async ([a,b,c,x,y]) => {
  const checks = [];
  function check(condition, name) {
    if (!condition) throw Error(name);
    checks.push(name);
  }
  const {read,write} = api;
  check(!navigator.onLine, 'offline browser');
  const state = await read();
  check(state.books.length === 3 && state.shelves.length === 4 &&
    state.books.some(t=>t.id===x && t.shelfId===b && t.title==='Edited' && t.isbn==='001') &&
    state.books.some(t=>t.id===y && t.shelfId===a) &&
    state.shelves.some(s=>s.id===a && s.name==='Library') &&
    state.shelves.some(s=>s.id===c) && !state.books.some(t=>t.shelfId===c),
    'restart retains edits, moves, empty shelf and IDs');
  await write([{op:'editBook',id:x,data:{author:'Offline'}}]);
  check((await read()).books.some(t=>t.id===x && t.author==='Offline'), 'offline write and read');
  check(localStorage.length===3 && localStorage.biblioteca_books==='PRIVATE books' &&
    localStorage.biblioteca_shelves==='PRIVATE shelves' && localStorage.biblioteca_last_modified==='123',
    'synthetic R1 markers unchanged');
  const name = 'digital-library-r2-dev';
  function connect(version) {
    return new Promise((ok,fail)=>{
      const req = indexedDB.open(name,version);
      req.onsuccess = ()=>ok(req.result);
      req.onerror = req.onblocked = ()=>fail(Error('fixture open'));
    });
  }
  const db = await connect(1);
  await new Promise((ok,fail)=>{
    const tx = db.transaction('books','readwrite');
    tx.objectStore('books').add({id:crypto.randomUUID(),title:'PRIVATE'});
    tx.oncomplete=ok;
    tx.onabort=fail;
  });
  db.close();
  for (const code of ['UNREADABLE','NEWER_SCHEMA']) {
    if (code==='NEWER_SCHEMA') (await connect(2)).close();
    for (const op of [read,()=>write([{op:'addShelf',data:{name:'Unsafe'}}])]) {
      let result;
      try { await op(); } catch (e) { result=e.message; }
      check(result===code,code + (op===read?' read':' write'));
    }
  }
  const newer = await connect(2);
  const rows = await new Promise(ok=>{
    newer.transaction('books').objectStore('books').getAll().onsuccess=e=>ok(e.target.result);
  });
  newer.close();
  check(rows.length===4 && rows.some(t=>t.id===x && t.author==='Offline'), 'no destructive reset');
  return checks;
}
