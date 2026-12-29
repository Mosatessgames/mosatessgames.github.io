// A web miniature of Mosatess. The four 3x3 windows share a row and column.
const patterns = [
  '0111012221100011222101110', '0111010001102011000101110',
  '0111012221120211222101110','0111012221123211222101110',
  '0101012121023201212101010','0010001110122210121001210',
  '1121112221223221222111211','0110012210123210122100110',
  '0101011111111110111000100','0010001110112110111000100',
  '0010001210111110121000100','0010001210123210121000100',
  '0111012221021200212001110','1121112221113110121000100'
];
export const dayKey = (date = new Date()) => date.toISOString().slice(0,10);
export function turn(state, corner, clockwise = true) {
  const offset = [0,2,10,12][corner], out = [...state];
  for(let y=0;y<3;y++) for(let x=0;x<3;x++)
    out[offset+y*5+x] = state[offset+(clockwise?(2-x)*5+y:x*5+2-y)];
  return out.join('');
}
// Reverse breadth-first search gives an exact minimum, even for symmetric targets.
export function puzzle(date) {
  const day = Math.floor(Date.parse(date+'T00:00:00Z')/86400000);
  const round=Math.floor(day/patterns.length);
  let seed=((day%patterns.length + 1486*patterns.length) ^ 77271)>>>0;
  const random=n=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(seed / 4294967296 * n);
  };
  const palette=['0','1','2','3'];
  for(let n=3;n>0;n--){
    const k=random(n+1);
    [palette[n],palette[k]]=[palette[k],palette[n]];
  }
  const offset=round-1486;
  // Alternate colour permutations and solution paths on returning motifs.
  const order=[...palette];
  let code=((offset*7)%24+24)%24;
  for(let i=0;i<4;i++){
    palette[i]=order.splice(code%order.length,1)[0];
    code=Math.floor(code/(4-i));
  }
  const pattern=patterns[day%patterns.length];
  const goal=[...pattern].map(i=>palette[i]).join('');
  const par=[3,4,4,4,5,5,4][(day+3)%7];
  const seen=new Map([[goal,[]]]);
  let layer=[goal];
  for(let d=1;d<=par;d++){
    const next=[];
    for(const state of layer) for(let c=0;c<4;c++){
      const s=turn(state,c,false);
      if(seen.has(s)) continue;
      seen.set(s,[c,...seen.get(state)]);
      next.push(s);
    }
    layer=next;
  }
  const good=layer.filter(s=>new Set(seen.get(s)).size>=3);
  const choices=good.length?good:layer;
  const index=random(choices.length)+offset+Math.floor(offset/24);
  const start=choices[(index%choices.length+choices.length)%choices.length];
  return {start,goal,par,solution:seen.get(start)};
}
