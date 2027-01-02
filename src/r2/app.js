import {read, write} from './database.js';

const $ = (selector, root = document) => root.querySelector(selector);
const header = $('header'), main = $('main');
const escape = value => String(value ?? '').replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
let english = false;
const t = pair => pair.split('|')[english ? 1 : 0] ?? pair;
const icons = {
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6',
  books: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  shelves: 'M2 21h20M4 17V4h4v13zM11 4v13M14 5l4-1 3 12-4 1z',
  menu: 'M3 5h18M3 12h18M3 19h18'
};
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[key]}"/></svg>`;
const button = (action, label, cls='', extra='') =>
  `<button type="button" class="${cls}" data-action="${action}" ${extra}>${label}</button>`;
const names = {books:'Libri|Books', shelves:'Scaffali|Shelves'};
const addBook = 'Aggiungi libro|Add book', addShelf = 'Aggiungi scaffale|Add shelf';
const cancel = 'Annulla|Cancel', remove = 'Elimina|Delete', merge = 'Unisci|Merge';
const count = n => `${n} ${t(n === 1 ? 'libro|book' : 'libri|books')}`;
const views = {books:{}, shelves:{}, inside:{}};
let data, page='books', contextId, highlight, busy=false, notice='';
let filters = new Set();
const view = () => views[contextId ? 'inside' : page];
const shelf = id => data.shelves.find(s => s.id === id);
const members = id => data.books.filter(b => b.shelfId === id);
const sorted = rows => [...rows].sort((a,b) => (a.name ?? a.title)
  .localeCompare(b.name ?? b.title, english ? 'en' : 'it', {sensitivity:'base',numeric:true}));
const stack = [];
const topLayer = () => stack.at(-1);
const savedLabel = 'Libro salvato|Book saved';
const closeLabel = 'Chiudi|Close';
const retry = 'Riprova|Retry';

function render() {
  const inside = shelf(contextId);
  const books = page === 'books';
  const path = inside ? button('shelves',t(names.shelves),'path') : t('Biblioteca|Library');
  header.innerHTML = `<div class="bar">
    ${button('menu',icon('menu'),'icon','id="hamburgerBtn" aria-label="Menu"')}
    <span class="path">${path} › <b>${inside ? escape(inside.name) : t(names[page])}</b></span>
    ${button('add','＋ '+t(books ? addBook : addShelf),'primary')}</div>
    <nav>${Object.keys(names).map(k=>button(k,icon(k)+' '+t(names[k]),'',
      k===page?'aria-current="page"':'')).join('')}</nav>`;
  const search = t(books ? 'Cerca per titolo o autore|Search by title or author' : 'Cerca scaffali|Search shelves');
  main.innerHTML = `<div role="status">${notice}</div>
    <label class="search">${icon('search')}<input type="search"  aria-label="${search}" placeholder="${search}" value="${escape(view().query)}"></label>
    ${books && data.shelves.length ? '<div class="chips"></div>' : ''}
    <div class="row count muted"></div><div id="list"></div>`;
  $('input',main).oninput = e => {
    view().query = e.target.value;
    list();
  };
  list();
  scrollTo(0,view().y || 0);
}

