/* Alfred Archive — atmosphere, bookmarks and mobile reader. */
(() => {
 'use strict';
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const get=(k,f)=>{try{return localStorage.getItem(k)??f}catch{return f}};
 const put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const touch=matchMedia('(pointer: coarse)');
 const fmt=n=>String(n).padStart(2,'0');
 const header=$('.topbar'), menu=$('#contents');
 const controls=document.createElement('div');controls.className='top-controls';header.insertBefore(controls,menu);controls.append(menu);
 const sound=document.createElement('button');sound.type='button';sound.id='sound-toggle';sound.className='sound-toggle outline-btn';
 sound.innerHTML='<span class="sound-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="sound-label">ЗВУК ВЫКЛ.</span>';
 controls.prepend(sound);
 const audio=$('#soundtrack');if(!audio)return;audio.loop=true;try{audio.volume=.42}catch{}
 let objectURL=null;
 const fileInput=document.createElement('input');fileInput.type='file';fileInput.accept='audio/*';fileInput.hidden=true;fileInput.setAttribute('aria-label','Выбрать локальный аудиофайл');document.body.append(fileInput);
 fileInput.addEventListener('change',()=>{const f=fileInput.files[0];if(!f)return;if(objectURL)URL.revokeObjectURL(objectURL);objectURL=URL.createObjectURL(f);audio.src=objectURL;fileInput.value='';playSound();});
 let soundWanted=get('alfred-sound','auto')!=='off', intent=0, soundError=false;
 function soundUI(){
  const playing=!audio.paused&&!audio.ended;
  sound.classList.toggle('is-playing',playing);
  sound.setAttribute('aria-pressed',String(playing));
  const label=playing?'Выключить музыку':objectURL?'Включить музыку':'Выбрать свой аудиофайл';
  sound.setAttribute('aria-label',label);sound.title=label;
  $('.sound-label').textContent=playing?'ЗВУК ВКЛ.':objectURL?'ЗВУК ВЫКЛ.':'ВЫБРАТЬ ТРЕК';
  document.body.classList.toggle('music-playing',playing);
 }
 async function playSound(){
  if(!objectURL)return;
  const my=++intent;
  soundWanted=true;put('alfred-sound','on');
  try{await audio.play();if(my!==intent||!soundWanted)audio.pause();}
  catch(e){if(my===intent){soundWanted=false;soundUI();if(audio.error||soundError)showToast('Не удалось прочитать аудиофайл');else showToast('Нажми на кнопку звука ещё раз');}}
 }
 function stopSound(){++intent;soundWanted=false;put('alfred-sound','off');audio.pause();soundUI();}
 sound.addEventListener('click',()=>{if(!objectURL){fileInput.click();return}if(!audio.paused)stopSound();else playSound();});
 ['play','pause','ended','playing'].forEach(e=>audio.addEventListener(e,soundUI));
 audio.addEventListener('error',()=>{soundError=true;soundUI()});
 soundUI();
 const start=$('.cover-foot .pill');const nudge=$('.scroll-nudge');
 const chaptersNew=$$('.chapter-intro');
 chaptersNew.forEach((el,i)=>{el.dataset.chapter=String(i+1);el.id='part-'+(i+1);});
 start.setAttribute('href','#part-1');nudge.setAttribute('href','#part-1');
 [start,nudge,$('#resume')].forEach(el=>el.addEventListener('click',()=>{if(soundWanted&&audio.paused)playSound();}));
 const track=document.createElement('div');track.className='track-card';
 track.innerHTML='<div class="track-icon" aria-hidden="true">♪</div><div><small>САУНДТРЕК / 01</small><strong>Свой саундтрек</strong><span>Выбери файл · хранится только у тебя</span></div><button type="button" class="track-play" aria-label="Включить или выключить саундтрек">▶</button>';
 $('.cover-foot').after(track);
 track.querySelector('button').addEventListener('click',()=>sound.click());
 function trackState(){const b=track.querySelector('button');b.textContent=audio.paused?'▶':'Ⅱ';b.setAttribute('aria-pressed',String(!audio.paused));}
 ['play','pause','ended'].forEach(e=>audio.addEventListener(e,trackState));trackState();document.body.classList.add('sound-ready');
 // Private bookmarks, stored only in this browser.
 let saved=new Set();
 try{saved=new Set(JSON.parse(get('alfred-bookmarks','[]')).filter(n=>Number.isInteger(n)&&n>=1&&n<=15))}catch{}
 const shelf=document.createElement('section');shelf.className='bookmark-shelf';
 const list=$('#index-list');list.before(shelf);
 function refresh(){
  $$('[data-bookmark]').forEach(b=>{const n=Number(b.dataset.bookmark),active=saved.has(n);b.classList.toggle('saved',active);b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-label',active?'Удалить закладку страницы '+n:'Сохранить страницу '+n+' в закладки');b.querySelector('.bookmark-icon').textContent=active?'◆':'◇';b.querySelector('.bookmark-text').textContent=active?'СОХРАНЕНО':'СОХРАНИТЬ';});
  const labels=[...saved].sort((a,b)=>a-b);
  shelf.innerHTML='<div class="shelf-head"><span>◆ МОИ ЗАКЛАДКИ</span><span>'+fmt(labels.length)+'/15</span></div>'+(labels.length?labels.map(n=>'<a class="index-link saved-link" href="#p'+fmt(n)+'" data-index="'+n+'"><span>'+fmt(n)+'</span><span>'+escapeHTML(quotes[n-1][0])+'</span><span>↗</span></a>').join(''):'<p>Отмечай любимые цитаты — они появятся здесь.</p>');
 }
 $$('.page').forEach((el,i)=>{
  const n=i+1;
  const b=document.createElement('button');b.type='button';b.className='bookmark-btn';b.dataset.bookmark=String(n);b.innerHTML='<span class="bookmark-icon">◇</span><span class="bookmark-text">СОХРАНИТЬ</span>';
  el.querySelector('.attribution').append(b);
  b.addEventListener('click',()=>{if(saved.has(n)){saved.delete(n);showToast('Закладка удалена')}else{saved.add(n);showToast('Цитата в твоих закладках')};put('alfred-bookmarks',JSON.stringify([...saved]));refresh();});
  el.dataset.chapter=String(Math.floor(i/3)+1);
  const ornament=document.createElement('div');ornament.className='scene-geometry';ornament.setAttribute('aria-hidden','true');
  ornament.innerHTML='<i></i><i></i><i></i><i></i><b></b><em></em>';
  el.prepend(ornament);
  const line=document.createElement('div');line.className='scene-tracer';line.setAttribute('aria-hidden','true');el.append(line);
 });
 refresh();
 // Cinematic chapter separators, with different geometric symbols.
 chaptersNew.forEach((el,i)=>{
  const deco=document.createElement('div');deco.className='chapter-machine';deco.setAttribute('aria-hidden','true');
  deco.innerHTML='<div class="machine-orbit"><i></i><i></i><i></i></div><div class="machine-axis"></div><div class="machine-cross">+</div><div class="machine-label">ARCHIVE / '+fmt(i+1)+'<br>FILE // '+fmt(i*3+1)+'–'+fmt(i*3+3)+'</div>';
  el.prepend(deco);
  const small=document.createElement('div');small.className='chapter-meter';small.setAttribute('aria-hidden','true');small.innerHTML='<span></span>'.repeat(5);el.append(small);[...small.children].slice(0,i+1).forEach(span=>span.classList.add('filled'));
 });
 const nav=$('.reader-nav'),mobileCount=document.createElement('div');
 mobileCount.className='mobile-page-count';mobileCount.setAttribute('aria-hidden','true');mobileCount.textContent='00/15';nav.insertBefore(mobileCount,nav.querySelector('span'));
 const scenes=$$('.page,.chapter-intro,.cover,.end');
 if('IntersectionObserver' in window){
  const activeScenes=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{target.classList.toggle('scene-active',isIntersecting);if(isIntersecting)target.classList.add('scene-seen');}),{threshold:.17});
  scenes.forEach(el=>activeScenes.observe(el));
 }else scenes.forEach(el=>el.classList.add('scene-active','scene-seen'));
 let scheduled=false;
 function polish(){
  scheduled=false;const now=$('#page-count').textContent;mobileCount.textContent=now+'/15';
  document.body.dataset.scene=String(current);
  if(motion.matches)return;
  const h=innerHeight||1;
  scenes.forEach(el=>{
   if(!el.classList.contains('scene-active'))return;
   const r=el.getBoundingClientRect(),p=Math.max(0,Math.min(1,(h-r.top)/(h+r.height)));
   el.style.setProperty('--scene-progress',p.toFixed(3));
   el.style.setProperty('--scene-drift',((p-.5)*(touch.matches?22:64)).toFixed(1)+'px');
  });
 }
 const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(polish)}};
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue,{passive:true});queue();
 if(!touch.matches&&!motion.matches){
  const cover=$('#cover');
  cover.addEventListener('pointermove',e=>{const r=cover.getBoundingClientRect();cover.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');cover.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');},{passive:true});
 }
})();