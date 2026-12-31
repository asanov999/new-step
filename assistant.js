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
 let entered=false,active=null,loader=null,fallback=null,version=0,tipOpen=false,controls=null,dialog=null;
 const lang=()=>labels[getLanguage()]||labels.kk;
 function selected(){try{const v=localStorage.getItem('newstep-pet-v2');if(pets.some(p=>p[0]===v))return v;const old=getRabbit();return pets[Number(old)-1]?.[0]||'snezhok'}catch{return 'snezhok'}}
 function select(id){try{localStorage.setItem('newstep-pet-v2',id)}catch{}}
 function stop(){version++;window.Krolik?.destroy?.();window.Krolik=null;loader?.remove();loader=null;if(fallback){clearTimeout(fallback._timer);clearTimeout(fallback._effect);fallback.remove()}fallback=null;document.querySelectorAll('.newstep-pet-render').forEach(e=>e.remove());active=null;controls?.remove();controls=null;dialog?.remove();dialog=null}
 function staticPet(id){
  const el=document.createElement('button');fallback=el;el.className='pet-fallback';el.type='button';
  el.innerHTML='<img draggable="false" alt="" src="pet-'+id+'.webp">';
  el.setAttribute('aria-label',lang().feed);document.body.appendChild(el);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const limit=x=>Math.max(0,Math.min(innerWidth-el.offsetWidth,x));
  let x=limit(innerWidth*.7),drag=null,moved=false;
  el.style.left=x+'px';
  function walk(){
   if(!el.isConnected)return;
   if(!drag&&!document.hidden&&!reduced){
    const next=limit(x+(Math.random()>.5?1:-1)*(70+Math.random()*170));
    el.classList.toggle('pet-face-left',next<x);x=next;el.style.left=x+'px';
    el.classList.add('pet-walking');
   }
   el._timer=setTimeout(walk,3500+Math.random()*3500);
  }
  function feed(){
   el.classList.remove('pet-fed');void el.offsetWidth;el.classList.add('pet-fed');
   clearTimeout(el._effect);el._effect=setTimeout(()=>el.classList.remove('pet-fed'),1100);
  }
  el.addEventListener('transitionend',()=>el.classList.remove('pet-walking'));
  el.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;drag={x:e.clientX,left:el.getBoundingClientRect().left};moved=false;
   el.classList.add('pet-dragging');el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove',e=>{
   if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>5)moved=true;
   if(moved){x=limit(drag.left+dx);el.style.left=x+'px'}
  });
  const release=()=>{drag=null;el.classList.remove('pet-dragging','pet-walking')};
  el.addEventListener('pointerup',release);el.addEventListener('pointercancel',release);
  el.addEventListener('click',()=>{if(!moved)feed();moved=false});
  if(!reduced)el._timer=setTimeout(walk,3500);
 }

 function startPet(id){
  stop();active=id;const current=version;
  makeControls();
  let gl=null;try{gl=document.createElement('canvas').getContext('webgl')}catch{}
  if(!gl||matchMedia('(prefers-reduced-motion: reduce)').matches){staticPet(id);return}
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  loader=document.createElement('script');loader.src='krolik-'+id+'.js?v=interactive-pets';loader.dataset.size=String(innerWidth<600?105:135);
  loader.onload=()=>{if(current!==version)return;if(!window.Krolik){document.querySelectorAll('.newstep-pet-render').forEach(e=>e.remove());staticPet(id)}};
  loader.onerror=()=>{if(current===version)staticPet(id)};document.body.appendChild(loader);
 }
 function feedPet(){if(window.Krolik)window.Krolik.feed();else fallback?.click()}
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
 function sync(){if(!entered||document.body.classList.contains('auth-landing')){if(active)stop();return}if(!active)startPet(selected());else makeControls()}
 window.addEventListener('hashchange',()=>{tipOpen=true;sync()});
 document.querySelector('#ui').addEventListener('change',sync);
 function splash(){const el=document.createElement('section');el.className='splash-screen';el.innerHTML='<button class="splash-button" aria-label="NEW STEP — бастау"><img src="newstep-logo-v2.webp" alt="NEW STEP"><span>Бастау · Начать</span></button>';document.body.appendChild(el);const b=el.querySelector('button');b.addEventListener('click',()=>{b.disabled=true;el.classList.add('splash-exit');entered=true;go(state.registered?'home':'register');sync();const finish=()=>el.remove();el.addEventListener('transitionend',finish,{once:true});setTimeout(finish,800)});b.focus()}
 splash();
})();