function list() {
  const books = page === 'books';
  const selected = contextId ? new Set([contextId]) : filters;
  if ($('.chips')) {
    const chip = (id,name,on) => button('chip', (on?'✓ ':'')+escape(name),'',
      `data-id="${id}" aria-pressed="${on}"`);
    $('.chips').innerHTML = chip('',t('Tutti|All'),!selected.size) +
      sorted(data.shelves).map(s=>chip(s.id,s.name,selected.has(s.id))).join('');
  }
  const query = view().query?.trim().toLowerCase() || '';
  const rows = sorted(data[page].filter(r => (!books || !selected.size || selected.has(r.shelfId)) &&
    (r.name ?? `${r.title} ${r.author || ''}`).toLowerCase().includes(query)));
  const total = books ? count(rows.length) : rows.length+' '+t(rows.length===1?'scaffale|shelf':'scaffali|shelves');
  $('.count').innerHTML = `<span>${total}</span>${query || (books && selected.size) ?
    button('clear',t('Azzera|Clear')):''}<span>${t(books?'Titolo|Title':'Nome|Name')} A–Z</span>`;
  const counts = new Map();
  const byId = new Map(data.shelves.map(s=>[s.id,s.name]));
  for (const b of data.books) counts.set(b.shelfId, (counts.get(b.shelfId)||0)+1);
  $('#list').innerHTML = rows.map(r=>{
    const title = escape(r.title ?? r.name);
    const art = books ? `<span class="cover">${icon('books')}</span>` :
      `<span class="tile">${icon('shelves')}</span>`;
    const sub = books ? `${r.author?`<small>${escape(r.author)}</small>`:''}
      <small><span class="badge">${escape(byId.get(r.shelfId))}</span>
      ${escape([r.series,r.volume && 'Vol. '+r.volume].filter(Boolean).join(' · '))}</small>` :
      `<small>${count(counts.get(r.id)||0)}</small>`;
    return `<article class="row card ${r.id===highlight?'saved':''}" data-id="${r.id}">
      ${button('open',art+`<span class="grow"><strong>${title}</strong>${sub}</span>${books?'':'›'}`,'grow')}
      ${button('actions','⋮','icon',`aria-label="${t('Azioni|Actions')}: ${title}"`)}</article>`;
  }).join('') || `<div class="empty"><strong>${t(data[page].length?'Nessun risultato|No results':
    books?'Nessun libro|No books yet':'Nessuno scaffale|No shelves yet')}</strong>
    <p>${data[page].length ? t('Modifica la ricerca|Change your search') :
      button('add',t(books?addBook:addShelf),'soft')}</p></div>`;
  if (books) for (const b of rows) {
    if (b.coverUrl) showCover(b, $(`[data-id="${b.id}"] .cover`));
  }
}

function navigate(next,id) {
  view().y = scrollY;
  page = next;
  contextId = id;
  if (id) views.inside = {};
  notice = '';
  highlight = null;
  render();
}

function findSaved() {
  if (!$('.saved') && highlight) {
    view().query = '';
    render();
  }
  const card = $('.saved .grow');
  if (card) {
    card.focus({preventScroll:true});
    card.scrollIntoView({block:'center'});
  }
}

function switchLanguage() {
  english = !english;
  document.documentElement.lang = english?'en':'it';
  document.title = t('Biblioteca|Library');
  notice = '';
  render();
}

header.onclick = main.onclick = event => {
  const target = event.target.closest('button');
  if (!target || busy) return;
  const action = target.dataset.action;
  const id = target.closest('[data-id]')?.dataset.id;
  if (action in names) navigate(action);
  if (action === 'menu') menu();
  if (action === 'find') findSaved();
  if (action === 'add') page === 'books' ? bookForm() : shelfForm();
  if (action === 'open' || action === 'actions') {
    if (page === 'books') details(data.books.find(b=>b.id===id));
    else if (action === 'open') navigate('books',id);
    else shelfActions(shelf(id));
  }
  if (action === 'clear' || action === 'chip') {
    if (contextId) {
      filters = new Set([contextId]);
      contextId = undefined;
    }
    if (action === 'clear') view().query = '';
    if (id) filters.has(id) ? filters.delete(id) : filters.add(id);
    else filters.clear();
    notice = '';
    render();
    if (id) $(`.chips [data-id="${id}"]`)?.focus();
  }
};

function dismiss() {
  const d = stack.pop();
  d.close();
  d.remove();
  if (!stack.length && history.state?.panel) history.back();
}

function back() {
  if (busy) return;
  const d = topLayer();
  if (d) (d.exit || dismiss)();
}

addEventListener('popstate', () => {
  if (!stack.length) return;
  back();
  if (stack.length) history.pushState({panel:true},'');
});

