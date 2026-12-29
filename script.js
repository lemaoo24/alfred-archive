'use strict';
const quotes=[["Ирония","Что толку от всех этих отжиманий, если вы не можете поднять |бревно?|","Бэтмен: Начало","2005","У Альфреда даже спасение Брюса не обходится без сухого юмора.","https://www.imdb.com/title/tt0372784/characters/nm0000323/"],["Двойная жизнь","Бэтмен попал на первую полосу, а Брюс Уэйн — |на восьмую.|","Бэтмен: Начало","2005","За образом героя легко забыть о собственной жизни.","https://www.imdb.com/title/tt0372784/characters/nm0000323/"],["Правда","Вы никогда не умели |лгать мне.|","Бэтмен против Супермена","2016","Доверие не требует безупречной маски.","https://www.imdb.com/title/tt2975590/characters/nm0000460/"],["Фундамент","Думаю, это хорошая возможность |укрепить фундамент.|","Бэтмен: Начало","2005","Иногда после разрушения стоит не просто восстановить прежнее, а построить лучше.","https://www.imdb.com/title/tt0372784/quotes/"],["Черта","Вы первым |перешли черту|, сэр.","Тёмный рыцарь","2008","Альфред не позволяет цели оправдывать любой поступок.","https://en.wikiquote.org/wiki/The_Dark_Knight"],["Ожидание","Вы просто ждёте, надеясь, что всё |снова пойдёт плохо.|","Тёмный рыцарь: Возрождение легенды","2012","Иногда мы держимся за прошлое, потому что не умеем жить иначе.","https://www.imdb.com/title/tt1345836/characters/nm0000323/"],["Поворот","Всё должно было стать хуже, прежде чем станет |лучше.|","Тёмный рыцарь","2008","Перемены редко начинаются в комфортных обстоятельствах.","https://www.imdb.com/title/tt0468569/characters/nm0000323/"],["Утрата","Не хочу провести оставшиеся годы, |оплакивая старых друзей.|","Бэтмен","1989","Забота иногда звучит как просьба сохранить себя.","https://www.imdb.com/title/tt0096895/characters/nm0001284/"],["Выдержка","Терпите, мастер Уэйн. |Выдержите это.|","Тёмный рыцарь","2008","Не всякая борьба требует ответного удара. Иногда достаточно не сломаться.","https://clip.cafe/the-dark-knight-2008/people-are-dying-alfred/"],["Жестокость","Безумие, ярость, чувство бессилия превращают добрых людей в |жестоких.|","Бэтмен против Супермена","2016","Опасность не всегда снаружи; боль может изменить человека изнутри.","https://clip.cafe/batman-v-superman-dawn-of-justice-2016/were-criminals-alfred/"],["Верность","Вы дороги мне так же, как были дороги |вашим матери и отцу.|","Тёмный рыцарь: Возрождение легенды","2012","Служение становится родством, когда судьба другого человека действительно важна.","https://www.imdb.com/title/tt1345836/characters/nm0000323/"],["Выбор","Он может сделать выбор, на который больше никто не способен. |Правильный выбор.|","Тёмный рыцарь","2008","Сила героя измеряется не славой, а ответственностью за трудное решение.","https://gointothestory.blcklst.com/daily-dialogue-november-4-2016-80bbf2f44fec/"],["Хаос","Некоторые люди просто хотят смотреть, |как горит мир.|","Тёмный рыцарь","2008","Не всякое зло можно объяснить выгодой или здравым смыслом.","https://en.wikiquote.org/wiki/The_Dark_Knight_(film)"],["Вера","|Никогда.|","Бэтмен: Начало","2005","Брюс спрашивает, не потерял ли Альфред веру в него. В ответ — всего одно слово.","https://www.imdb.com/title/tt0372784/characters/nm0000323/"],["Возрождение","Зачем мы падаем, сэр? Чтобы научиться |подниматься.|","Бэтмен: Начало","2005","Альфред повторяет урок Томаса Уэйна в момент, когда Брюсу особенно нужна надежда.","https://www.imdb.com/title/tt0372784/quotes/"]];
const chapters=[
 {roman:'I',name:'Ирония',desc:'Улыбка под маской серьёзности. Даже в тёмном городе есть место юмору.'},
 {roman:'II',name:'Реальность',desc:'Порой самое важное — услышать неприятную правду от человека, который знает тебя лучше всех.'},
 {roman:'III',name:'Выдержка',desc:'Что делать, когда мир перестаёт быть привычным? Оставаться собой.'},
 {roman:'IV',name:'Выбор',desc:'О боли, верности и цене решения, за которое приходится отвечать.'},
 {roman:'V',name:'Надежда',desc:'Между хаосом и верой. Три заключительные реплики, из которых рождается новый путь.'}
];
const escapeHTML=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0'), pageID=n=>'p'+pad(n);
const clean=s=>s.replaceAll('|','');
function quoteMarkup(value){
 let emphasis=false,i=0;
 return value.split('|').map(part=>{
  const fragment=part.split(/(\s+)/).map(word=>/\S/.test(word)?'<span class="word'+(emphasis?' key':'')+'" style="--w:'+i+++'">'+escapeHTML(word)+'</span>':word).join('');
  emphasis=!emphasis; return fragment;
 }).join('');
}
let pages='',index='';
const layouts=['left','frame','right','center','left','frame','right','center','left','frame','right','center','center','center','center'];
for(let i=0;i<quotes.length;i++){
 const n=i+1,[tag,quote,film,year,context,url]=quotes[i],ch=chapters[Math.floor(i/3)];
 if(i%3===0){
 pages+='<section class="chapter-intro" aria-labelledby="chapter-'+ch.roman+'"><span class="chapter-ghost" aria-hidden="true">'+ch.roman+'</span><div class="chapter-layout reveal"><div class="chapter-inset">ЧАСТЬ '+ch.roman+' / V<strong>'+ch.roman+'.</strong>СТРАНИЦЫ '+pad(n)+' — '+pad(n+2)+'</div><div><h2 class="chapter-title" id="chapter-'+ch.roman+'">'+ch.name+'<span class="accent">.</span></h2><p class="chapter-desc">'+ch.desc+'</p></div></div></section>';
 index+='<div class="index-group">ЧАСТЬ '+ch.roman+' · '+ch.name.toUpperCase()+'</div>';
 }
 pages+='<article class="page" data-page="'+n+'" data-layout="'+layouts[i]+'" id="'+pageID(n)+'" style="--glow:'+(0.04+i*.006)+'" aria-label="Страница '+n+': '+tag+'"><span class="page-no" aria-hidden="true">'+pad(n)+'</span><span class="mini-ornament" aria-hidden="true"></span><div class="page-content reveal"><div class="page-tag"><i></i> '+ch.roman+' / '+tag.toUpperCase()+' · '+pad(n)+'</div><span class="quote-mark" aria-hidden="true">“</span><blockquote class="quote" aria-label="'+escapeHTML(clean(quote))+'">'+quoteMarkup(quote)+'</blockquote><p class="context">'+escapeHTML(context)+'</p><div class="attribution"><span>— АЛЬФРЕД ПЕННИУОРТ</span><a href="'+url+'" target="_blank" rel="noopener noreferrer" aria-label="Источник: '+film+' ('+year+')">'+film+' · '+year+' ↗</a><button class="copy-btn" data-copy="'+i+'" aria-label="Скопировать цитату '+n+'">⧉ КОПИРОВАТЬ</button></div></div><div class="page-bottom"><span>ARCHIVE / '+pad(n)+'</span><i class="bar"></i><span>'+pad(n)+'/15</span></div></article>';
 index+='<a class="index-link" href="#'+pageID(n)+'" data-index="'+n+'"><span>'+pad(n)+'</span><span>'+tag+'</span><span>↗</span></a>';
}
if(!document.querySelector('#pages .page'))document.querySelector('#pages').innerHTML=pages;
if(!document.querySelector('#index-list .index-link'))document.querySelector('#index-list').innerHTML=index;
const sections=[...document.querySelectorAll('[data-page]')],pageEls=[...document.querySelectorAll('.page')],modal=document.querySelector('#index-dialog'),topTitle=document.querySelector('#top-title'),counter=document.querySelector('#page-count'),prev=document.querySelector('#prev'),next=document.querySelector('#next'),progress=document.querySelector('#progress'),resume=document.querySelector('#resume'),toast=document.querySelector('#toast');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let current=0,lastSaved=0,queued=false,toastTimer;
try{lastSaved=Number(localStorage.getItem('alfred-last-page'))||0;}catch{}
if(lastSaved>0&&lastSaved<=15){resume.hidden=false;resume.textContent='Продолжить · '+pad(lastSaved)+' →';resume.addEventListener('click',()=>go(lastSaved));}
const mobileReader=()=>matchMedia('(max-width:700px), (pointer:coarse)').matches;
function navTarget(n){return n===0?'cover':n===16?'end':pageID(n)}
function updateNav(){prev.href='#'+navTarget(Math.max(0,current-1));next.href='#'+navTarget(Math.min(16,current+1));prev.setAttribute('aria-disabled',String(current===0));next.setAttribute('aria-disabled',String(current===16));}
function go(n){n=Math.max(0,Math.min(16,n));const el=sections[n];if(!el)return;if(mobileReader()||reduced){const y=el.getBoundingClientRect().top+window.scrollY-document.querySelector('.topbar').offsetHeight;window.scrollTo(0,Math.max(0,y));}else el.scrollIntoView({behavior:'smooth',block:'start'});if(n>0&&n<16)try{localStorage.setItem('alfred-last-page',String(n))}catch{};requestSync();}
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in-view');}),{threshold:.08}); document.querySelectorAll('.page,.reveal').forEach(el=>observer.observe(el));}else document.querySelectorAll('.page,.reveal').forEach(el=>el.classList.add('in-view'));
function sync(){
 queued=false;
 const center=innerHeight*.48;
 let closest=0,dist=Infinity;
 sections.forEach((el,i)=>{const r=el.getBoundingClientRect();const d=r.top<=center&&r.bottom>=center?0:Math.min(Math.abs(r.top-center),Math.abs(r.bottom-center));if(d<dist){dist=d;closest=i}});
 if(closest!==current){
 current=closest;counter.textContent=pad(Math.min(15,current));topTitle.textContent=current===0?'ПРЕДИСЛОВИЕ':current===16?'ПОСЛЕСЛОВИЕ':quotes[current-1][0].toUpperCase();
 updateNav();
 if(current>0&&current<16)try{localStorage.setItem('alfred-last-page',String(current))}catch{}
 document.querySelectorAll('.index-link').forEach(a=>{const active=Number(a.dataset.index)===current;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 }
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?Math.min(100,Math.max(0,scrollY/max*100)):0)+'%';
 if(!reduced)pageEls.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom>-100&&r.top<innerHeight+100){let f=(r.top-innerHeight/2)/innerHeight;el.style.setProperty('--drift',Math.round(f*90)+'px');el.style.setProperty('--spin',(f*60)+'deg')}});
}
function requestSync(){if(!queued){queued=true;requestAnimationFrame(sync);}}
addEventListener('scroll',requestSync,{passive:true});addEventListener('resize',requestSync);sync();
updateNav();
prev.onclick=e=>{if(current===0){e.preventDefault();return}if(!mobileReader()){e.preventDefault();go(current-1)}};next.onclick=e=>{if(current===16){e.preventDefault();return}if(!mobileReader()){e.preventDefault();go(current+1)}};
const hasDialog=typeof modal.showModal==='function';if(hasDialog)document.body.classList.add('has-dialog');
function openIndex(e){if(!hasDialog)return;if(e)e.preventDefault();if(!modal.open){modal.showModal();document.body.style.overflow='hidden';}}
document.querySelector('#contents').onclick=openIndex;document.querySelector('#end-contents').onclick=openIndex;
document.querySelector('#close-index').onclick=()=>modal.close();
modal.addEventListener('close',()=>{document.body.style.overflow='';});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close();const link=e.target.closest('.index-link');if(link){e.preventDefault();modal.close();document.body.style.overflow=String();requestAnimationFrame(()=>go(Number(link.dataset.index)));}});
addEventListener('keydown',e=>{if(modal.open||/INPUT|TEXTAREA|BUTTON|A/.test(document.activeElement?.tagName||''))return;if(e.key==='ArrowRight'){e.preventDefault();go(current+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(current-1)}});
function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
document.querySelector('#pages').addEventListener('click',async e=>{
 const btn=e.target.closest('[data-copy]');if(!btn)return;
 const q=quotes[Number(btn.dataset.copy)],value='«'+clean(q[1])+'» — Альфред Пенниуорт, '+q[2]+' ('+q[3]+')';
 try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText(value);showToast('Цитата скопирована');}
 catch{let t=document.createElement('textarea');t.value=value;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();if(ok)showToast('Цитата скопирована');else{const s=getSelection();s.removeAllRanges();const range=document.createRange();range.selectNodeContents(btn.closest('.page').querySelector('blockquote'));s.addRange(range);showToast('Текст выделен — Ctrl+C');}}
});
document.body.classList.add('reader-ready');
// Procedural particle field.
const canvas=document.getElementById('atmosphere'),ctx=canvas.getContext('2d');
let W=0,H=0,dpr=1,time=0,pointerX=.5,pointerY=.5,smoothX=.5,smoothY=.5;
const mobileParticles=matchMedia('(pointer:coarse)').matches||innerWidth<700;
const rand=()=>Math.random(),particles=Array.from({length:mobileParticles?62:115},()=>({angle:rand()*Math.PI*2,r:.2+rand()*.9,speed:(.001+rand()*.004)*(rand()>.5?1:-1),size:.35+rand()*1.7,alpha:.12+rand()*.5,phase:rand()*Math.PI*2}));
function resize(){W=innerWidth;H=innerHeight;dpr=Math.min(mobileParticles?1.4:2,devicePixelRatio||1);canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);if(reduced)draw();}
addEventListener('resize',resize);addEventListener('pointermove',e=>{pointerX=e.clientX/W;pointerY=e.clientY/H;},{passive:true});
function draw(){
 ctx.clearRect(0,0,W,H);smoothX+=(pointerX-smoothX)*.025;smoothY+=(pointerY-smoothY)*.025;
 const cx=W*.52+(smoothX-.5)*50,cy=H*.48+(smoothY-.5)*40,radius=Math.min(W,H)*.55,theta=time*.00023;
 for(const p of particles){
  const a=p.angle+time*p.speed,rr=radius*p.r,x=cx+Math.cos(a+theta)*rr*1.28,y=cy+Math.sin(a+theta)*rr*.77;
  const opacity=p.alpha*(.55+.45*Math.sin(time*.006+p.phase));ctx.fillStyle=current===13?'rgba(255,155,68,'+opacity+')':'rgba(208,244,103,'+opacity+')';
  ctx.beginPath();ctx.arc(x,y,p.size,0,Math.PI*2);ctx.fill();
  if(p.size>1.65&&p.r>.7){ctx.strokeStyle='rgba(211,244,124,.095)';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*15,y+Math.sin(a)*15);ctx.stroke()}
 }
 if(!reduced&&!document.hidden){time++;frameId=requestAnimationFrame(draw)}
}
let frameId=0;resize();if(!reduced)draw();document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(frameId);if(!document.hidden&&!reduced)frameId=requestAnimationFrame(draw)});
