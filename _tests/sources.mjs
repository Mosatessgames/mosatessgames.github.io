import assert from 'node:assert/strict';
import {sourceFor} from '../daily/sources.js';

for (const host of [
  'dlegameshub.com','dailygamehub.com','dledir.com','qorble.com','krillionverse.com',
  'dailygamesatlas.com','newgamemap.com','playlin.io','findle.org','dleslist.com',
  'listdle.com','todaysdailies.com','browsergamesdaily.org','github.com',
  'youtube.com','instagram.com','tiktok.com'
]) {
  const source = host.split('.')[0];
  assert.equal(sourceFor(source, ''), source);
  assert.equal(sourceFor(null, 'https://www.'+host+'/game?abc=123'), source);
  assert.equal(sourceFor(null, 'https://'+host+'/'), source);
  assert.equal(sourceFor(null, 'https://'+host+'.example.org/'), 'mosatess_web');
}
for (const [host, label] of [
  ['m.youtube.com','youtube'], ['youtu.be','youtube'],
  ['l.instagram.com','instagram'], ['vm.tiktok.com','tiktok']
]) {
  assert.equal(sourceFor('', 'https://'+host+'/video?test=1'), label);
  assert.equal(sourceFor('friend', 'https://'+host+'/'), 'friend');
  assert.equal(sourceFor(null, 'https://'+host+'.example.org/'), 'mosatess_web');
}
assert.equal(sourceFor('youtube', 'https://l.instagram.com/'), 'youtube');
assert.equal(sourceFor(null, 'https://krilldex.com/'), 'dles');
assert.equal(sourceFor(null, 'https://dles.today/'), 'dles');
assert.equal(sourceFor('friend', 'https://dledir.com/'), 'friend');
assert.equal(sourceFor('qorble', 'https://dles.today/'), 'qorble');
for (const value of ['unknown', 'constructor', 'https://dledir.com.example.org/', 'file://qorble.com/', '', null]) {
  assert.equal(sourceFor(value, value), 'mosatess_web');
}
console.log('Campaign labels and fallbacks passed');