function panel(title, body, actions={}, full=false) {
  const d = document.createElement('dialog');
  const label = 'heading'+stack.length;
  d.setAttribute('aria-labelledby',label);
  if (full) d.className = 'full';
  const heading = `<div class="bar">${full?button('cancel','←','icon',`aria-label="${t(closeLabel)}"`):''}
    <h1 id="${label}">${escape(title)}</h1>${full?'':button('cancel','×','icon',`aria-label="${t(closeLabel)}"`)}</div>`;
  d.innerHTML = `<form novalidate>${heading}<div class="inner">${body}</div>
    <footer><div class="feedback" role="status"></div>
    ${actions.submit ? button('cancel',t(cancel))+
      `<button type="submit" class="primary ${actions.danger?'destructive':''}">${actions.submit}</button>`:''}</footer></form>`;
  d.onkeydown = event => {
    if (event.key !== 'Tab') return;
    const items = [...d.querySelectorAll('button,input,select,summary')]
      .filter(el=>!el.disabled && el.getClientRects().length);
    const edge = event.shiftKey ? items[0] : items.at(-1);
    if (!items.length || document.activeElement === edge || document.activeElement === d) {
      event.preventDefault();
      (event.shiftKey ? items.at(-1) : items[0])?.focus();
    }
  };
  d.oncancel = e => { e.preventDefault(); back(); };
  d.onclick = e => {
    const key = e.target.closest('button')?.dataset.action;
    if (busy || !key) return;
    if (key === 'cancel') back();
    else actions[key]?.(d);
  };
  $('form',d).onsubmit = e => {
    e.preventDefault();
    if (!busy && topLayer() === d) actions.save?.(d);
  };
  if (!stack.length && !history.state?.panel) history.pushState({panel:true},'');
  stack.push(d);
  document.body.append(d);
  d.showModal();
  resizeForm();
  return d;
}

function resizeForm() {
  const viewport = window.visualViewport;
  const d = $('dialog.full');
  if (d && viewport) {
    d.style.setProperty('--height',viewport.height+'px');
    d.style.setProperty('--offset',viewport.offsetTop+'px');
  }
}
window.visualViewport?.addEventListener('resize',resizeForm);
window.visualViewport?.addEventListener('scroll',resizeForm);

function menu() {
  const d = panel(t('Biblioteca|Library'),`<h2>${t('Impostazioni|Settings')}</h2>
    ${button('language',t('Lingua · English|Language · Italiano'),'option')}
    ${button('refresh',t('Ricarica dati locali|Refresh local data'),'option')}
    <p class="muted">${t('Statistiche e opzioni di visualizzazione non ancora disponibili.|Statistics and display preferences are not available yet.')}</p>`,
    {language:()=>{dismiss(); switchLanguage();},refresh:()=>{dismiss(); start();}});
  d.id = 'sideDrawer';
}

function confirmAction(title,message,label,save) {
  const d = panel(title,`<p>${message}</p>`,{submit:t(label),save,danger:true});
  $('footer button',d).focus();
}

function changedExit(d, changed, kept=()=>false) {
  d.exit = () => {
    if (!changed()) return dismiss();
    const warning = kept() ? t(' Lo scaffale salvato rimarrà.| The saved shelf will remain.') : '';
    const confirm = panel(t('Scartare le modifiche?|Discard changes?'),
      `<p>${t('Le modifiche non salvate andranno perse.|Unsaved changes will be lost.')}${warning}</p>
       ${button('cancel',t('Continua a modificare|Keep editing'),'option')}
       ${button('discard',t('Scarta|Discard'),'option danger')}`,
      {discard:()=>{dismiss(); dismiss();}});
    $('.option',confirm).focus();
  };
}

function fieldError(input,message='') {
  input.setAttribute('aria-invalid',String(!!message));
  $('#'+input.id+'Error').textContent = message;
}
function field(key,label,value='',attrs='') {
  return `<label for="${key}">${t(label)}</label>
    <input id="${key}" name="${key}" value="${escape(value)}" aria-describedby="${key}Error" ${attrs}>
    <div id="${key}Error" role="alert"></div>`;
}

