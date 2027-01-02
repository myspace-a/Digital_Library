// Cloudflare Test and previews only. No bundler or network required.
import {readFileSync, writeFileSync, lstatSync, mkdirSync, rmSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'dist');
const files = ['index.html', 'app.js', 'style.css', 'manifest.json', 'icon-192.png', 'icon-512.png'];
const worker = 'service-worker.js';

function source(name) {
  const path = join(root, name);
  if (!lstatSync(path).isFile()) throw Error('Expected regular file: ' + name);
  return readFileSync(path);
}

function replaceOnce(input, pattern, replacement) {
  if (input.match(pattern)?.length !== 1) throw Error('Review changed Test build inputs');
  return input.replace(pattern, replacement);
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
  let data = source(name);
  if (name === 'app.js') {
    data = replaceOnce(data.toString(), /^const GOOGLE_BOOKS_API_KEY = [^;\n]+;$/gm,
      "const GOOGLE_BOOKS_API_KEY = '';");
    if (/AIza[\w-]{35}/.test(data)) throw Error('Unexpected Google API key');
  }
  if (name === 'index.html') {
    data = replaceOnce(data.toString(), /^ +<button id="drawerDrive".*<\/button>$/gm, '');
    data = replaceOnce(data, /  <!-- Step 15:[\s\S]*?<script src="drive-sync\.js"><\/script>/g, '');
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
