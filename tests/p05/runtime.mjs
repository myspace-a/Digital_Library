// Pure routing and storage-boundary checks. No browser or network.
import assert from 'node:assert/strict';
import { read, write } from '../../src/r2/database.js';

for (const [href, expected] of [
  ['http://localhost:3000/', 'dev'],
  ['https://digital-library-d19.pages.dev/', 'test'],
  ['https://feature.digital-library-d19.pages.dev/', 'preview'],
  ['https://myspace-a.github.io/Digital_Library/', null],
  ['https://unknown.invalid/', null]
]) {
  globalThis.location = {href};
  const calls = [];
  globalThis.indexedDB = {open(name) {
    calls.push(name);
    throw new Error('simulated private input');
  }};
  await assert.rejects(read(), {name:'LibraryError', message:'UNAVAILABLE'});
  await assert.rejects(write([{op:'addShelf', data:{name:'Synthetic'}}]),
    {name:'LibraryError', message:'UNAVAILABLE'});
  assert.deepEqual(calls, expected ? Array(2).fill('digital-library-r2-' + expected) : []);
}
console.log('5 runtime cases passed for reads and writes');