// Reconcile the acknowledged change without depending on a second successful read.
function reconcile(change,row) {
  const key = change.op.endsWith('Book') ? 'books' : 'shelves';
  if (change.op === 'mergeShelves') {
    for (const b of members(row.id)) b.shelfId = change.data.destinationId;
  }
  data[key] = data[key].filter(r=>r.id!==row.id);
  if (/^(add|edit)/.test(change.op)) data[key].push(row);
  if (!shelf(contextId)) contextId = undefined;
  filters = new Set([...filters].filter(id=>shelf(id)));
}

async function commit(change,message,inline) {
  if (busy) return;
  busy = true;
  const d = topLayer();
  const status = $('.feedback',d);
  const submit = $('[type=submit]',d);
  const controls = [...d.querySelectorAll('button,input,select')].filter(el=>!el.disabled);
  controls.forEach(el=>el.disabled=true);
  status.classList.remove('error');
  status.textContent = t('Salvataggio…|Saving…');
  let row;
  try {
    [row] = await write([change]);
  } catch (error) {
    status.classList.add('error');
    status.textContent = t(({
      DUPLICATE_SHELF:'Nome già utilizzato.|Shelf name already used.',
      QUOTA:'Spazio insufficiente. Libera spazio e riprova.|Storage full. Free space and retry.',
      STALE:'Dati modificati. Annulla e ricarica.|Data changed. Cancel and refresh.',
      INVALID:'Controlla i dati e lo scaffale.|Check the details and shelf.'
    })[error.message] || 'Salvataggio non riuscito. Riprova.|Save failed. Retry.');
    submit.textContent = t(retry);
    return;
  } finally {
    busy = false;
    controls.forEach(el=>el.disabled=false);
  }
  reconcile(change,row);
  dismiss();
  if (inline) {
    inline(row);
    render();
    return;
  }
  while (stack.length) dismiss();
  highlight = null;
  let extra = '';
  if (message === savedLabel) {
    page = 'books';
    contextId = row.shelfId;
    views.inside = {};
    highlight = row.id;
    extra = `${escape(shelf(contextId).name)} · ${count(members(contextId).length)} /
      ${t('Biblioteca|Library')} · ${count(data.books.length)}
      ${button('find',t('Vai al libro salvato|Find saved book'))}`;
    saveCover(row);
  } else if (change.op === 'deleteBook') clearCover(row.id);
  else if (change.op === 'addShelf') views.shelves = {};
  notice = `<div class="notice" tabindex="-1"><b>✓ ${t(message)}</b><br>${extra}</div>`;
  render();
  $('.notice').focus();
}

const rename = 'Rinomina|Rename';
const mergeLabel = 'Unisci scaffali|Merge shelves';
const saveLabel = 'Salva|Save';
function shelfForm(original,inline) {
  const d = panel(t(original?rename:addShelf),field('name','Nome scaffale *|Shelf name *',original?.name,'required') +
    (inline?`<p>${t('Lo scaffale rimarrà anche se scarti il libro.|This shelf stays even if you discard the book.')}</p>`:''),
    {submit:t(saveLabel),save:()=>{
      const input = $('#name',d);
      const name = input.value.trim();
      const match = data.shelves.find(s=>s.id!==original?.id && s.name.toLowerCase()===name.toLowerCase());
      if (match && original) return confirmMerge(original,match);
      const error = !name ? t('Inserisci un nome.|Enter a name.') :
        match ? t('Nome già utilizzato.|Shelf name already used.') : '';
      fieldError(input,error);
      if (error) return input.focus();
      commit({op:original?'editShelf':'addShelf',id:original?.id,data:{name}},
        original?'Scaffale rinominato|Shelf renamed':'Scaffale creato|Shelf created',inline);
    }});
  const input = $('#name',d);
  input.focus();
  changedExit(d,()=>input.value!==(original?.name || ''));
}

