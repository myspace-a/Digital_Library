// Cloudflare Test and previews only. No bundler or network required.
import {readFileSync, writeFileSync, lstatSync, mkdirSync, rmSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'dist');
const runtime = ['index.html', 'app.js', 'style.css', 'database.js'];
const files = [...runtime, 'manifest.json', 'icon-192.png', 'icon-512.png'];
const worker = 'service-worker.js';

function source(name) {
  const path = join(root, name);
  if (!lstatSync(path).isFile()) throw Error('Expected regular file: ' + name);
  return readFileSync(path);
}

// Only replace our generated assets. Fail closed on a directory with unknown content.
const previous = lstatSync(out, {throwIfNoEntry:false});
if (previous) {
  if (!previous.isDirectory() || readdirSync(out).some(name =>
    ![...files,worker].includes(name) || !lstatSync(join(out,name)).isFile())) {
    throw Error('Unexpected dist contents. Inspect before rebuilding.');
  }
  rmSync(out, {recursive:true});
}
mkdirSync(out);
const hash = createHash('sha256');
for (const name of files) {
  const data = source(runtime.includes(name) ? 'src/r2/' + name : name);
  if (runtime.includes(name) && /AIza[\w-]{35}|GOOGLE_BOOKS_API_KEY|drive-sync|localStorage/i.test(data.toString())) {
    throw Error('Unexpected legacy dependency');
  }
  hash.update(name).update(data);
  writeFileSync(join(out,name),data);
}
const template = source('scripts/test-worker.js').toString();
const version = hash.update(template).digest('hex').slice(0,16);
writeFileSync(join(out,worker), template
  .replace('__ASSETS__',JSON.stringify(['/', ...files.map(name => '/' + name)]))
  .replace('__VERSION__',version));
console.log('Cloudflare Test', version, readdirSync(out).sort());
