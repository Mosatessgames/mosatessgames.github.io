import assert from 'node:assert/strict';
import {sourceFor} from '../daily/sources.js';

for (const source of ['dlegameshub','dailygamehub','dledir','qorble','krillionverse','dailygamesatlas','newgamemap']) {
  assert.equal(sourceFor(source, ''), source);
  assert.equal(sourceFor(null, 'https://www.'+source+'.com/game?abc=123'), source);
  assert.equal(sourceFor(null, 'https://'+source+'.com/'), source);
}
assert.equal(sourceFor(null, 'https://krilldex.com/'), 'dles');
assert.equal(sourceFor(null, 'https://dles.today/'), 'dles');
assert.equal(sourceFor('friend', 'https://dledir.com/'), 'friend');
assert.equal(sourceFor('qorble', 'https://dles.today/'), 'qorble');
for (const value of ['unknown', 'constructor', 'https://dledir.com.example.org/', 'file://qorble.com/', '', null]) {
  assert.equal(sourceFor(value, value), 'mosatess_web');
}
console.log('Campaign labels and fallbacks passed');
