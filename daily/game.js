import {puzzle,turn,dayKey} from './puzzle.js';
import {dict} from './lang.js';
import {sourceFor} from './sources.js';
const $=id=>document.getElementById(id);
function read(k){try{return localStorage.getItem('mos.daily.'+k)}catch{return null}}
function write(k,v){try{localStorage.setItem('mos.daily.'+k,v)}catch{}}
const query=new URLSearchParams(location.search), today=dayKey();
let day=query.get('day');
if(!/^20\d\d-\d\d-\d\d$/.test(day)||!Number.isFinite(Date.parse(day))||dayKey(new Date(day))!==day||day>today)day=today;
const {start,goal,par,solution}=puzzle(day);
const source=sourceFor(query.get('src'),document.referrer);
const play=new URL($('play').href);
const params=new URLSearchParams({utm_source:source,utm_medium:'referral',utm_campaign:'mosatess_daily'});
params.forEach((v,k)=>play.searchParams.set(k,v));
play.searchParams.set('referrer',params.toString());
$('play').href=play.href;
const url=new URL(location.pathname,location.origin);
url.searchParams.set('day',day);
url.searchParams.set('src','friend');
let locale=[read('locale'),navigator.language.split('-')[0],'en'].find(k=>Object.hasOwn(dict,k));
let state=start, path=[], assisted=false, animating=false, notice, flash, focusCorner=null;
const won=()=>state===goal;
const arrows=['tl','tr','bl','br'].map((key,c)=>{
  const el=document.createElement('button');
  el.className='corner';
  el.style.left=(c%2)*50+'%';
  el.style.top=(c>>1)*50+'%';
  el.innerHTML='<b><svg aria-hidden="true"><use href="#rotate"/></svg></b>';
  el.onclick=()=>move(c);
  el.onmouseenter=()=>{if(matchMedia('(hover:hover)').matches){focusCorner=c;highlight(c)}};
  el.onmouseleave=el.onblur=()=>{focusCorner=null;highlight(null)};
  el.onfocus=()=>{if(el.matches(':focus-visible'))highlight(c)};
  $('arrows').append(el);
  return {key,el};
});
function highlight(c){
  const outline=$('outline');
  outline.classList.toggle('lit',c!==null&&!won()&&!animating);
  if(c!==null){
    outline.style.left=(2.7+(c%2)*37.84)+'%';
    outline.style.top=(2.7+(c>>1)*37.84)+'%';
  }
}
function tiles(el,s){
  el.replaceChildren(...Array.from(s,v=>{
    const tile=document.createElement('i');tile.className='tile c'+v;return tile;
  }));
}
function draw(){
  const t=dict[locale];
  document.documentElement.lang=locale;
  document.body.classList.toggle('solved',won());
  $('lang').value=locale;
  for(const el of document.querySelectorAll('[data-t]'))el.textContent=t[el.dataset.t];
  $('date').textContent=(day===today?t.daily:t.old)+' · '+new Intl.DateTimeFormat(locale,{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(day));
  $('title').innerHTML=(won()?t.win:t.title).replace('#',won()?path.length:par)
     .replace('5 поворота?','5 поворотов?').replace('5 повороти?','5 поворотів?');
  $('prompt').textContent=won()?t.done:t.prompt;
  if((won()||path.length>=par-1)&&!$('reward').hasAttribute('src'))$('reward').src='./kitten.jpg';
  const best=Number(read(day));
  const labels={en:'Personal best',uk:'Рекорд',ru:'Рекорд',es:'Mejor marca',pt:'Recorde'};
  $('best').textContent=best>0?labels[locale]+' · '+best+' / '+par:'';
  $('rules').textContent=t.rules;
  $('timing').textContent=t.timing;
  $('help').ariaLabel=t.help;
  $('symbols').title=$('symbols').ariaLabel=t.symbols;
  $('count').textContent=t.count+' '+path.length+' / '+par;
  $('share').querySelector('span').textContent=won()?t.result:t.share;
  $('undo').disabled=!path.length||won();
  $('reset').disabled=!path.length&&!assisted;
  for(const {key,el} of arrows){el.ariaLabel=t[key];el.disabled=won()}
  $('hint').disabled=won();
  tiles($('board'),state);tiles($('goal'),goal);
  highlight(focusCorner);
  if(day!==today)$('today').textContent=t.today;
}
function toast(s){
  clearTimeout(notice);$('toast').textContent=s;
  notice=setTimeout(()=>$('toast').textContent='',3000);
}
function clearHint(){clearTimeout(flash);arrows.forEach(a=>a.el.classList.remove('flash'));highlight(null)}
async function move(c,reverse=false){
  if(animating||won())return;
  clearHint();animating=true;
  const cells=$('board').children;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches && cells[0].animate){
    const first=(c%2)*2+(c>>1)*10;
    const animations=[];
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){
      const tile=cells[first+x+5*y];
      tile.style.zIndex=1;
      tile.style.transformOrigin=(150-x*100)+'% '+(150-y*100)+'%';
      animations.push(tile.animate([{transform:'rotate(0)'},{transform:'rotate('+(reverse?-90:90)+'deg)'}],{duration:225,easing:'ease-in-out'}).finished);
    }
    await Promise.allSettled(animations);
  }
  state=turn(state,c,!reverse);
  if(reverse)path.pop();else path.push(c);
  animating=false;
  if(won()){
    const best=Number(read(day));
    if(!best||path.length<best)write(day,String(path.length));
    focusCorner=null;
  }
  draw();
}
$('undo').onclick=()=>{if(path.length)move(path.at(-1),true)};
$('reset').onclick=()=>{if(!animating){clearHint();path=[];state=start;assisted=false;draw()}};
$('hint').onclick=()=>{
  if(animating||won())return;
  clearHint();
  if(path.some((v,i)=>v!==solution[i]))return toast(dict[locale].first);
  assisted=true;
  $('reset').disabled=false;
  const c=solution[path.length];
  highlight(c);arrows[c].el.classList.add('flash');
  flash=setTimeout(clearHint,2800);
};
$('lang').onchange=e=>{locale=e.target.value;write('locale',locale);draw()};
$('help').onclick=()=>$('instructions').showModal();
function symbols(flag){
  document.body.classList.toggle('marked',flag);
  $('symbols').setAttribute('aria-pressed',String(flag));
}
symbols(read('symbols')==='1');
$('symbols').onclick=()=>{
  const flag=!document.body.classList.contains('marked');
  symbols(flag);write('symbols',flag?'1':'0');
};
$('share').onclick=async()=>{
  const t=dict[locale], badge=path.length===par&&!assisted?'🏆':'🧩';
  const text='Mosatess Daily · '+day+'\n'+(won()?badge+' '+t.count+' '+path.length+'/'+par+(assisted?' · '+t.assisted:''):$('title').textContent);
  if(navigator.share){
    try{await navigator.share({text,url:url.href});return}catch(err){if(err.name==='AbortError')return}
  }
  const value=text+'\n'+url.href;
  try{await navigator.clipboard.writeText(value);toast(t.clip)}
  catch{const box=$('manual').querySelector('textarea');box.value=value;$('manual').showModal();box.select()}
};
if(day!==today){
  const link=document.createElement('a');link.id='today';link.href='./';$('links').append(link);
}
function checkDay(){
  if(!document.hidden&&dayKey()!==today&&day===today&&!query.has('day')&&(!path.length||won()))location.reload();
}
document.addEventListener('visibilitychange',checkDay);
setInterval(checkDay,60000);
draw();
