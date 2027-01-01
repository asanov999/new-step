'use strict';
(() => {
  const copy = {
    kk: {
      pet:'NEXO көмекші', intro:'Сәлем! Мен NEXO, NEW STEP көмекшісімін. Бүгін қандай тіл үйренеміз?', tip:'Кеңес', hide:'NEXO-ны жасыру', show:'NEXO-ны көрсету', courses:'Сабаққа өту', words:'Сөздікке өту', game:'Ойынға өту',
      tips:{home:'Курсты ашып, қысқа сабақты таңда.',courses:'Корей тілін таңдасаң, грамматика ережесі мен жаттығуын да қара.',lesson:'Алдымен сөздерді тыңда. Содан кейін жауап бер.',quiz:'Асықпай жауап беріп, сөздің мағынасын тексер.',words:'Корей, ағылшын, орыс немесе қазақ тілінде іздеуге болады.',game:'Алты деңгейдің бірін таңда да, тудың қай елге тиесілі екенін тап.',profile:'Профильде атыңды өзгерте аласың.'},
      say:'Сәлем! Мен NEXO. Қай тілден бастаймыз?', close:'Жабу'
    },
    ru: {
      pet:'Помощник NEXO', intro:'Привет! Я NEXO, помощник NEW STEP. Какой язык будем изучать сегодня?', tip:'Подсказка', hide:'Скрыть NEXO', show:'Показать NEXO', courses:'Открыть уроки', words:'Открыть словарь', game:'Открыть игру',
      tips:{home:'Открой курсы и выбери короткий урок.',courses:'В корейском курсе есть отдельные правила грамматики и упражнения.',lesson:'Сначала прослушай слова, потом переходи к заданию.',quiz:'Не спеши и проверь значение каждого слова.',words:'Ищи по-казахски, по-русски, по-английски или по-корейски.',game:'Выбери один из шести уровней и угадай страну.',profile:'В профиле можно изменить имя.'},
      say:'Привет! Я NEXO. С какого языка начнём?', close:'Закрыть'
    },
    en: {
      pet:'NEXO helper', intro:'Hi! I’m NEXO, the NEW STEP helper. Which language shall we learn today?', tip:'Tip', hide:'Hide NEXO', show:'Show NEXO', courses:'Open lessons', words:'Open dictionary', game:'Open game',
      tips:{home:'Open courses and choose a short lesson.',courses:'Korean lessons include separate grammar rules and practice.',lesson:'Listen to the words before starting the exercise.',quiz:'Take your time and check each word’s meaning.',words:'Search in Kazakh, Russian, English, or Korean.',game:'Choose one of six levels and guess the country.',profile:'You can change your name in your profile.'},
      say:'Hi! I’m NEXO. Which language shall we start with?', close:'Close'
    },
    ko: {
      pet:'NEXO 도우미', intro:'안녕하세요! NEW STEP 도우미 NEXO예요. 오늘 어떤 언어를 배울까요?', tip:'도움말', hide:'NEXO 숨기기', show:'NEXO 표시', courses:'수업 열기', words:'단어장 열기', game:'게임 열기',
      tips:{home:'코스를 열고 짧은 수업을 선택하세요.',courses:'한국어 과정에서 문법 규칙과 연습도 확인하세요.',lesson:'단어를 먼저 듣고 문제를 풀어 보세요.',quiz:'서두르지 말고 단어의 뜻을 확인하세요.',words:'카자흐어, 러시아어, 영어, 한국어로 검색할 수 있어요.',game:'여섯 단계 중 하나를 선택하고 나라를 맞혀 보세요.',profile:'프로필에서 이름을 바꿀 수 있어요.'},
      say:'안녕하세요! 저는 NEXO예요. 어떤 언어부터 시작할까요?', close:'닫기'
    }
  };
  const root = document.createElement('aside');
  root.className='nexo-dock'; root.setAttribute('aria-label','NEXO');
  root.innerHTML='<div class="nexo-card" hidden><div class="nexo-card-head"><span class="nexo-live-dot"></span><strong>NEXO · NEW STEP</strong><button type="button" class="nexo-close" aria-label="Close">×</button></div><div class="nexo-message" role="status" aria-live="polite"></div><div class="nexo-actions"><a href="#courses">Lessons</a><a href="#words">Dictionary</a><a href="#game">Flags</a></div></div><button type="button" class="nexo-character" aria-label="NEXO helper"><span class="nexo-aura"></span><img src="nexo-companion.svg?v=3" alt=""><span class="nexo-heart" aria-hidden="true">✦</span></button><button class="nexo-toggle" type="button">NEXO · Tip</button>';
  document.body.appendChild(root);
  const card=root.querySelector('.nexo-card'), character=root.querySelector('.nexo-character'), toggle=root.querySelector('.nexo-toggle');
  let opened=false, timer=0, visits=0;
  function ui(){return document.querySelector('#ui')?.value||'kk'}
  function tr(){return copy[ui()]||copy.kk}
  function page(){return (location.hash.slice(1)||'home').split('/')[0].replace(/^grammar-\d+$/,'courses')}
  function translateButtons(){const t=tr();root.querySelector('.nexo-close').setAttribute('aria-label',t.close);root.querySelector('.nexo-actions a[href="#courses"]').textContent=t.courses;root.querySelector('.nexo-actions a[href="#words"]').textContent=t.words;root.querySelector('.nexo-actions a[href="#game"]').textContent=t.game;character.setAttribute("aria-label",t.pet);toggle.textContent="NEXO"}
  function show(message){
    opened=true;card.hidden=false;card.querySelector('.nexo-message').textContent=message||tr().tips[page()]||tr().tips.home;
    toggle.setAttribute('aria-expanded','true');translateButtons();
  }
  function hide(){opened=false;card.hidden=true;toggle.setAttribute('aria-expanded','false')}
  character.addEventListener('click',()=>{
    visits++;
    const t=tr();
    show(visits===1?t.say:(t.tips[page()]||t.intro));
    character.classList.remove('nexo-pop');void character.offsetWidth;character.classList.add('nexo-pop');
  });
  toggle.addEventListener('click',()=>opened?hide():show(tr().tips[page()]||tr().intro));
  root.querySelector('.nexo-close').addEventListener('click',hide);
  document.querySelector('#ui')?.addEventListener('change',()=>{translateButtons();if(opened)show(tr().tips[page()]||tr().intro)});
  window.addEventListener('hashchange',()=>{if(opened)show(tr().tips[page()]||tr().intro)});
  document.addEventListener('click',e=>{if(e.target.closest('.nexo-actions a'))hide()});
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=window.setTimeout(()=>{if(!opened&&!document.hidden)show(tr().intro)},1400);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer)});
  translateButtons();
})();