function confirmMerge(source,destination) {
  const bookIds = members(source.id).map(b=>b.id);
  confirmAction(t(mergeLabel),`${escape(source.name)} → <b>${escape(destination.name)}</b>
    <br>${count(bookIds.length)}. ${t('Lo scaffale di origine sarà rimosso. Tutti i libri saranno conservati.|The source shelf will be removed. All books will be kept.')}`,
    merge,()=>commit({op:'mergeShelves',id:source.id,data:{expected:source,
      destinationId:destination.id,destinationName:destination.name,bookIds}},'Scaffali uniti|Shelves merged'));
}

function shelfOptions(selected,exclude) {
  return `<option value="">${t('Scegli scaffale|Choose shelf')}</option>` +
    sorted(data.shelves).filter(s=>s.id!==exclude).map(s=>
      `<option value="${s.id}" ${s.id===selected?'selected':''}>${escape(s.name)}</option>`).join('');
}
function shelfActions(s) {
  const n = members(s.id).length;
  panel(s.name,`<p>${count(n)}</p>${button('rename',t(rename),'option')}
    ${button('delete',t(remove),'option danger')}`,{
    rename:()=>shelfForm(s),
    delete:()=>{
      if (!n) return confirmAction(t('Eliminare lo scaffale vuoto?|Delete empty shelf?'),
        escape(s.name),remove,()=>commit({op:'deleteShelf',id:s.id,data:{expected:s}},'Scaffale eliminato|Shelf deleted'));
      if (data.shelves.length===1) return panel(t(mergeLabel),
        `<p>${t('Crea prima un altro scaffale.|Create another shelf first.')}</p>${button('create',t(addShelf),'option')}`,
        {create:()=>shelfForm()});
      panel(t(mergeLabel),`<p>${escape(s.name)} · ${count(n)}</p>
        <label for="destination">${t('Destinazione|Destination')}</label>
        <select id="destination">${shelfOptions(null,s.id)}</select><div id="destinationError" role="alert"></div>`,
        {submit:t('Continua|Continue'),save:()=>{
          const input = $('#destination');
          if (input.value) confirmMerge(s,shelf(input.value));
          else {fieldError(input,t('Scegli scaffale|Choose shelf')); input.focus();}
        }});
    }
  });
}

const fields = {
  language:['Lingua|Language',{it:'Italiano|Italian',en:'Inglese|English',fr:'Francese|French',
    de:'Tedesco|German',es:'Spagnolo|Spanish',other:'Altro|Other'}],
  format:['Formato|Format',{paper:'Cartaceo|Paper',ebook:'Ebook',audiobook:'Audiolibro|Audiobook'}],
  status:['Lettura|Reading',{to_read:'Da leggere|To read',reading:'In lettura|Reading',read:'Letto|Read'}],
  ownership:['Possesso|Ownership',{owned:'Posseduto|Owned',lent_out:'In prestito ad altri|Lent out',
    borrowed:'Preso in prestito|Borrowed',not_owned:'Non posseduto|Not owned'}]
};
const optional = {series:'Serie|Series',volume:'Volume',publisher:'Editore|Publisher',coverUrl:'URL copertina|Cover URL'};
const edit = 'Modifica|Edit';
const titleLabel = 'Titolo *|Title *';
const shelfLabel = 'Scaffale *|Shelf *';
for (const [,values] of Object.values(fields)) values.unknown='Non specificato|Unspecified';

function validISBN(value) {
  const s = value.replace(/[\s-]/g,'').toUpperCase();
  if (!s) return !value.trim();
  if (/^\d{9}[\dX]$/.test(s)) return [...s].reduce((n,c,i)=>n+(c==='X'?10:Number(c))*(10-i),0)%11===0;
  return /^97[89]\d{10}$/.test(s) && [...s].reduce((n,c,i)=>n+Number(c)*(i%2?3:1),0)%10===0;
}

