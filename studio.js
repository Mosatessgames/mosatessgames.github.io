import {dayKey,puzzle} from './daily/puzzle.js';
import {dict} from './daily/lang.js';
import {sourceFor} from './daily/sources.js';

const $=id=>document.getElementById(id);
const q=new URLSearchParams(location.search);
const source=sourceFor(q.get('src'),document.referrer);
const daily=new URL($('puzzle').href);
if(source!=='mosatess_web')daily.searchParams.set('src',source);
if(q.has('day'))daily.searchParams.set('day',q.get('day'));
$('puzzle').href=daily.href;
if(q.has('day'))location.replace(daily.href);

const store=new URL($('android').href);
const tags=new URLSearchParams({utm_source:source,utm_medium:'referral',utm_campaign:'mosatess_studio'});
tags.forEach((v,k)=>store.searchParams.set(k,v));
store.searchParams.set('referrer',tags.toString());
$('android').href=store.href;

const strings={
 en:["Free browser puzzle","Rotate the corners to match the pattern. A new puzzle every day.","Play today's puzzle","Turn squares and fit shapes to reveal the pictures in your gallery.","View on Google Play"],
 uk:["Безкоштовна гра в браузері","Повертай кути поля, щоб відтворити візерунок. Щодня нова задача.","Розв’язати задачу дня","Повертай квадрати й розставляй фігури, щоб відкривати картини в галереї.","Відкрити в Google Play"],
 ru:["Бесплатная игра в браузере","Поворачивай углы поля, чтобы собрать узор. Каждый день новая задача.","Решить задачу дня","Поворачивай квадраты и расставляй фигуры, чтобы открывать картины в галерее.","Открыть в Google Play"],
 es:["Juego gratis en el navegador","Gira las esquinas hasta formar el patrón. Un nuevo reto cada día.","Jugar al reto de hoy","Gira cuadrados y encaja piezas para descubrir las imágenes de tu galería.","Ver en Google Play"],
 pt:["Jogo grátis no navegador","Gire os cantos para formar o padrão. Um novo desafio por dia.","Jogar o desafio de hoje","Gire quadrados e encaixe peças para revelar as imagens da sua galeria.","Ver no Google Play"]
};
function render(lang){
  document.documentElement.lang=lang;
  $('lang').value=lang;
  ['dailyTag','dailyText','dailyButton','androidText','androidButton'].forEach((id,i)=>$(id).textContent=strings[lang][i]);
  for(const key of ['privacy','contact'])$(key).textContent=dict[lang][key];
}
let saved;
try{saved=localStorage.getItem('mos.daily.locale')}catch{}
render([saved,navigator.language.split('-')[0],'en'].find(k=>Object.hasOwn(strings,k)));
$('lang').onchange=({target})=>{
  render(target.value);
  try{localStorage.setItem('mos.daily.locale',target.value)}catch{}
};
for(const tile of puzzle(dayKey()).start){
  const i=document.createElement('i');
  i.className='t'+tile;
  $('mini').append(i);
}
