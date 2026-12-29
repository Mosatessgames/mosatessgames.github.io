import {puzzle,turn,dayKey} from '../daily/puzzle.js';
import assert from 'node:assert/strict';
const seen=new Set();
let repeat=0,last;
for(let i=0;i<730;i++){
 const d=dayKey(new Date(Date.UTC(2026,11,28+i)));
 const p=puzzle(d);
 assert.deepEqual(p,puzzle(d));
 assert.equal(p.goal.length,25);
 assert.equal(p.start.length,25);
 assert.match(p.start,/^[0-3]{25}$/);
 assert.notEqual(p.start,last);
 assert.notEqual(p.start,p.goal);
 assert.equal(p.solution.length,p.par);
 assert.equal(p.solution.reduce((s,c)=>turn(s,c),p.start),p.goal);
 for(let c=0;c<4;c++)assert.equal(turn(turn(p.start,c),c,false),p.start);
 let states=new Set([p.start]);
 for(let n=1;n<p.par;n++){
   states=new Set([...states].flatMap(s=>[0,1,2,3].map(c=>turn(s,c))));
   assert(!states.has(p.goal));
 }
 last=p.start;
 if(seen.has(p.start+p.goal))repeat++;
 seen.add(p.start+p.goal);
}
assert.equal(repeat,0);console.log('730 daily puzzles passed. Repeats:',repeat,'unique:',seen.size)