function bookForm(book) {
  let kept = false;
  const options = Object.entries(fields).map(([key,[label,values]]) =>
    `<label for="${key}">${t(label)}</label><select id="${key}" name="${key}">
      ${Object.entries(values).map(([code,text])=>`<option value="${code}" ${book?.[key]===code?'selected':''}>${t(text)}</option>`).join('')}
    </select>`).join('');
  const d = panel(t(book?'Modifica libro|Edit book':addBook),
    `${book?'':`<div class="row wrap modes"><b class="badge">${t('Manuale|Manual')}</b>
      ${button('later',t('Cerca online|Look up'))}${button('later',t('Scansiona ISBN|Scan ISBN'))}</div>`}
    <section><p class="muted">${t('* Campi obbligatori|* Required fields')}</p>
      ${field('title',titleLabel,book?.title,'required')}
      <label for="shelfId">${t(shelfLabel)}</label>
      <div class="row"><select name="shelfId" id="shelfId" required aria-describedby="shelfIdError">
        ${shelfOptions(book?.shelfId ?? contextId)}</select>
        ${button('newShelf','＋','icon soft',`aria-label="${t(addShelf)}"`)}</div>
      <div id="shelfIdError" role="alert"></div><div role="status" id="kept"></div>
      ${field('author','Autore|Author',book?.author)}
      ${field('isbn','ISBN',book?.isbn,book?'readonly':'inputmode="text"')}
      <div id="warning" class="warning" role="status"></div>
    </section>
    <details><summary>${t('Altri dettagli|More details')}<small></small></summary>
      ${Object.entries(optional).map(([key,label])=>field(key,label,book?.[key])).join('')}
      <p class="muted">${t('Il link viene salvato senza contattare il sito. Puoi caricare la copertina dai dettagli del libro.|The link is saved without contacting the site. Load the cover from book details.')}</p>
      ${options}</details>`,{
      submit:t(saveLabel),
      later:()=>panel(t('Solo inserimento manuale|Manual entry only'),
        `<p>${t('Ricerca e scansione non ancora disponibili. Puoi inserire i dati qui.|Lookup and scanning are not available yet. You can enter details here.')}</p>`),
      newShelf:()=>shelfForm(null,row=>{
        kept = true;
        $('#shelfId').innerHTML = shelfOptions(row.id);
        fieldError($('#shelfId'));
        $('#kept').textContent = t('Scaffale salvato|Shelf saved')+' · '+row.name;
        $('#shelfId').focus();
      }),
      save:()=>{
        const values = collect();
        const errors = {
          title:values.title.trim()?'':t('Inserisci il titolo.|Enter a title.'),
          shelfId:shelf(values.shelfId)?'':t('Scegli uno scaffale.|Choose a shelf.')
        };
        for (const [key,message] of Object.entries(errors)) fieldError($('#'+key),message);
        const first = $('[aria-invalid=true]',d);
        if (first) return first.focus();
        if (book) delete values.isbn;
        commit({op:book?'editBook':'addBook',id:book?.id,data:values},savedLabel);
      }
    },true);
  const collect = () => Object.fromEntries(new FormData($('form',d)));
  const start = JSON.stringify(collect());
  changedExit(d,()=>JSON.stringify(collect())!==start,()=>kept);
  $('#isbn').setAttribute('aria-describedby','isbnError warning');
  function feedback() {
    $('summary small',d).textContent = Object.keys(fields).map(key=>$('#'+key).selectedOptions[0].text).join(' · ');
    $('#warning').textContent = validISBN($('#isbn').value)?'':
      t('Verifica ISBN. Puoi comunque salvare.|Check ISBN. You can still save.');
  }
  d.oninput = e => {
    if (e.target.matches('[aria-invalid=true]')) fieldError(e.target);
    feedback();
  };
  feedback();
  $('#title').focus();
}

