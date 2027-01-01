'use strict';
(function(){
 const translations={
 kk:{welcome:'Жаңа тілге алғашқы қадам',desc:'Өзіңе ыңғайлы қарқынмен тіл үйрен. Қысқа сабақтар, жаңа сөздер және көңілді тапсырмалар сені күтеді.',start:'Бастау',choose:'Көмекшіңді таңда',pick:'Саған ұнайтын қоян оқу барысында көмектеседі.',change:'Көмекшіні ауыстыру',close:'Жабу',show:'Көмек көрсету',tips:{home:'Сәлем! Курстарды ашып, үйренгің келетін тілді таңда.',courses:'Тілді таңда да, бірінші сабаққа өт.',lesson:'Сөздерді қарап шық. Дайын болсаң, тестті баста.',quiz:'Дұрыс аударманы таңдап, жауабыңды тексер.',words:'Тыңдау түймесін басып, сөздің айтылуын тыңда.',game:'Жалауды танып, елді таңда. Ойынға монета керек.',progress:'Мұнда жетістіктерің мен монеталарың көрсетіледі.',profile:'Есіміңді жазып, сақтай аласың.'}},
 ru:{welcome:'Первый шаг к новому языку',desc:'Изучай языки в своём темпе. Тебя ждут короткие уроки, новые слова и интересные задания.',start:'Начать',choose:'Выбери помощника',pick:'Заяц будет сопровождать тебя и подсказывать во время обучения.',change:'Сменить помощника',close:'Закрыть',show:'Открыть подсказку',tips:{home:'Привет! Открой курсы и выбери язык, который хочешь изучать.',courses:'Выбери язык и начни первый урок.',lesson:'Изучи слова и начни тест, когда будешь готов.',quiz:'Выбери правильный перевод и проверь ответ.',words:'Нажми на динамик, чтобы послушать произношение.',game:'Угадай страну по флагу. Для игры нужны монеты.',progress:'Здесь видны твои достижения и монеты.',profile:'Здесь можно написать и сохранить своё имя.'}},
 en:{welcome:'Your first step into a new language',desc:'Learn at your own pace with short lessons, new words and fun activities.',start:'Get started',choose:'Choose your helper',pick:'Your rabbit will guide you through your learning.',change:'Change helper',close:'Close',show:'Show help',tips:{home:'Hello! Open courses and choose a language.',courses:'Choose a language and start your first lesson.',lesson:'Study the words, then start the quiz.',quiz:'Choose a translation and check your answer.',words:'Tap the speaker to hear the word.',game:'Guess the flag. You need coins to play.',progress:'See your achievements and coins here.',profile:'Enter and save your name here.'}},
 ko:{welcome:'새로운 언어를 향한 첫걸음',desc:'짧은 수업과 새로운 단어, 재미있는 활동으로 나만의 속도로 공부하세요.',start:'시작하기',choose:'도우미를 선택하세요',pick:'토끼가 학습 과정을 안내해 드려요.',change:'도우미 변경',close:'닫기',show:'도움말 보기',tips:{home:'안녕하세요! 코스에서 배우고 싶은 언어를 선택하세요.',courses:'언어를 선택하고 첫 수업을 시작하세요.',lesson:'단어를 공부한 다음 퀴즈를 시작하세요.',quiz:'올바른 번역을 고르고 답을 확인하세요.',words:'스피커를 눌러 발음을 들어보세요.',game:'국기를 맞혀 보세요. 게임에는 코인이 필요해요.',progress:'여기서 학습 기록과 코인을 볼 수 있어요.',profile:'여기에 이름을 저장할 수 있어요.'}}
 };
 const getLanguage=()=>document.querySelector('#ui').value||'kk';
 const copy=()=>translations[getLanguage()]||translations.kk;
 const getRabbit=()=>{try{return localStorage.getItem('newstep-rabbit')}catch{return null}};
 const setRabbit=n=>{try{localStorage.setItem('newstep-rabbit',n)}catch{}};
 const advice={kk:['Күніне бірнеше сөзді қайталауға тырыс.','Сөздерді дауыстап айтып көр.','Қате жасау — үйренудің бір бөлігі!'],ru:['Повторяй несколько новых слов каждый день.','Попробуй произнести новые слова вслух.','Ошибки помогают учиться — попробуй ещё раз!'],en:['Review a few new words each day.','Try saying new words aloud.','Mistakes are part of learning!'],ko:['매일 새로운 단어를 복습해 보세요.','새 단어를 소리 내어 말해 보세요.','실수해도 괜찮아요!']};
 const moreLabels={kk:'Тағы кеңес',ru:'Ещё совет',en:'More advice',ko:'다른 조언'};
 let open=true, position=null, adviceIndex=0;

 const pets=[['snezhok','Снежок'],['persik','Персик'],['siren','Сирень']];
 const labels={
 kk:{pet:'Қоян көмекші',feed:'Сәбіз беру',tip:'Кеңес',hide:'Жасыру',names:['Снежок','Персик','Сирень']},
 ru:{pet:'Заяц-помощник',feed:'Угостить',tip:'Подсказка',hide:'Скрыть',names:['Снежок','Персик','Сирень']},
 en:{pet:'Rabbit helper',feed:'Feed',tip:'Help',hide:'Hide',names:['Snowball','Peach','Lilac']},
 ko:{pet:'토끼 도우미',feed:'당근 주기',tip:'도움말',hide:'숨기기',names:['스네жок','페르식','시렌']}
 };
 let entered=false,active=null,loader=null,fallback=null,version=0,tipOpen=false,controls=null,dialog=null,activityTimer=null,paused=false;
 const lang=()=>labels[getLanguage()]||labels.kk;
 function selected(){try{const v=localStorage.getItem('newstep-pet-v2');if(pets.some(p=>p[0]===v))return v;const old=getRabbit();return pets[Number(old)-1]?.[0]||'snezhok'}catch{return 'snezhok'}}
 function select(id){try{localStorage.setItem('newstep-pet-v2',id)}catch{}}
 function stop(){version++;clearInterval(activityTimer);activityTimer=null;window.Krolik?.destroy?.();window.Krolik=null;loader?.remove();loader=null;if(fallback){fallback._destroy?.();fallback.remove()}fallback=null;document.querySelectorAll('.newstep-pet-render').forEach(e=>e.remove());active=null;controls?.remove();controls=null;dialog?.remove();dialog=null}

 function staticPet(id){
  const el=document.createElement('button');fallback=el;el.type='button';el.className='living-pet';
  el.innerHTML='<span class="living-sprite"><img draggable="false" alt="" src="pet-'+id+'.webp"></span><span class="living-emotion" aria-hidden="true"></span>';
  el.setAttribute('aria-label',lang().feed);document.body.appendChild(el);
  const sprite=el.querySelector('.living-sprite'),emotion=el.querySelector('.living-emotion');
  const media=matchMedia('(prefers-reduced-motion: reduce)'),life=new AbortController(),opts={signal:life.signal};
  const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  let size=innerWidth<600?76:110,x=innerWidth-size-22,y=0,goal=x,dir=-1,mode='look',until=0,clock=0,last=0,frame=0;
  let drag=null,moved=false,ptr=null,near=0,heart=0,feed=0,vy=0,petDistance=0;
  const ground=()=>document.body.classList.contains('auth-landing')?12:72;
  const floor=()=>Math.max(0,innerHeight-ground()-size);
  const choose=()=>{
   const r=Math.random();
   if(r<.48){mode='walk';goal=clamp(x+dir*rand(70,250),0,innerWidth-size);if(Math.abs(goal-x)<35)goal=clamp(x-dir*rand(70,220),0,innerWidth-size);dir=Math.sign(goal-x)||dir;until=clock+Math.abs(goal-x)/rand(45,75)+1}
   else if(r<.72){mode='groom';until=clock+rand(2,4)}
   else if(r<.86){mode='sleep';until=clock+rand(6,12)}
   else{mode='look';until=clock+rand(2,5)}
  };
  function showFeed(){feed=3;heart=1.5;mode='look';until=clock+3}
  el._feed=showFeed;
  window.addEventListener('pointermove',e=>{
   ptr={x:e.clientX,y:e.clientY};if(drag){
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)>5)moved=true;
    if(moved){x=clamp(drag.left+dx,0,innerWidth-size);y=clamp(drag.top+dy,0,floor());mode='held';dir=dx<0?-1:1}
   }
  },opts);
  el.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,left:x,top:y};moved=false;el.setPointerCapture(e.pointerId)},opts);
  const release=()=>{if(!drag)return;drag=null;if(moved){mode='fall';vy=0}else showFeed()};
  el.addEventListener('pointerup',release,opts);el.addEventListener('pointercancel',release,opts);
  el.addEventListener('click',e=>{if(e.detail===0)showFeed()},opts);
  el.addEventListener('pointermove',e=>{
   if(!drag){petDistance+=Math.abs(e.movementX)+Math.abs(e.movementY);if(petDistance>75){heart=2;mode='look';until=clock+3;petDistance=0}}
  },opts);
  window.addEventListener('resize',()=>{size=innerWidth<600?76:110;x=clamp(x,0,innerWidth-size);y=clamp(y,0,floor())},opts);
  until=2;
  function tick(now){
   frame=requestAnimationFrame(tick);
   if(!last)last=now;
   const dt=Math.min(.05,(now-last)/1000);last=now;
   if(document.hidden)return;
   const still=media.matches||paused;
   if(!still){
    clock+=dt;heart=Math.max(0,heart-dt);feed=Math.max(0,feed-dt);near=Math.max(0,near-dt);
    if(mode==='fall'&&!drag){vy+=850*dt;y+=vy*dt;if(y>=floor()){y=floor();mode='look';until=clock+1;vy=0}}
    else if(!drag&&mode!=='fall'){
     y=floor();
     if(ptr&&Math.abs(ptr.x-(x+size/2))<size*1.7&&Math.abs(ptr.y-(y+size/2))<size*1.3&&near===0){
      dir=Math.sign(ptr.x-x-size/2)||dir;mode='look';until=clock+1.6;near=3;
     }
     if(clock>=until)choose();
     if(mode==='walk'){
      const dist=goal-x,step=Math.min(Math.abs(dist),58*dt);x+=Math.sign(dist)*step;
      if(Math.abs(dist)<2){mode='look';until=clock+rand(1,3)}
     }
    }
   }else if(!drag){y=floor()}
   const hop=!still&&mode==='walk'?Math.abs(Math.sin(clock*8))*9:0;
   const breath=!still?Math.sin(clock*3)*.012:0;
   let tilt=0,sx=1,sy=1+breath;
   if(!still&&mode==='walk'){tilt=Math.sin(clock*8)*4;sy-=Math.max(0,Math.cos(clock*16))*.035}
   if(!still&&mode==='groom'){tilt=Math.sin(clock*12)*5;sy-=.07}
   if(mode==='sleep'){sy=.76+breath;sx=1.07}
   if(mode==='held'){tilt=-8;sy=.94}
   if(feed>0&&!still){tilt=Math.sin(clock*15)*4}
   el.style.setProperty('--pet-size',size+'px');
   el.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y-hop)+'px,0)';
   sprite.style.transform='rotate('+tilt+'deg) scale('+sx+','+sy+')';
   sprite.querySelector('img').style.transform=dir<0?'scaleX(-1)':'none';
   const symbol=feed>0?'🥕':heart>0?'♥':mode==='sleep'?'z':'';
   if(emotion.textContent!==symbol)emotion.textContent=symbol;
  }
  frame=requestAnimationFrame(tick);
  el._destroy=()=>{life.abort();cancelAnimationFrame(frame)};
 }

 function startPet(id){
  stop();active=id;const current=version;
  if(!document.body.classList.contains('auth-landing'))makeControls();
  let gl=null;try{gl=document.createElement('canvas').getContext('webgl')}catch{}
  if(!gl||matchMedia('(prefers-reduced-motion: reduce)').matches){staticPet(id);return}
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  loader=document.createElement('script');loader.src='krolik-'+id+'.js?v=interactive-pets';loader.dataset.size=String(innerWidth<600?105:135);
  loader.onload=()=>{if(current!==version)return;if(!window.Krolik){document.querySelectorAll('.newstep-pet-render').forEach(e=>e.remove());staticPet(id);return}
   activityTimer=setInterval(()=>{const k=window.Krolik,b=k?.state();if(!b||document.hidden||paused||b.held||b.a!=null||b.alt>0)return;
    const moves=['wash','loaf','stand','binky','hop','flop'];k.do(moves[Math.floor(Math.random()*moves.length)]);
   },6500);
  };
  loader.onerror=()=>{if(current===version)staticPet(id)};document.body.appendChild(loader);
 }
 function feedPet(){if(window.Krolik)window.Krolik.feed();else fallback?._feed?.()}
 function makeControls(){
  controls?.remove();const c=copy(),l=lang(),page=location.hash.slice(1)||'home';
  controls=document.createElement('div');controls.className='pet-control';
  controls.innerHTML=(tipOpen?'<div class="pet-tip"><button class="pet-tip-close" aria-label="'+l.hide+'">×</button><p>'+(c.tips[page]||c.tips.home)+'</p><button class="pet-more">'+(moreLabels[getLanguage()]||moreLabels.kk)+'</button></div>':'')+
  '<div class="pet-actions"><button class="pet-feed" title="'+l.feed+'" aria-label="'+l.feed+'">🥕</button><button class="pet-tip-toggle" title="'+l.tip+'" aria-label="'+l.tip+'">?</button><button class="pet-select">'+c.change+'</button></div>';
  document.body.appendChild(controls);
  controls.querySelector('.pet-feed').onclick=feedPet;
  controls.querySelector('.pet-tip-toggle').onclick=()=>{tipOpen=!tipOpen;makeControls()};
  controls.querySelector('.pet-tip-close')?.addEventListener('click',()=>{tipOpen=false;makeControls()});
  controls.querySelector('.pet-select').onclick=choose;
  controls.querySelector('.pet-more')?.addEventListener('click',()=>{const list=advice[getLanguage()]||advice.kk;controls.querySelector('p').textContent=list[adviceIndex++%list.length]});
 }
 function choose(){
  dialog?.remove();const c=copy(),l=lang();dialog=document.createElement('dialog');dialog.className='pet-dialog';
  dialog.innerHTML='<button class="pet-dialog-close" aria-label="'+c.close+'">×</button><h2>'+c.choose+'</h2><p>'+c.pick+'</p><div class="pet-choices">'+pets.map(([id],i)=>'<button data-pet="'+id+'" aria-pressed="'+(id===active)+'"><img src="pet-'+id+'.webp" alt=""><span>'+l.names[i]+'</span></button>').join('')+'</div>';
  document.body.appendChild(dialog);const d=dialog;
  d.querySelector('.pet-dialog-close').onclick=()=>d.close();
  d.addEventListener('click',e=>{const b=e.target.closest('[data-pet]');if(b){const id=b.dataset.pet;select(id);d.close();tipOpen=true;startPet(id)}});
  d.addEventListener('close',()=>{d.remove();if(dialog===d)dialog=null});d.showModal();
 }
 function sync(){
  if(!entered)return;
  const auth=document.body.classList.contains('auth-landing');
  if(!active)startPet(selected());
  else if(auth){controls?.remove();controls=null;dialog?.remove();dialog=null}
  else makeControls();
 }
 window.addEventListener('hashchange',()=>{tipOpen=true;sync()});
 document.querySelector('#ui').addEventListener('change',sync);
 function splash(){const el=document.createElement('section');el.className='splash-screen';el.innerHTML='<button class="splash-button" aria-label="NEW STEP — бастау"><img src="newstep-logo-v2.webp" alt="NEW STEP"><span>Бастау · Начать</span></button>';document.body.appendChild(el);const b=el.querySelector('button');b.addEventListener('click',()=>{b.disabled=true;el.classList.add('splash-exit');entered=true;const requested=location.hash.slice(1);const publicPages=['courses','words','game','progress','profile','register','trial'];const allowed=/^grammar-(?:[1-9]|1[0-4])$/.test(requested)||publicPages.includes(requested)||(state.registered&&(['home','lesson','quiz'].includes(requested)||/^(lesson|quiz)\/(en|ko|ru)\/\d+$/.test(requested)));go(allowed?requested:(state.registered?'home':'register'));sync();const finish=()=>el.remove();el.addEventListener('transitionend',finish,{once:true});setTimeout(finish,800)});b.focus()}
 splash();
})();



