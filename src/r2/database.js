// P05 local working copy. No R1, network, UI or provider dependencies.
const VERSION = 1;
const STORES = ['shelves', 'books'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const TEXT = ['author', 'series', 'volume', 'publisher', 'isbn', 'coverUrl'];
const CODES = {
  language: ['it', 'en', 'fr', 'de', 'es', 'other', 'unknown'],
  format: ['paper', 'ebook', 'audiobook', 'unknown'],
  status: ['to_read', 'reading', 'read', 'unknown'],
  ownership: ['owned', 'lent_out', 'borrowed', 'not_owned', 'unknown']
};
const BOOK_FIELDS = ['shelfId', 'title', ...TEXT, ...Object.keys(CODES)];

export function runtime(url) {
  const {protocol, hostname, port, pathname} = new URL(url);
  if (!['http:', 'https:'].includes(protocol)) return null;
  if (['localhost', '127.0.0.1', '[::1]'].includes(hostname)) return 'dev';
  if (protocol !== 'https:' || port) return null;
  if (hostname === 'digital-library-d19.pages.dev') return 'test';
  if (/^[a-z0-9-]+\.digital-library-d19\.pages\.dev$/.test(hostname)) return 'preview';
  if (hostname === 'myspace-a.github.io' && pathname.startsWith('/Digital_Library/')) return 'prod';
  return null;
}

class LibraryError extends Error {
  constructor(code) {
    super(code);
    this.name = 'LibraryError';
  }
}

function requireValid(value, code = 'INVALID') {
  if (!value) throw new LibraryError(code);
}

function safeError(error, fallback) {
  if (error instanceof LibraryError) return error;
  if (error?.name === 'QuotaExceededError') return new LibraryError('QUOTA');
  if (error?.name === 'VersionError') return new LibraryError('NEWER_SCHEMA');
  return new LibraryError(fallback);
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    const environment = runtime(location.href);
    // Production is reserved until the separately authorised R2 release.
    requireValid(environment && environment !== 'prod', 'UNAVAILABLE');
    const request = indexedDB.open('digital-library-r2-' + environment, VERSION);
    let blocked = false;
    request.onblocked = () => {
      blocked = true;
      reject(new LibraryError('UNAVAILABLE'));
    };
    request.onupgradeneeded = event => {
      if (blocked || event.oldVersion !== 0) {
        request.transaction.abort();
        return;
      }
      for (const name of STORES) request.result.createObjectStore(name, {keyPath: 'id'});
    };
    request.onerror = () => reject(safeError(request.error, 'UNAVAILABLE'));
    request.onsuccess = () => {
      const db = request.result;
      if (blocked) return db.close();
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });
}

function isId(id) {
  return typeof id === 'string' && UUID.test(id);
}

function text(value) {
  requireValid(value == null || typeof value === 'string');
  return value?.trim() || null;
}

function record(store, id, fields) {
  if (store === 'shelves') {
    const name = text(fields.name);
    requireValid(name);
    return {id, name};
  }
  const title = text(fields.title);
  requireValid(title && isId(fields.shelfId));
  const book = {id, title, shelfId: fields.shelfId};
  for (const key of TEXT) book[key] = text(fields[key]);
  book.isbn = book.isbn?.replace(/[\s-]/g, '').replace(/x$/, 'X') || null;
  for (const [key, choices] of Object.entries(CODES)) {
    const value = fields[key] === undefined ? choices[0] : fields[key];
    requireValid(choices.includes(value));
    book[key] = value;
  }
  return book;
}

// Check stored rows without repairing or silently dropping unsupported data.
function validate(state) {
  const ids = new Set();
  const names = new Set();
  for (const store of STORES) {
    for (const row of state[store].values()) {
      requireValid(isId(row.id) && !ids.has(row.id.toLowerCase()));
      ids.add(row.id.toLowerCase());
      const expected = record(store, row.id, row);
      requireValid(Object.keys(row).length === Object.keys(expected).length &&
        Object.keys(expected).every(key => row[key] === expected[key]));
      if (store === 'shelves') {
        const name = row.name.toLowerCase();
        requireValid(!names.has(name));
        names.add(name);
      } else {
        requireValid(state.shelves.has(row.shelfId));
      }
    }
  }
}