function details(b) {
  const text = Object.entries({author:'Autore|Author',isbn:'ISBN',...optional})
    .filter(([k])=>b[k]).map(([k,label])=>`<p><b>${t(label)}</b> · ${escape(b[k])}</p>`).join('');
  const codes = Object.entries(fields).map(([k,[,values]])=>t(values[b[k]])).join(' · ');
  panel(b.title,`<p>${escape(shelf(b.shelfId).name)}</p>${text}<p class="muted">${codes}</p>
    ${b.coverUrl?button('cover',t('Carica copertina dal sito esterno|Load cover from external site'),'option'):''}
    ${button('view',t('Vedi lo scaffale|View shelf'),'option')}
    ${button('edit',t(edit),'option')}${button('delete',t(remove),'option danger')}`,{
    view:()=>{dismiss();navigate('books',b.shelfId);},
    edit:()=>bookForm(b),
    delete:()=>confirmAction(t('Eliminare il libro?|Delete book?'),escape(b.title),remove,
      ()=>commit({op:'deleteBook',id:b.id,data:{expected:b}},'Libro eliminato|Book deleted')),
    cover:d=>downloadCover(b,d)
  });
}

// Local, disposable thumbnails. No remote request until the user expressly asks.
const cacheName = 'dl-r2-covers';
const coverKey = id => location.origin+'/thumbnail/'+id;
async function clearCover(id) {
  try { await (await caches.open(cacheName)).delete(coverKey(id)); } catch {}
}
async function saveCover(b) {
  try {
    const cached = await (await caches.open(cacheName)).match(coverKey(b.id));
    if (cached && cached.headers.get('source')!==encodeURIComponent(b.coverUrl||'')) await clearCover(b.id);
  } catch {}
}
async function showCover(b,slot) {
  try {
    const cached = await (await caches.open(cacheName)).match(coverKey(b.id));
    if (cached?.headers.get('source')!==encodeURIComponent(b.coverUrl)) return;
    const image = new Image();
    image.alt = '';
    image.src = URL.createObjectURL(await cached.blob());
    try { await image.decode(); slot.replaceChildren(image); }
    finally { URL.revokeObjectURL(image.src); }
  } catch {}
}
async function downloadCover(b,d) {
  const status = $('.feedback',d);
  status.textContent = t('Caricamento…|Loading…');
  try {
    const url = new URL(b.coverUrl);
    if (url.protocol!=='https:') throw Error();
    const res = await fetch(url,{credentials:'omit',redirect:'error',signal:AbortSignal.timeout(8000)});
    if (!res.ok || !/^image\/(png|jpeg|webp)$/i.test(res.headers.get('content-type'))) throw Error();
    const blob = await res.blob();
    if (blob.size>5000000) throw Error();
    const bitmap = await createImageBitmap(blob,{resizeWidth:128,resizeHeight:192});
    const canvas = new OffscreenCanvas(128,192);
    canvas.getContext('2d').drawImage(bitmap,0,0);
    bitmap.close();
    const thumb = await canvas.convertToBlob();
    const cache = await caches.open(cacheName);
    if (!data.books.some(row=>row.id===b.id && row.coverUrl===b.coverUrl)) return;
    await cache.put(coverKey(b.id),new Response(thumb,{headers:{source:encodeURIComponent(b.coverUrl)}}));
    status.textContent = t('Copertina salvata|Cover saved');
    list();
  } catch {
    status.textContent = t('Copertina non disponibile. Libro invariato.|Cover unavailable. Book unchanged.');
  }
}

async function start() {
  header.innerHTML = '';
  main.innerHTML = `<p role="status">${t('Caricamento…|Loading…')}</p>`;
  try {
    data = await read();
  } catch {
    main.innerHTML = `<p role="alert">${t('Impossibile leggere la biblioteca. Nessun dato modificato.|Cannot read library. No data changed.')}</p>${button('retry',t(retry))}`;
    $('button',main).onclick = start;
    return;
  }
  if (!shelf(contextId)) contextId = undefined;
  filters = new Set([...filters].filter(id=>shelf(id)));
  notice = '';
  render();
}
start();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js').catch(()=>{
  const warning = document.createElement('p');
  warning.setAttribute('role','alert');
  warning.textContent = t('Avvio offline non disponibile.|Offline startup unavailable.');
  document.body.append(warning);
});
