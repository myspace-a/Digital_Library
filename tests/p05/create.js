async () => {
  const {read, write, runtime} = api;
  const checks = [];
  function check(condition, name) {
    if (!condition) throw Error(name);
    checks.push(name);
  }
  async function reject(operation, code, name) {
    try { await operation(); } catch (error) {
      check(error.message === code && error.name === 'LibraryError' &&
        !JSON.stringify(error).includes('PRIVATE') && !error.cause, name);
      return;
    }
    throw Error(name);
  }
  const shelf = name => ({op:'addShelf', data:{name}});
  const book = (shelfId, isbn) => ({op:'addBook', data:{shelfId, title:' PRIVATE ', isbn}});
  const edit = (id, data) => ({op:'editBook', id, data});
  const uuid = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-)4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
  check(!localStorage.length && !(await indexedDB.databases()).length, 'clean profile');
  localStorage.biblioteca_books = 'PRIVATE books';
  localStorage.biblioteca_shelves = 'PRIVATE shelves';
  localStorage.biblioteca_last_modified = '123';
  const base = 'digital-library-d19.pages.dev';
  for (const [url, expected] of [
    [location.href,'dev'], ['https://' + base,'test'], ['https://pr-1.' + base,'preview'],
    ['https://myspace-a.github.io/Digital_Library/','prod'],
    ['https://myspace-a.github.io/other/',null], ['https://' + base + '.invalid',null],
    ['http://' + base,null], ['https://unrelated.invalid',null]
  ]) check(runtime(url) === expected, 'runtime ' + (expected ?? 'rejected') + ' #' + checks.length);

  const factory = IDBFactory.prototype, open = factory.open;
  factory.open = () => { throw new DOMException('PRIVATE','SecurityError'); };
  await reject(read,'UNAVAILABLE','simulated denied initialization');
  factory.open = open;
  const empty = await read();
  check(!empty.books.length && !empty.shelves.length, 'empty database');
  const [a,b,c] = await write([shelf(' Studio '),shelf('Città'),shelf('Empty')]);
  check(a.name === 'Studio' && [a,b,c].every(x=>uuid.test(x.id)), 'shelves and UUID v4');
  await reject(()=>write([shelf(' città ')]),'DUPLICATE_SHELF','trim and case');
  await reject(()=>write([shelf('  ')]),'INVALID','blank shelf');
  const [x,y,z] = await write([book(a.id), book(a.id,'0-12 x'), book(a.id,'012X')]);
  check(x.isbn === null && y.isbn === '012X' && z.isbn === y.isbn &&
    new Set([x.id,y.id,z.id]).size === 3 && [x,y,z].every(t=>uuid.test(t.id)), 'optional and repeated ISBN');
  await write([{op:'editShelf',id:a.id,data:{name:'Library'}},
    edit(x.id,{title:'Edited',shelfId:b.id,isbn:'001'})]);
  const pending = edit(x.id,{author:'Initial'});
  const saving = write([pending]);
  pending.data.author = 'Changed after call';
  await saving;
  check((await read()).books.find(t=>t.id===x.id).author==='Initial','capture submitted fields');
  const parallel = await Promise.allSettled([write([shelf('Same')]),write([shelf(' same ')])]);
  check(parallel.filter(t=>t.status==='fulfilled').length===1 &&
    parallel.some(t=>t.reason?.message==='DUPLICATE_SHELF'), 'concurrent shelf uniqueness');
  await reject(()=>write(new Array(1)),'INVALID','sparse batch');
  await reject(()=>write([edit(x.id,{author:undefined})]),'INVALID','undefined edit');
  const before = JSON.stringify(await read());
  for (const [name, change] of [
    ['missing shelf',book(undefined)], ['multiple shelves',book([a.id,b.id])],
    ['orphan',edit(x.id,{shelfId:crypto.randomUUID()})], ['missing ID',edit(undefined,{title:'X'})],
    ['unknown ID',edit(crypto.randomUUID(),{title:'X'})], ['replace ID',edit(x.id,{id:y.id})],
    ['blank title',edit(x.id,{title:'  '})], ['unknown field',edit(x.id,{secret:'PRIVATE'})],
    ['invalid code',edit(x.id,{format:'PRIVATE'})]
  ]) await reject(()=>write([shelf('Transient'),change]),'INVALID',name);

  await reject(()=>write([{...book(a.id),id:x.id}]),'INVALID','reject caller-supplied creation ID');
  await reject(()=>write([{op:'editShelf',id:a.id,data:{name:'CITTÀ'}}]),
    'DUPLICATE_SHELF','rename collision');
  await reject(()=>write([edit(x.id,{title:'Discard'}),edit(y.id,{shelfId:null})]),
    'INVALID','rollback existing book update');
  const random = Crypto.prototype.randomUUID;
  Crypto.prototype.randomUUID = () => x.id;
  await reject(()=>write([book(a.id)]),'DUPLICATE_ID','injected UUID collision');
  Crypto.prototype.randomUUID = random;
  const store = IDBObjectStore.prototype, add = store.add;
  store.add = function(...args) {
    const req = add.apply(this,args);
    req.onsuccess = () => this.transaction.abort();
    return req;
  };
  await reject(()=>write([shelf('Transient'),book(a.id)]),'ABORTED','real transaction abort after insert');
  store.add = function(...args) {
    if (this.name === 'books') throw new DOMException('PRIVATE','QuotaExceededError');
    return add.apply(this,args);
  };
  await reject(()=>write([shelf('Transient'),book(a.id)]),'QUOTA','simulated quota after queued shelf');
  store.add = add;
  check(JSON.stringify(await read()) === before,'rollback preserves full state');
  const [db] = await indexedDB.databases();
  check(db.name === 'digital-library-r2-dev' && db.version === 1,'dev schema v1');
  return {checks, ids:[a.id,b.id,c.id,x.id,y.id]};
}