function apply(tx, state, change) {
  requireValid(change && Object.keys(change).every(k => ['op', 'id', 'data'].includes(k)));
  const {op, id, data} = change;
  if (['deleteBook', 'deleteShelf', 'mergeShelves'].includes(op)) {
    const store = op === 'deleteBook' ? 'books' : 'shelves';
    const current = state[store].get(id);
    requireValid(current && data && data.expected);
    // Recheck the confirmation against the live rows under the write lock.
    requireValid(Object.keys(current).every(k => data.expected[k] === current[k]), 'STALE');
    if (store === 'shelves') {
      const members = [...state.books.values()].filter(b => b.shelfId === id);
      if (op === 'deleteShelf') requireValid(!members.length, 'STALE');
      else {
        const destination = state.shelves.get(data.destinationId);
        requireValid(destination && destination.id !== id &&
          destination.name === data.destinationName, 'STALE');
        const confirmed = new Set(data.bookIds);
        requireValid(members.length === confirmed.size &&
          members.every(b => confirmed.has(b.id)), 'STALE');
        for (const book of members) {
          book.shelfId = destination.id;
          tx.objectStore('books').put(book);
        }
      }
    }
    state[store].delete(id);
    tx.objectStore(store).delete(id);
    return current;
  }
  requireValid(['addShelf', 'editShelf', 'addBook', 'editBook'].includes(op));
  const store = op.endsWith('Shelf') ? 'shelves' : 'books';
  const adding = op.startsWith('add');
  const allowed = store === 'shelves' ? ['name'] : BOOK_FIELDS;
  requireValid(data && Object.getPrototypeOf(data) === Object.prototype &&
    Object.keys(data).length && Object.keys(data).every(key =>
      allowed.includes(key) && (adding || data[key] !== undefined)));
  requireValid(adding ? id === undefined : isId(id) && state[store].has(id));
  const key = adding ? crypto.randomUUID() : id;
  if (adding) {
    requireValid(isId(key), 'INVALID');
    for (const name of STORES) {
      for (const existing of state[name].keys()) {
        requireValid(existing.toLowerCase() !== key.toLowerCase(), 'DUPLICATE_ID');
      }
    }
  }
  const row = record(store, key, {...state[store].get(key), ...data});
  if (store === 'books') {
    requireValid(state.shelves.has(row.shelfId));
  } else {
    for (const shelf of state.shelves.values()) {
      requireValid(shelf.id === key || shelf.name.toLowerCase() !== row.name.toLowerCase(),
        'DUPLICATE_SHELF');
    }
  }
  state[store].set(key, row);
  const target = tx.objectStore(store);
  if (adding) target.add(row);
  else target.put(row);
  return row;
}

// A two-store transaction serialises competing writers. Queue changes inside
// the last read callback and acknowledge only when the transaction commits.
function transact(db, changes) {
  return new Promise((resolve, reject) => {
    requireValid(db.objectStoreNames.length === STORES.length &&
      STORES.every(name => db.objectStoreNames.contains(name)), 'UNREADABLE');
    const tx = db.transaction(STORES, changes ? 'readwrite' : 'readonly');
    let failure, result;
    tx.onabort = () => reject(failure || safeError(tx.error, 'ABORTED'));
    tx.oncomplete = () => resolve(result);
    const state = {};
    for (const name of STORES) {
      const store = tx.objectStore(name);
      requireValid(store.keyPath === 'id' && !store.autoIncrement, 'UNREADABLE');
      const request = store.getAll();
      request.onsuccess = () => {
        try {
          state[name] = new Map(request.result.map(row => [row.id, row]));
          if (!state.books || !state.shelves) return;
          validate(state);
        } catch {
          failure = new LibraryError('UNREADABLE');
          tx.abort();
          return;
        }
        try {
          if (changes?.some(c => ['deleteBook', 'deleteShelf', 'mergeShelves'].includes(c?.op))) {
            requireValid(changes.length === 1);
          }
          result = changes ? changes.map(change => apply(tx, state, change)) : {
            shelves: [...state.shelves.values()], books: [...state.books.values()]
          };
        } catch (error) {
          failure = safeError(error, 'ABORTED');
          tx.abort();
        }
      };
    }
  });
}

async function access(changes) {
  let db;
  try {
    db = await openDatabase();
    return await transact(db, changes);
  } catch (error) {
    throw safeError(error, 'UNAVAILABLE');
  } finally {
    db?.close();
  }
}

export function read() {
  return access(null);
}

export async function write(changes) {
  requireValid(Array.isArray(changes) && changes.length);
  // Freeze the caller's intent before asynchronous open or lock contention.
  let snapshot;
  try {
    snapshot = structuredClone(Array.from(changes));
  } catch {
    throw new LibraryError('INVALID');
  }
  return access(snapshot);
}
