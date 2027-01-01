'use strict';
const dict={
kk:{home:'Басты бет',courses:'Курстар',words:'Сөздік',game:'Ойындар',progress:'Жетістіктер',profile:'Профиль',greeting:'Сәлем',hero:'Жаңа тіл.\nЖаңа қадам.',sub:'Өз тіліңде үйрен, әлеммен еркін сөйлес. Күн сайын жаңа сөздер мен шағын сабақтар.',begin:'Оқуды бастау',choose:'Өзіңе тіл таңда',all:'Барлық курстар',start:'Сабақты бастау',continue:'Жалғастыру',lesson:'Сабақ',lessons:'сабақ',complete:'Аяқталды',study:'Оқу барысы',daily:'Менің нәтижелерім',coins:'Монета',done:'Сабақтар',accuracy:'Дұрыс жауаптар',flag:'Туды тап',flagdesc:'Елдердің туларын танып, 5 монета ұтып ал!',play:'Ойнау',note:'Күн сайын бір қадам — үлкен нәтижеге бастар жол.',footer:'Тіл үйрену платформасы',english:'Ағылшын тілі',korean:'Корей тілі',russian:'Орыс тілі',a1:'Бастапқы деңгей',chooseLesson:'Өзіңе ыңғайлы сабақтан баста.',meaning:'Дұрыс аударманы таңда',check:'Тексеру',next:'Келесі',finish:'Аяқтау',correct:'Дұрыс!',incorrect:'Дұрыс жауап:',result:'Сабақ аяқталды!',back:'Артқа',again:'Қайталау',name:'Атың',save:'Сақтау',local:'Бұл демо-профиль. Нәтижелер осы браузерде сақталады.',listen:'Тыңдау',flagq:'Бұл қай елдің туы?',reward:'Монета алдыңыз',noReward:'Монета бұрын берілген немесе нәтиже жеткіліксіз.',gameIntro:'Қатысу: 5 монета. Дұрыс жауап берсең, 10 монета қайтады.',notEnough:'Монета жеткіліксіз. Алдымен сабақ өтіп көр.',lessonIntro:'Жаңа сөздерді үйреніп, өзіңді тексер.',noSpeech:'Бұл браузерде дыбыстау қолжетімсіз.',learn:'Үйрену',quiz:'Тестті бастау',wordIntro:'Қазақша-ағылшынша сөздік негізіндегі жаңа сөздер.',dictionarySource:'Сабақтар берілген қазақша-ағылшынша сөздік негізінде жасалды.',search:'Сөздіктен іздеу',dictionaryEmpty:'Сөз табылмады.',dictionaryLabel:'Сөздік',learnPath:'Оқу жолы',topics:['Сәлемдесу','Сандар','Отбасы','Күнделікті өмір','Тағам','Мектеп','Негізгі сөздер','Жаңа қадам','Сын есімдер','Тіл және оқу','Күнделікті әрекет','Уақыт пен бағыт']},
ru:{home:'Главная',courses:'Курсы',words:'Словарь',game:'Игры',progress:'Достижения',profile:'Профиль',greeting:'Привет',hero:'Новый язык.\nНовый шаг.',sub:'Учись на родном языке, общайся с миром. Новые слова и короткие уроки каждый день.',begin:'Начать обучение',choose:'Выбери свой язык',all:'Все курсы',start:'Начать урок',continue:'Продолжить',lesson:'Урок',lessons:'уроков',complete:'Завершено',study:'Мой прогресс',daily:'Мои результаты',coins:'Монеты',done:'Уроки',accuracy:'Правильные ответы',flag:'Угадай флаг',flagdesc:'Узнавай флаги стран и зарабатывай 5 монет!',play:'Играть',note:'Один шаг каждый день — путь к большим результатам.',footer:'Платформа изучения языков',english:'Английский',korean:'Корейский',russian:'Русский',a1:'Начальный уровень',chooseLesson:'Выбери удобный урок и начни обучение.',meaning:'Выбери правильный перевод',check:'Проверить',next:'Далее',finish:'Завершить',correct:'Правильно!',incorrect:'Правильный ответ:',result:'Урок завершён!',back:'Назад',again:'Повторить',name:'Твоё имя',save:'Сохранить',local:'Это демо-профиль. Результаты сохраняются в этом браузере.',listen:'Прослушать',flagq:'Флаг какой это страны?',reward:'Получено монет',noReward:'Награда уже получена или результат недостаточен.',gameIntro:'Участие: 5 монет. За правильный ответ ты получишь 10 монет.',notEnough:'Недостаточно монет. Сначала пройди урок.',lessonIntro:'Выучи новые слова и проверь себя.',noSpeech:'Озвучка недоступна в этом браузере.',learn:'Изучение',quiz:'Начать тест',wordIntro:'Новые слова из казахско-английского словаря.',dictionarySource:'Уроки построены на предоставленном казахско-английском словаре.',search:'Поиск по словарю',dictionaryEmpty:'Слово не найдено.',dictionaryLabel:'Словарь',learnPath:'Путь обучения',topics:['Приветствия','Числа','Семья','Повседневная жизнь','Еда','Школа','Базовые слова','Новый шаг','Прилагательные','Язык и учёба','Ежедневные действия','Время и направление']},
en:{home:'Home',courses:'Courses',words:'Vocabulary',game:'Games',progress:'Achievements',profile:'Profile',greeting:'Hello',hero:'New language.\nNew step.',sub:'Learn in your own language and connect with the world. New words and short lessons every day.',begin:'Start learning',choose:'Choose your language',all:'All courses',start:'Start lesson',continue:'Continue',lesson:'Lesson',lessons:'lessons',complete:'Completed',study:'Your progress',daily:'My results',coins:'Coins',done:'Lessons',accuracy:'Correct answers',flag:'Guess the flag',flagdesc:'Discover country flags and earn 5 coins!',play:'Play',note:'One small step every day leads to big results.',footer:'Language learning platform',english:'English',korean:'Korean',russian:'Russian',a1:'Beginner',chooseLesson:'Choose a lesson and start learning.',meaning:'Choose the correct translation',check:'Check',next:'Next',finish:'Finish',correct:'Correct!',incorrect:'Correct answer:',result:'Lesson complete!',back:'Back',again:'Try again',name:'Your name',save:'Save',local:'This is a demo profile. Results are saved in this browser.',listen:'Listen',flagq:'Which country does this flag belong to?',reward:'Coins earned',noReward:'Already rewarded or insufficient score.',gameIntro:'Entry: 5 coins. A correct answer returns 10 coins.',notEnough:'Not enough coins. Complete a lesson first.',lessonIntro:'Learn new words and test yourself.',noSpeech:'Speech is not available in this browser.',learn:'Learn',quiz:'Start quiz',wordIntro:'New words from the supplied Kazakh-English dictionary.',dictionarySource:'Lessons are built from the supplied Kazakh-English dictionary.',search:'Search the dictionary',dictionaryEmpty:'No word found.',dictionaryLabel:'Dictionary',learnPath:'Learning path',topics:['Greetings','Numbers','Family','Daily life','Food','School','Core words','New step','Adjectives','Language and study','Daily actions','Time and direction']},
ko:{home:'홈',courses:'코스',words:'단어장',game:'게임',progress:'학습 기록',profile:'프로필',greeting:'안녕하세요',hero:'새로운 언어.\n새로운 시작.',sub:'모국어로 배우고 세계와 소통하세요. 매일 새로운 단어와 짧은 수업을 만나 보세요.',begin:'학습 시작',choose:'언어 선택',all:'모든 코스',start:'수업 시작',continue:'계속하기',lesson:'수업',lessons:'수업',complete:'완료',study:'학습 진행률',daily:'나의 결과',coins:'코인',done:'수업',accuracy:'정답률',flag:'국기 맞히기',flagdesc:'국기를 맞히고 코인 5개를 획득하세요!',play:'게임 시작',note:'매일 한 걸음씩, 더 큰 목표를 향해.',footer:'언어 학습 플랫폼',english:'영어',korean:'한국어',russian:'러시아어',a1:'초급',chooseLesson:'수업을 선택하세요.',meaning:'올바른 번역을 고르세요',check:'확인',next:'다음',finish:'완료',correct:'정답입니다!',incorrect:'정답:',result:'수업 완료!',back:'뒤로',again:'다시 하기',name:'이름',save:'저장',local:'데모 프로필입니다. 결과는 이 브라우저에 저장됩니다.',listen:'듣기',flagq:'어느 나라의 국기인가요?',reward:'획득 코인',noReward:'이미 보상을 받았거나 점수가 부족합니다.',gameIntro:'참가비: 5코인. 정답이면 10코인을 받습니다.',notEnough:'코인이 부족합니다. 먼저 수업을 완료하세요.',lessonIntro:'새 단어를 배우고 실력을 확인하세요.',noSpeech:'브라우저에서 음성을 지원하지 않습니다.',learn:'학습',quiz:'퀴즈 시작',wordIntro:'제공된 카자흐어-영어 사전의 새 단어입니다.',dictionarySource:'수업은 제공된 카자흐어-영어 사전을 바탕으로 합니다.',search:'사전 검색',dictionaryEmpty:'단어를 찾지 못했습니다.',dictionaryLabel:'단어장',learnPath:'학습 경로',topics:['인사','숫자','가족','일상','음식','학교','기본 단어','새로운 시작','형용사','언어와 공부','일상 행동','시간과 방향']}
};
const languages={en:{key:'english',flag:'🇬🇧',native:'English',tts:'en-GB'},ko:{key:'korean',flag:'🇰🇷',native:'한국어',tts:'ko-KR'},ru:{key:'russian',flag:'🇷🇺',native:'Русский',tts:'ru-RU'}};
const landingCopy={kk:{why:'Тіл үйрену енді оңай',whyText:'Қысқа сабақтар мен түсінікті түсіндірмелер арқылы күн сайын алға жылжы.',stepsTitle:'NEW STEP қалай жұмыс істейді?',step1:'Тілді таңда',step1Text:'Ағылшын, корей немесе орыс тілін таңда.',step2:'Сабақтан өт',step2Text:'Жаңа сөздерді үйреніп, қысқа тапсырмаларды орында.',step3:'Нәтижеңді көр',step3Text:'Прогресті бақылап, келесі қадамды аш.',reviewsTitle:'Оқушылар не дейді?',review1:'Сабақтар қысқа әрі түсінікті. Қазақша түсіндірме маған қатты көмектесті.',review2:'Күн сайын 10 минут оқысам да, жаңа сөздерді ұмытпаймын.',priceTitle:'Бастау тегін',priceText:'A1 деңгейіндегі негізгі сабақтар мен сөздікке ақысыз қолжетімділік.',priceButton:'Тегін бастау'},ru:{why:'Учиться языкам проще',whyText:'Короткие уроки и понятные объяснения помогают двигаться вперёд каждый день.',stepsTitle:'Как работает NEW STEP?',step1:'Выбери язык',step1Text:'Английский, корейский или русский.',step2:'Пройди урок',step2Text:'Изучи слова и выполни короткие задания.',step3:'Следи за прогрессом',step3Text:'Смотри результат и открывай следующий шаг.',reviewsTitle:'Отзывы учеников',review1:'Казахские объяснения сделали уроки намного понятнее.',review2:'Мне нравится заниматься по десять минут каждый день.',priceTitle:'Начать можно бесплатно',priceText:'Базовые уроки A1 и словарь доступны бесплатно.',priceButton:'Начать бесплатно'},en:{why:'Language learning made simple',whyText:'Short lessons and clear explanations help you move forward every day.',stepsTitle:'How NEW STEP works',step1:'Choose a language',step1Text:'English, Korean or Russian.',step2:'Complete a lesson',step2Text:'Learn words and practise with short tasks.',step3:'Track your progress',step3Text:'See your results and unlock the next step.',reviewsTitle:'What learners say',review1:'The Kazakh explanations make every lesson easier to follow.',review2:'Ten minutes a day helps me remember new words.',priceTitle:'Start for free',priceText:'Core A1 lessons and the vocabulary section are free.',priceButton:'Start for free'},ko:{why:'쉽게 시작하는 언어 학습',whyText:'짧은 수업과 명확한 설명으로 매일 한 걸음씩 공부하세요.',stepsTitle:'NEW STEP 사용 방법',step1:'언어 선택',step1Text:'영어, 한국어 또는 러시아어를 선택하세요.',step2:'수업 학습',step2Text:'단어를 배우고 짧은 문제를 풀어 보세요.',step3:'진행률 확인',step3Text:'결과를 보고 다음 단계를 열어 보세요.',reviewsTitle:'학습자 후기',review1:'카자흐어 설명 덕분에 수업이 훨씬 쉬워졌어요.',review2:'매일 10분씩 공부하며 새 단어를 기억해요.',priceTitle:'무료로 시작',priceText:'기본 A1 수업과 단어장은 무료로 이용할 수 있어요.',priceButton:'무료로 시작'}};
const lc=k=>(landingCopy[state.ui]||landingCopy.kk)[k];
const authCopy={kk:{title:'NEW STEP-ке тіркелу',lead:'Жеке оқу жолыңды баста. 7 күндік сынақ мерзімі тегін.',login:'Логин',email:'Email',emailNote:'Email растауы қажет емес.',password:'Құпиясөз',confirm:'Құпиясөзді қайтала',promo:'Промокод',submit:'Тіркелу',back:'Профильге оралу',hint:'Промокод болса, оны осы жерге енгіз.',success:'Тіркелу сәтті аяқталды. 7 күндік сынақ мерзімі басталды.',trialTitle:'Сынақ мерзімі',trialLead:'Сенің тегін сынақ мерзімің белсенді.',trialDays:'күн қалды',trialExpired:'Сынақ мерзімі аяқталды.',trialButton:'Курстарға өту'},ru:{title:'Регистрация в NEW STEP',lead:'Начни свой личный путь обучения. Пробный период — 7 дней бесплатно.',login:'Логин',email:'Email',emailNote:'Подтверждение email не требуется.',password:'Пароль',confirm:'Повторите пароль',promo:'Промокод',submit:'Зарегистрироваться',back:'Вернуться в профиль',hint:'Если у тебя есть промокод, введи его здесь.',success:'Регистрация завершена. 7-дневный пробный период начался.',trialTitle:'Пробный период',trialLead:'Твой бесплатный пробный период активен.',trialDays:'дн. осталось',trialExpired:'Пробный период завершён.',trialButton:'Перейти к курсам'},en:{title:'Create your NEW STEP account',lead:'Start your personal learning path. Try 7 days for free.',login:'Username',email:'Email',emailNote:'Email confirmation is not required.',password:'Password',confirm:'Repeat password',promo:'Promo code',submit:'Create account',back:'Back to profile',hint:'Enter a promo code if you have one.',success:'Registration complete. Your 7-day trial has started.',trialTitle:'Trial period',trialLead:'Your free trial is active.',trialDays:'days left',trialExpired:'Your trial period has ended.',trialButton:'Open courses'},ko:{title:'NEW STEP 회원가입',lead:'나만의 학습을 시작하세요. 7일 무료 체험이 제공됩니다.',login:'아이디',email:'이메일',emailNote:'이메일 인증은 필요하지 않습니다.',password:'비밀번호',confirm:'비밀번호 확인',promo:'프로모션 코드',submit:'가입하기',back:'프로필로 돌아가기',hint:'프로모션 코드가 있으면 입력하세요.',success:'가입이 완료되었습니다. 7일 무료 체험이 시작되었습니다.',trialTitle:'체험 기간',trialLead:'무료 체험 기간이 활성화되어 있습니다.',trialDays:'일 남음',trialExpired:'체험 기간이 끝났습니다.',trialButton:'코스 열기'}};
const ac=k=>(authCopy[state.ui]||authCopy.kk)[k];
const sets=[
[['Сәлем','Hello','안녕하세요','Здравствуйте'],['Рақмет','Thank you','감사합니다','Спасибо'],['Сау бол','Goodbye','안녕히 가세요','До свидания'],['Иә','Yes','네','Да'],['Жоқ','No','아니요','Нет']],
[['Бір','One','하나','Один'],['Екі','Two','둘','Два'],['Үш','Three','셋','Три'],['Төрт','Four','넷','Четыре'],['Бес','Five','다섯','Пять']],
[['Ана','Mother','어머니','Мама'],['Әке','Father','아버지','Папа'],['Аға','Older brother','형','Старший брат'],['Әже','Grandmother','할머니','Бабушка'],['Ата','Grandfather','할아버지','Дедушка']],
[['Үй','Home','집','Дом'],['Су','Water','물','Вода'],['Кітап оқу','Read a book','책을 읽다','Читать книгу'],['Ұйықтау','Sleep','자다','Спать'],['Жүру','Walk','걷다','Ходить']],
[['Нан','Bread','빵','Хлеб'],['Сүт','Milk','우유','Молоко'],['Алма','Apple','사과','Яблоко'],['Күріш','Rice','쌀','Рис'],['Шай','Tea','차','Чай']],
[['Кітап','Book','책','Книга'],['Қалам','Pen','펜','Ручка'],['Мұғалім','Teacher','선생님','Учитель'],['Мектеп','School','학교','Школа'],['Дәптер','Notebook','공책','Тетрадь']]
];
/* Core A1 entries are taken from the supplied Kazakh-English dictionary and
   adapted into short, learner-friendly lessons. The full reference remains
   available to the learner through the searchable vocabulary view. */
const dictionaryIndex=[
 ['Адам','Human being','사람','Человек'],['Адым','Step','걸음','Шаг'],['Ағаш','Tree; wood','나무','Дерево'],['Ағайын','Relative','친척','Родственник'],['Ағылшын','English','영어','Английский'],
 ['Адал','Honest','정직한','Честный'],['Адрес','Address','주소','Адрес'],['Бала','Child','아이','Ребёнок'],['Бас','Head','머리','Голова'],['Білім','Education','교육','Образование'],
 ['Дос','Friend','친구','Друг'],['Жаңа','New','새로운','Новый'],['Жақсы','Good','좋은','Хороший'],['Күн','Day; sun','날; 태양','День; солнце'],['Тіл','Language; tongue','언어; 혀','Язык'],
 ['Сөз','Word','단어','Слово'],['Уақыт','Time','시간','Время'],['Жұмыс','Work','일','Работа'],['Оқу','Study; read','공부하다; 읽다','Учиться; читать'],['Жазу','Write','쓰다','Писать'],
 ['Сөйлеу','Speak','말하다','Говорить'],['Тыңдау','Listen','듣다','Слушать'],['Көру','See','보다','Видеть'],['Бару','Go','가다','Идти'],['Келу','Come','오다','Приходить'],
 ['Бүгін','Today','오늘','Сегодня'],['Ертең','Tomorrow','내일','Завтра'],['Бірге','Together','함께','Вместе'],['Үлкен','Big; large','큰','Большой'],['Кіші','Small','작은','Маленький']
];
for(let i=0;i<dictionaryIndex.length;i+=5)sets.push(dictionaryIndex.slice(i,i+5));
const lessonExamples=[
 ['Сәлем! Менің атым Асқар.','Hello! My name is Askar.'],['Бір, екі, үш.','One, two, three.'],['Бұл менің отбасым.','This is my family.'],['Мен үйге барамын.','I go home.'],['Мен шай ішемін.','I drink tea.'],['Мектепте кітап бар.','There is a book at school.'],
 ['Адам — human being.','Адам — human being.'],['Бұл жаңа қадам.','This is a new step.'],['Менің досым жақсы адам.','My friend is a good person.'],['Мен ағылшын тілін оқимын.','I study English.'],['Бүгін бірге жұмыс істейміз.','Today we work together.'],['Ертең жаңа сөздерді қайталаймын.','Tomorrow I will review new words.']
];
const koreanGuide=[
 ['이에요/예요','Зат есіммен «болу» мағынасындағы сыпайы форма.','학생이에요. — Мен оқушымын.'],['은/는','Сөйлемнің негізгі тақырыбын көрсетеді.','저는 학생이에요. — Мен оқушымын.'],['이/가','Бастауышты көрсететін жалғау.','사전이 있어요. — Сөздік бар.'],['에 있어요/없어요','Орынды және бар/жоқ мағынасын береді.','학교에 있어요. — Мектепте бармын.'],['이/가 아니에요','Терістеу: «емес».','학생이 아니에요. — Оқушы емеспін.'],['아/어요','Күнделікті сыпайы сөйлеу формасы.','가요. — Барамын.'],['을/를','Тура толықтауышты көрсетеді.','책을 읽어요. — Кітап оқимын.'],['에서','Әрекет жасалатын орынды көрсетеді.','학교에서 공부해요. — Мектепте оқимын.'],['안','Етістікті терістейді.','안 가요. — Бармаймын.'],['고 싶다','Қалау: «... жасағым келеді».','한국어를 배우고 싶어요. — Корей тілін үйренгім келеді.'],['(으)니까','Себепті білдіреді: «өйткені».','바쁘니까 내일 만나요. — Бос емес болғандықтан, ертең кездесеміз.'],['(으)ㅂ시다','Бірге істеуге шақыру: «...айық».','같이 공부합시다. — Бірге оқиық.']
];
const cols={kk:0,en:1,ko:2,ru:3};
const flagImg = lang => '<img class="flag-image" src="flags/'+({en:'gb',ko:'kr',ru:'ru'}[lang])+'.svg" alt="" aria-hidden="true">';
const flagData={"levels":[["kz","gb","us","fr","jp","de","it","ca","br","tr"],["kr","cn","in","au","es","pt","mx","eg","za","ar"],["nl","be","ch","at","se","no","dk","fi","pl","ua"],["ie","ci","ro","td","id","sg","ph","th","vn","pe"],["mn","kg","uz","tj","tm","az","ge","am","md","al"],["bt","la","kh","mm","np","lk","mv","tl","pw","fj"]],"names":{"kz":"Kazakhstan","gb":"United Kingdom","us":"United States","fr":"France","jp":"Japan","de":"Germany","it":"Italy","ca":"Canada","br":"Brazil","tr":"Türkiye","kr":"Korea, Republic of","cn":"China","in":"India","au":"Australia","es":"Spain","pt":"Portugal","mx":"Mexico","eg":"Egypt","za":"South Africa","ar":"Argentina","nl":"Netherlands","be":"Belgium","ch":"Switzerland","at":"Austria","se":"Sweden","no":"Norway","dk":"Denmark","fi":"Finland","pl":"Poland","ua":"Ukraine","ie":"Ireland","ci":"Côte d'Ivoire","ro":"Romania","td":"Chad","id":"Indonesia","sg":"Singapore","ph":"Philippines","th":"Thailand","vn":"Viet Nam","pe":"Peru","mn":"Mongolia","kg":"Kyrgyzstan","uz":"Uzbekistan","tj":"Tajikistan","tm":"Turkmenistan","az":"Azerbaijan","ge":"Georgia","am":"Armenia","md":"Moldova, Republic of","al":"Albania","bt":"Bhutan","la":"Lao People's Democratic Republic","kh":"Cambodia","mm":"Myanmar","np":"Nepal","lk":"Sri Lanka","mv":"Maldives","tl":"Timor-Leste","pw":"Palau","fj":"Fiji"}};
let storageKey='newstep-v1',cloudReady=false,authMode='signup';
let state={ui:'kk',name:'',coins:20,completed:{},attempted:0,correct:0,registered:false,trialStartedAt:null};try{state={...state,...JSON.parse(localStorage.getItem(storageKey)||'{}')}}catch{}
if(!Object.prototype.hasOwnProperty.call(dict,state.ui))state.ui='kk';
if(typeof state.name!=='string'||state.name==='undefined'||state.name==='null')state.name='';
if(!state.completed||typeof state.completed!=='object'||Array.isArray(state.completed))state.completed={};
for(const key of ['coins','attempted','correct'])if(!Number.isFinite(state[key])||state[key]<0)state[key]=key==='coins'?20:0;
const TRIAL_MS=7*24*60*60*1000;const trialDaysLeft=()=>state.trialStartedAt?Math.max(0,Math.ceil((Number(state.trialStartedAt)+TRIAL_MS-Date.now())/86400000)):0;const trialActive=()=>Boolean(state.registered);
let activeLang='en',activeTopic=0,session=null,game=restoreFlagGame(state.flagSession),wordQuery='',dictionaryFilter='all';const $=s=>document.querySelector(s);const t=k=>dict[state.ui][k];const esc=v=>String(v).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state));if(cloudReady)NewStepCloud.queue(cloudSnapshot(),()=>cloudNotice())}catch{}};

const walletLabels={
 kk:{title:'NS әмияны',balance:'Қазіргі баланс',earned:'Жиналған',spent:'Жұмсалған',history:'Монета тарихы',opening:'Бастапқы баланс',lesson:'Сабақ үшін',grammar:'Грамматика жаттығуы үшін',gameWin:'Ойын жеңісі',gameEntry:'Ойынға қатысу',empty:'Әзірге жаңа операциялар жоқ.',tip:'Сабақтар мен жаттығуларды орындап, NS монеталарын жина.'},
 ru:{title:'Кошелёк NS',balance:'Баланс',earned:'Заработано',spent:'Потрачено',history:'История монет',opening:'Начальный баланс',lesson:'За урок',grammar:'За грамматику',gameWin:'Выигрыш в игре',gameEntry:'Участие в игре',empty:'Новых операций пока нет.',tip:'Накапливай монеты NS за уроки и упражнения.'},
 en:{title:'NS wallet',balance:'Balance',earned:'Earned',spent:'Spent',history:'Coin history',opening:'Opening balance',lesson:'Lesson reward',grammar:'Grammar reward',gameWin:'Game reward',gameEntry:'Game entry',empty:'No new transactions yet.',tip:'Collect NS coins by completing lessons and exercises.'},
 ko:{title:'NS 지갑',balance:'잔액',earned:'획득',spent:'사용',history:'코인 기록',opening:'시작 잔액',lesson:'수업 보상',grammar:'문법 연습 보상',gameWin:'게임 보상',gameEntry:'게임 참가',empty:'아직 새 거래가 없습니다.',tip:'수업과 연습을 완료하고 NS 코인을 모으세요.'}
};
const wl=()=>walletLabels[state.ui]||walletLabels.kk;
const walletRules={
 kk:'Сабақта 4/5 дұрыс жауап үшін +10 NS. Грамматикада 2/3 дұрыс жауап үшін +5 NS. Әр сабақ пен ережеге сыйлық бір рет беріледі. Ойынға 5 NS жұмсалады, жеңіс үшін 10 NS беріледі.',
 ru:'За 4 из 5 ответов в уроке начисляется 10 NS. За 2 из 3 в грамматике начисляется 5 NS. Награда за каждый урок и правило выдаётся один раз. Игра стоит 5 NS, выигрыш приносит 10 NS.',
 en:'Earn 10 NS for 4 of 5 lesson answers and 5 NS for 2 of 3 grammar answers. Each lesson and rule is rewarded once. A game costs 5 NS and a win pays 10 NS.',
 ko:'수업에서 5개 중 4개를 맞히면 10 NS, 문법에서 3개 중 2개를 맞히면 5 NS를 받아요. 수업과 규칙마다 한 번씩 보상을 받아요. 게임 참가비는 5 NS, 승리 보상은 10 NS예요.'
};
state.coins=Math.floor(state.coins);
if(!state.wallet||!Array.isArray(state.wallet.entries)){
 state.wallet={earned:0,spent:0,entries:[{amount:state.coins,reason:'opening',at:Date.now()}]};
}
for(const k of ['earned','spent'])if(!Number.isFinite(state.wallet[k])||state.wallet[k]<0)state.wallet[k]=0;
let coinToastTimer=null;
function changeCoins(amount,reason){
 if(!Number.isSafeInteger(amount)||!amount||state.coins+amount<0)return false;
 state.coins+=amount;
 if(amount>0)state.wallet.earned+=amount;else state.wallet.spent-=amount;
 state.wallet.entries.unshift({amount,reason,at:Date.now()});
 state.wallet.entries=state.wallet.entries.slice(0,100);
 save();
 if(amount>0)showCoinReward(amount);
 return true;
}
function showCoinReward(amount){
 document.querySelector('.coin-toast')?.remove();clearTimeout(coinToastTimer);
 const el=document.createElement('div');el.className='coin-toast';el.setAttribute('role','status');
 el.innerHTML='<img src="ns-coin.webp" alt=""><b>+'+amount+' NS</b>';
 document.body.appendChild(el);coinToastTimer=setTimeout(()=>el.remove(),2600);
}
function walletPanel(){
 const l=wl(),w=state.wallet;
 const entries=w.entries.filter(e=>e&&Number.isFinite(e.amount)&&Number.isFinite(e.at)).slice(0,30);
 const date=at=>{try{return new Intl.DateTimeFormat(state.ui,{day:'numeric',month:'short',year:'numeric'}).format(at)}catch{return ''}};
 return '<section class="wallet-panel"><div class="wallet-hero"><img src="ns-coin.webp" alt="NS"><div><span>'+esc(l.balance)+'</span><h2>'+state.coins+' NS</h2><p>'+esc(l.tip)+'</p></div></div>'+
 '<div class="wallet-totals"><div><span>'+esc(l.earned)+'</span><b>'+w.earned+' NS</b></div><div><span>'+esc(l.spent)+'</span><b>'+w.spent+' NS</b></div></div>'+
 '<p class="wallet-rules">'+esc(walletRules[state.ui]||walletRules.kk)+'</p><h3>'+esc(l.history)+'</h3><div class="wallet-history">'+(entries.length?entries.map(e=>'<div><img src="ns-coin.webp" alt=""><span><b>'+esc(l[e.reason]||l.opening)+'</b><small>'+esc(date(e.at))+'</small></span><strong class="'+(e.amount<0?'wallet-minus':'wallet-plus')+'">'+(e.reason==='opening'?'':e.amount>0?'+':'')+e.amount+' NS</strong></div>').join(''):'<p>'+esc(l.empty)+'</p>')+'</div></section>';
}
save();
const shuffled=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const count=l=>sets.filter((_,i)=>state.completed[l+':'+i]).length;const total=()=>Object.keys(state.completed).length;const pct=()=>state.attempted?Math.round(state.correct/state.attempted*100):0;
const nav=[['home','⌂'],['courses','▣'],['words','Aa'],['game','✦'],['progress','◈'],['profile','◎']];
function go(p){location.hash=p;if(location.hash==='#'+p)render()}
function header(page){const activeNav=['lesson','quiz','grammar'].includes(page)?'courses':['register','trial'].includes(page)?'profile':page;document.documentElement.lang=state.ui;$('#ui').value=state.ui;[...$('#ui').options].forEach(o=>o.setAttribute('aria-selected',String(o.value===state.ui)));$('#coins').textContent=state.coins;$('.coin').setAttribute('aria-label',t('coins')+': '+state.coins);$('.coin').setAttribute('title',wl().title);$('#crumb').textContent=t(nav.some(([k])=>k===page)?page:activeNav);$('#profileButton').textContent=state.name?state.name[0].toUpperCase():'A';$('#profileButton').setAttribute('aria-label',t('profile'));$('#profileButton').setAttribute('title',t('profile'));$('#sideNote').textContent=t('note');$('#foot').textContent=t('footer');$('#nav').innerHTML=nav.map(([k,i])=>'<a class="nav-item '+(activeNav===k?'active':'')+'" href="#'+k+'" '+(activeNav===k?'aria-current="page"':'')+'><span class="nav-icon" aria-hidden="true">'+i+'</span>'+t(k)+'</a>').join('')}
function courseCard(l){const d=languages[l],n=count(l);return '<article class="course"><div class="course-top"><span class="language-mark" aria-label="'+d.native+'">'+l.toUpperCase()+'</span><span class="level">A1</span></div><div><h3>'+t(d.key)+'</h3><p class="muted">'+d.native+' · '+sets.length+' '+t('lessons')+'</p></div><div class="progress"><div style="width:'+n/sets.length*100+'%"></div></div><p class="muted">'+n+'/'+sets.length+' '+t('complete')+'</p><button class="secondary" data-course="'+l+'">'+t(n?'continue':'start')+'</button></article>'}
function metrics(){return '<div class="stat-grid"><div class="metric"><b>'+state.coins+'</b><span>'+t('coins')+'</span></div><div class="metric"><b>'+total()+'</b><span>'+t('done')+'</span></div><div class="metric"><b>'+pct()+'%</b><span>'+t('accuracy')+'</span></div></div>'}
function landingBlocks(){return '<section class="value-block"><div><span class="eyebrow">NEW STEP · A1</span><h2>'+lc('why')+'</h2><p>'+lc('whyText')+'</p></div><a class="primary" href="#courses">'+t('begin')+'</a></section><section class="steps-block"><div class="section-head"><h2>'+lc('stepsTitle')+'</h2></div><div class="steps-grid"><article><span>01</span><h3>'+lc('step1')+'</h3><p>'+lc('step1Text')+'</p></article><article><span>02</span><h3>'+lc('step2')+'</h3><p>'+lc('step2Text')+'</p></article><article><span>03</span><h3>'+lc('step3')+'</h3><p>'+lc('step3Text')+'</p></article></div></section><section class="pricing-card"><div><span class="eyebrow">NEW STEP · FREE START</span><h2>'+lc('priceTitle')+'</h2><p>'+lc('priceText')+'</p></div><a class="primary" href="#courses">'+lc('priceButton')+'</a></section>'}
function home(){return '<h2 class="greeting">'+t('greeting')+', '+esc(state.name||t('user'))+'!</h2><section class="hero"><div class="hero-content"><div class="eyebrow">NEW STEP · LANGUAGE STUDIO</div><h1>'+t('hero').replace('\n','<br>')+'</h1><p>'+t('sub')+'</p><a href="#courses" class="primary">'+t('begin')+'</a></div><div class="hero-art" aria-hidden="true"><div class="orb"><span>✳</span></div><div class="floating f1">Hello!</div><div class="floating f2">안녕!</div><div class="floating f3">Сәлем!</div></div></section><div class="section-head"><h2>'+t('choose')+'</h2><a href="#courses">'+t('all')+'</a></div><div class="courses">'+Object.keys(languages).map(courseCard).join('')+'</div>'+landingBlocks()+'<div class="section-head"><h2>'+t('daily')+'</h2></div><div class="bottom-grid"><section class="panel"><h3>'+t('study')+'</h3>'+metrics()+'</section><section class="panel"><h3>🌍 '+t('flag')+'</h3><p class="muted">'+t('flagdesc')+'</p><a class="primary" href="#game">'+t('play')+'</a></section></div>'}
function tabs(){return '<div class="tabs">'+Object.entries(languages).map(([l,d])=>'<button class="'+(activeLang===l?'active':'')+'" aria-pressed="'+(activeLang===l)+'" data-lang="'+l+'">'+t(d.key)+'</button>').join('')+'</div>'}
function title(k,desc){return '<h1 class="page-title">'+t(k)+'</h1><p class="page-intro">'+t(desc)+'</p>'}
function coursePage(){return title('courses','chooseLesson')+'<div class="courses">'+Object.keys(languages).map(courseCard).join('')+'</div><div class="section-head"><h2>'+t('lessons').replace(/^./,x=>x.toUpperCase())+' · A1</h2></div>'+tabs()+(activeLang==='ko'?grammarIndex():'')+'<div class="lesson-list">'+sets.map((s,i)=>'<article class="lesson-row"><div><h3>'+(state.completed[activeLang+':'+i]?'✓ ':'')+t('lesson')+' '+(i+1)+' · '+t('topics')[i]+'</h3><p class="muted">5 '+(state.ui==='kk'?'сөз':state.ui==='ru'?'слов':state.ui==='ko'?'단어':'words')+'</p></div><button class="primary" data-topic="'+i+'">'+t('start')+'</button></article>').join('')+'</div>'}
function gloss(row){return row[cols[state.ui===activeLang?'kk':state.ui]]}
function wordList(rows){return '<div class="words">'+rows.map(r=>'<div class="word" data-search="'+esc(r.join(' ')).toLowerCase()+'"><b>'+esc(r[cols[activeLang]])+'</b><span>'+esc(gloss(r))+'</span><button class="speaker" title="'+t('listen')+'" aria-label="'+t('listen')+'" data-say="'+esc(r[cols[activeLang]])+'" data-say-locale="'+languages[activeLang].tts+'">🔊</button></div>').join('')+'</div>'}

const grammarLabels={
 ru:{title:'Грамматика корейского',intro:'14 правил из справочника с примерами и практикой.',practice:'Практика',example:'Пример',rule:'Правило',check:'Проверка',correct:'Верно!',incorrect:'Правильный ответ',retry:'Повторить',next:'Следующее правило',back:'Все курсы',done:'Выполнено',score:'Правильных ответов',finish:'Ответьте на все три вопроса.',generic:'Объяснение'},
 kk:{title:'Корей грамматикасы',intro:'Анықтамалықтағы 14 ереже, мысалдар және жаттығулар.',practice:'Жаттығу',example:'Мысал',rule:'Ереже',check:'Тексеру',correct:'Дұрыс!',incorrect:'Дұрыс жауап',retry:'Қайталау',next:'Келесі ереже',back:'Барлық курстар',done:'Орындалды',score:'Дұрыс жауаптар',finish:'Үш сұраққа да жауап беріңіз.',generic:'Түсіндірме'},
 en:{title:'Korean grammar',intro:'14 rules with examples and practice from the guide.',practice:'Practice',example:'Example',rule:'Rule',check:'Check',correct:'Correct!',incorrect:'Correct answer',retry:'Try again',next:'Next rule',back:'All courses',done:'Completed',score:'Correct answers',finish:'Answer all three questions.',generic:'Explanation'},
 ko:{title:'한국어 문법',intro:'예문과 연습이 포함된 14개 문법 규칙입니다.',practice:'연습',example:'예문',rule:'규칙',check:'확인',correct:'정답입니다!',incorrect:'정답',retry:'다시 하기',next:'다음 규칙',back:'모든 코스',done:'완료',score:'정답 수',finish:'세 문제에 모두 답하세요.',generic:'설명'}
};
const grammarPromptTranslations={
 'Друг тоже пришёл.':['Досым да келді.','A friend came too.','친구도 왔어요.'],
 'Дайте и воды.':['Су да беріңіз.','Please give me some water too.','물도 주세요.'],
 'Я тоже ученик.':['Мен де оқушымын.','I am a student too.','저도 학생이에요.'],
 'Кошки нет дома.':['Мысық үйде жоқ.','The cat is not at home.','고양이가 집에 없어요.'],
 'Стул есть в комнате.':['Бөлмеде орындық бар.','There is a chair in the room.','방에 의자가 있어요.'],
 'Я не учитель.':['Мен мұғалім емеспін.','I am not a teacher.','저는 선생님이 아니에요.'],
 'хочу поесть':['Тамақ жегім келеді','I want to eat','먹고 싶어요'],
 'хочу посмотреть':['Көргім келеді','I want to see','보고 싶어요'],
 'хочу отдохнуть':['Демалғым келеді','I want to rest','쉬고 싶어요'],
 'не иду':['Бармаймын','I do not go','가지 않아요'],
 'не ем':['Жемеймін','I do not eat','먹지 않아요'],
 'не хороший':['Жақсы емес','Not good','좋지 않아요'],
 'могу пойти':['Бара аламын','I can go','갈 수 있어요'],
 'могу поесть':['Тамақ жей аламын','I can eat','먹을 수 있어요'],
 'Не могу пойти.':['Бара алмаймын.','I cannot go.','갈 수 없어요.'],
 'Из-за дождя не пошёл.':['Жаңбырдан бара алмадым.','I could not go because of rain.','비 때문에 못 갔어요.'],
 'Занят из-за работы.':['Жұмысқа байланысты бос емеспін.','I am busy because of work.','일 때문에 바빠요.'],
 'Из-за времени опоздал.':['Уақытқа байланысты кешіктім.','I was late because of time.','시간 때문에 늦었어요.']
};
let activeGrammar=0,grammarSession=null;
const grammarLabelsNow=()=>grammarLabels[state.ui]||grammarLabels.kk;
const grammarText=(a)=>a[({ru:0,kk:1,en:2,ko:3})[state.ui]??1];
function grammarTitle(i){return grammarText(koreanGrammar[i].title)}
function grammarPrompt(text){
 if(state.ui==='ru')return text;
 for(const [ru,tr] of Object.entries(grammarPromptTranslations)){
  const i=({kk:0,en:1,ko:2})[state.ui];if(i!==undefined)text=text.replace(ru,tr[i]);
 }
 return text;
}
function grammarIndex(){
 const l=grammarLabelsNow();
 return '<details class="grammar-index" open><summary>'+esc(l.title)+'</summary><p class="muted">'+esc(l.intro)+'</p><div class="grammar-grid">'+koreanGrammar.map((g,i)=>'<a class="grammar-link" href="#grammar-'+(i+1)+'"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+esc(grammarTitle(i))+'</b>'+((state.grammarCompleted||{})[i]?'<small>✓ '+esc(l.done)+'</small>':'')+'</a>').join('')+'</div></details>';
}
function grammarExplain(i){
 const g=koreanGrammar[i],l=grammarLabelsNow(),example=g.example[({ru:1,kk:2,en:3,ko:0})[state.ui]??2];
 return '<section class="grammar-explain"><span class="guide-label">'+esc(l.rule)+'</span><h2>'+esc(grammarTitle(i))+'</h2><p>'+esc(grammarText(g.rule))+'</p><div class="grammar-example"><b>'+esc(l.example)+'</b><p lang="ko">'+esc(g.example[0])+'</p>'+(state.ui==='ko'?'':'<p>'+esc(example)+'</p>')+'</div></section>';
}
function ensureGrammarSession(i){
 if(grammarSession?.id===i)return;
 grammarSession={id:i,answers:{},options:koreanGrammar[i].questions.map(q=>shuffled([q[1],q[2],q[3]]))};
}
function grammarPage(){
 const i=activeGrammar,l=grammarLabelsNow(),g=koreanGrammar[i];ensureGrammarSession(i);
 const answered=Object.keys(grammarSession.answers).length;
 const score=g.questions.filter((q,j)=>grammarSession.answers[j]===q[1]).length;
 return '<button class="secondary" data-go="courses">'+esc(l.back)+'</button><div class="section-head"><h1>'+esc(l.title)+' · '+(i+1)+'</h1></div>'+grammarExplain(i)+
 '<section class="grammar-practice"><h2>'+esc(l.practice)+'</h2>'+g.questions.map((q,j)=>{
  const chosen=grammarSession.answers[j],checked=chosen!==undefined;
  return '<article class="grammar-question"><h3>'+(j+1)+'. '+esc(grammarPrompt(q[0]))+'</h3><div class="options">'+grammarSession.options[j].map((v,k)=>'<button class="option '+(checked?(v===q[1]?'correct':v===chosen?'wrong':''):'')+'" data-grammar-question="'+j+'" data-grammar-option="'+k+'" '+(checked?'disabled':'')+'>'+esc(v)+'</button>').join('')+'</div>'+
 (checked?'<p class="grammar-feedback" role="status"><b>'+esc(chosen===q[1]?l.correct:l.incorrect+': '+q[1])+'</b> '+esc(state.ui==='ru'?q[4]:state.ui==='kk'?q[5]:grammarText(g.rule))+'</p>':'')+'</article>';
 }).join('')+
 '<div class="grammar-summary" role="status">'+(answered===3?esc(l.score)+': '+score+'/3':esc(l.finish))+'</div>'+
 '<div class="quiz-actions"><button class="secondary" id="grammarRetry">'+esc(l.retry)+'</button>'+
 (i+1<koreanGrammar.length?'<a class="primary" href="#grammar-'+(i+2)+'">'+esc(l.next)+'</a>':'')+'</div></section>';
}
const koreanRuleForTopic=[0,2,1,4,7,8,3,6,1,10,6,4];
function koreanLessonPage(){
 const l=grammarLabelsNow(),i=activeTopic;
 return '<button class="secondary" data-go="courses">'+esc(l.back)+'</button><div class="section-head"><h1>'+esc(t('lesson'))+' '+(i+1)+'</h1></div>'+
 grammarExplain(koreanRuleForTopic[i])+'<div class="section-head"><a class="primary" href="#grammar-'+(koreanRuleForTopic[i]+1)+'">'+esc(l.practice)+'</a></div>'+
 wordList(sets[i])+'<div class="section-head"><button class="primary" id="startQuiz">'+t('quiz')+'</button></div>';
}
function lessonPage(){if(activeLang==='ko')return koreanLessonPage();const guide=activeLang==='ko'?koreanGuide[activeTopic%koreanGuide.length]:null;const ex=guide?[guide[0],guide[2]]:(lessonExamples[activeTopic]||lessonExamples[0]);const source=guide?'Қазақша-кәрісше грамматикалық анықтама негізінде жасалды.':t('dictionarySource');return '<button class="secondary" data-go="courses">'+t('back')+'</button><div class="section-head"><h2>'+t('lesson')+' '+(activeTopic+1)+' · '+t('topics')[activeTopic]+'</h2><span class="level">A1</span></div><p class="page-intro">'+t('lessonIntro')+'</p><section class="lesson-guide"><span class="guide-label">NEW STEP · A1</span><h3>'+esc(ex[0])+'</h3><p>'+esc(ex[1])+'</p><small>'+source+'</small></section>'+wordList(sets[activeTopic])+'<div class="section-head"><button class="primary" id="startQuiz">'+t('quiz')+'</button></div>'}

const dictionaryLabels={
 kk:{all:'Барлығы',en:'Ағылшын',ru:'Орыс',ko:'Корей',intro:'Сөзді қазақша, орысша, ағылшынша немесе корейше енгізіңіз.',draft:'TOPIK аудармалары машиналық тәсілмен жасалған, қателер болуы мүмкін.',loading:'Сөздіктер жүктелуде…',error:'Кейбір сөздіктер жүктелмеді. Қайта іздеп көріңіз.',found:'Табылды',none:'Сөз табылмады.'},
 ru:{all:'Все',en:'Английский',ru:'Русский',ko:'Корейский',intro:'Введите слово на казахском, русском, английском или корейском.',draft:'Переводы TOPIK созданы автоматически и могут содержать ошибки.',loading:'Словари загружаются…',error:'Часть словарей не загрузилась. Повторите поиск.',found:'Найдено',none:'Слово не найдено.'},
 en:{all:'All',en:'English',ru:'Russian',ko:'Korean',intro:'Search in Kazakh, Russian, English or Korean.',draft:'TOPIK translations are machine-generated and may contain errors.',loading:'Loading dictionaries…',error:'Some dictionaries could not be loaded. Try again.',found:'Found',none:'No words found.'},
 ko:{all:'전체',en:'영어',ru:'러시아어',ko:'한국어',intro:'카자흐어, 러시아어, 영어, 한국어로 검색하세요.',draft:'TOPIK 자동 번역에는 오류가 있을 수 있습니다.',loading:'사전을 불러오는 중…',error:'일부 사전을 불러오지 못했습니다. 다시 검색해 주세요.',found:'검색 결과',none:'단어를 찾지 못했습니다.'}
};
const dl=()=>dictionaryLabels[state.ui]||dictionaryLabels.kk;
const normalizeSearch=value=>String(value).normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/́/g,'').replace(/\s+/g,' ').trim();
const dictSources={'en-kk-pairs.json':'en','ru-kk-pairs.json':'ru','word-pairs.json':'legacy'};
const sourceStatus={},dictionaryIndexRows=[],dictionarySeen=new Set();
let searchTimer=null;
const verifiedCorrections={
 ko:{'오다':'келу','바다':'теңіз','사람':'адам','없다':'жоқ','달':'ай','안녕하세요':'сәлеметсіз бе'},
 en:{'a big cup':'үлкен кесе'},
};
function indexPair(lang,word,translation,level=0){
 if(typeof word==='string')translation=verifiedCorrections[lang]?.[normalizeSearch(word)]||translation;
 if(typeof word!=='string'||typeof translation!=='string'||!word.trim()||!translation.trim())return;
 if(lang==='en'&&(!/[a-z]/i.test(word)||/[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]/.test(word)))return;
 if(lang==='ru'&&(/[a-z]/i.test(word)||!/[А-Яа-яЁё]/.test(word)))return;
 if(lang==='ru'&&translation.split(/\s+/).some(w=>/^[а-яё]{4,}(?:ая|ое|ый|ий|ого|ому|ться)$/iu.test(w)))return;
 if(lang==='ko'&&!/[가-힣]/.test(word))return;
 const a=normalizeSearch(word),b=normalizeSearch(translation),id=lang+'|'+a+'|'+b;
 if(dictionarySeen.has(id)){if(level){const existing=dictionaryIndexRows.find(r=>r.lang===lang&&r.a===a&&r.b===b);if(existing)existing.level=level}return}dictionarySeen.add(id);
 dictionaryIndexRows.push({lang,word,translation,level,a,b,short:lang==='en'?a.replace(/^(to|a|an|the) /,''):a});
}
for(const row of sets.flat()){
 indexPair('en',row[1],row[0]);indexPair('ru',row[3],row[0]);indexPair('ko',row[2],row[0]);
}
function loadTopikSource(){
 const file='topik-ko-kk.json';
 if(sourceStatus[file])return;
 sourceStatus[file]='loading';
 fetch(file+'?v=topik-1').then(r=>{if(!r.ok)throw Error('TOPIK unavailable');return r.json()}).then(rows=>{
  if(!Array.isArray(rows))throw Error('Invalid TOPIK dictionary');
  for(const r of rows)if(Array.isArray(r)&&(r[2]===1||r[2]===2))indexPair('ko',r[0],r[1],r[2]);
  sourceStatus[file]='ready';if($('#wordSearch'))updateWordSearch();
 }).catch(()=>{sourceStatus[file]='error';if($('#wordSearch'))updateWordSearch()});
}
function matchesDictionaryFilter(row,filter){
 if(filter==='topik1'||filter==='topik2')return row.lang==='ko'&&row.level===(filter==='topik1'?1:2);
 return filter==='all'||row.lang===filter;
}
let topikVisible=40;
function loadDictionarySources(){
 loadTopikSource();
 for(const [file,lang] of Object.entries(dictSources)){
  if(sourceStatus[file])continue;
  sourceStatus[file]='loading';
  fetch(file+'?v=dictionaries-1').then(r=>{if(!r.ok)throw Error('Dictionary unavailable');return r.json()})
  .then(rows=>{
   if(!Array.isArray(rows))throw Error('Invalid dictionary');
   for(const r of rows)if(Array.isArray(r))lang==='legacy'?indexPair('en',r[1],r[0]):indexPair(lang,r[0],r[1]);
   sourceStatus[file]='ready';if($('#wordSearch'))updateWordSearch();
  }).catch(()=>{sourceStatus[file]='error';if($('#wordSearch'))updateWordSearch()});
 }
}
function dictionaryMatches(q,filter='all'){
 const buckets=[[],[],[]];
 for(const row of dictionaryIndexRows){
  if(!matchesDictionaryFilter(row,filter))continue;
  const exact=row.a===q||row.b===q||row.short===q;
  const prefix=row.a.startsWith(q)||row.b.startsWith(q)||row.short.startsWith(q);
  if(!exact&&!prefix&&!row.a.includes(q)&&!row.b.includes(q))continue;
  const n=exact?0:prefix?1:2;if(buckets[n].length<80)buckets[n].push(row);
 }
 return buckets.flat().slice(0,80);
}
function wordsPage(){
 const l=dl();return '<h1 class="page-title">'+esc(t('words'))+'</h1><section class="dictionary-toolbar"><div><strong>'+esc(l.intro)+'</strong><p>'+esc(l.draft)+'</p></div>'+
 '<input id="wordSearch" type="search" aria-label="'+esc(t('search'))+'" placeholder="'+esc(t('search'))+'" autocomplete="off" autocapitalize="none" spellcheck="false" value="'+esc(wordQuery)+'"></section>'+
 '<div class="tabs" role="group" aria-label="'+esc(t('words'))+'">'+['all','en','ru','ko','topik1','topik2'].map(lg=>'<button data-dict-filter="'+lg+'" aria-pressed="'+(dictionaryFilter===lg)+'" class="'+(dictionaryFilter===lg?'active':'')+'">'+esc(l[lg]||({topik1:'TOPIK I',topik2:'TOPIK II'})[lg])+'</button>').join('')+'</div>'+
 '<p id="dictionaryStatus" class="muted" role="status"></p><div id="dictionaryResults"></div>';
}
function dictionaryCards(rows,q){
 const tags={en:'EN',ru:'RU',ko:'KO',kk:'KK'},locales={en:'en-GB',ru:'ru-RU',ko:'ko-KR',kk:'kk-KZ'};
 return '<div class="words">'+rows.map(r=>{
  const reverse=Boolean(q&&(r.b===q||(!r.a.includes(q)&&r.b.includes(q))));
  const word=reverse?r.translation:r.word,translation=reverse?r.word:r.translation,lang=reverse?'kk':r.lang,other=reverse?r.lang:'kk';
  const badge=r.level?' · TOPIK '+(r.level===1?'I':'II'):'';
  return '<div class="word"><b>'+esc(word)+' <small class="muted">'+tags[lang]+badge+'</small></b><span>'+esc(translation)+' <small class="muted">'+tags[other]+'</small></span>'+
  '<button class="speaker" title="'+esc(t('listen'))+'" aria-label="'+esc(t('listen'))+'" data-say="'+esc(word)+'" data-say-locale="'+locales[lang]+'">🔊</button></div>';
 }).join('')+'</div>';
}
function updateWordSearch(){
 if(!$('#wordSearch'))return;
 const q=normalizeSearch(wordQuery),status=$('#dictionaryStatus'),results=$('#dictionaryResults'),l=dl();
 if(!q){
  const isTopik=dictionaryFilter==='topik1'||dictionaryFilter==='topik2';
  if(isTopik)loadTopikSource();else if(dictionaryFilter!=='all')loadDictionarySources();
  const matching=dictionaryIndexRows.filter(r=>matchesDictionaryFilter(r,dictionaryFilter));
  const rows=matching.slice(0,isTopik?topikVisible:40);
  const more=state.ui==='kk'?'Тағы көрсету':state.ui==='ru'?'Показать ещё':state.ui==='ko'?'더 보기':'Show more';
  results.innerHTML=dictionaryCards(rows,'')+(isTopik&&matching.length>rows.length?'<button class="secondary" id="moreTopik">'+more+'</button>':'');
  status.textContent=isTopik?(sourceStatus['topik-ko-kk.json']==='loading'?l.loading:sourceStatus['topik-ko-kk.json']==='error'?l.error:l.found+': '+matching.length):
   dictionaryFilter!=='all'&&Object.values(sourceStatus).includes('loading')?l.loading:
   dictionaryFilter!=='all'&&Object.values(sourceStatus).includes('error')?l.error:'';return;
 }
 loadDictionarySources();
 const rows=dictionaryMatches(q,dictionaryFilter);
 results.innerHTML=dictionaryCards(rows,q);
 const statuses=Object.values(sourceStatus);
 status.textContent=[rows.length?l.found+': '+rows.length:statuses.includes('loading')?l.loading:l.none,rows.length&&statuses.includes('loading')?l.loading:'',statuses.includes('error')?l.error:''].filter(Boolean).join(' · ');
}

function startQuiz(){session={i:0,score:0,selected:null,checked:false,questions:shuffled(sets[activeTopic]).map(row=>({row,options:shuffled([row,...shuffled(sets[activeTopic].filter(r=>r!==row)).slice(0,3)])}))};go('quiz/'+activeLang+'/'+activeTopic)}
function quizPage(){if(!session)return lessonPage();let q=session.questions[session.i];if(!q)return '<section class="panel quiz"><h1>'+t('result')+'</h1><div class="question">'+session.score+' / 5</div><p class="reward">'+(session.earned?t('reward')+': +10':t('noReward'))+'</p><button class="primary" data-go="courses">'+t('courses')+'</button> <button class="secondary" id="startQuiz">'+t('again')+'</button></section>';return '<section class="panel quiz"><div class="quiz-actions"><span class="muted">'+t('lesson')+' '+(activeTopic+1)+'</span><b>'+(session.i+1)+' / 5</b></div><div class="progress"><div style="width:'+session.i*20+'%"></div></div><p class="muted">'+t('meaning')+'</p><div class="question">'+esc(q.row[cols[activeLang]])+'</div><div class="options">'+q.options.map((r,i)=>'<button class="option '+(session.checked?(r===q.row?'correct':session.selected===i?'wrong':''):session.selected===i?'selected':'')+'" data-answer="'+i+'" '+(session.checked?'disabled':'')+'>'+esc(gloss(r))+'</button>').join('')+'</div>'+(session.checked?'<div class="feedback">'+(q.options[session.selected]===q.row?t('correct'):t('incorrect')+' '+esc(gloss(q.row)))+'</div>':'')+'<div class="quiz-actions"><button class="secondary" data-go="lesson">'+t('back')+'</button><button id="checkQuiz" class="primary" '+(session.selected===null?'disabled':'')+'>'+t(session.checked?(session.i===4?'finish':'next'):'check')+'</button></div></section>'}

const flagCopy={
 ru:{levels:'Уровни сложности',names:['Начальный','Базовый','Средний','Продвинутый','Сложный','Эксперт'],desc:['Самые знакомые флаги','Популярные страны мира','Похожие сочетания цветов','Флаги, которые легко перепутать','Страны Центральной Азии и Кавказа','Менее известные страны'],round:'Раунд',question:'Какой стране принадлежит флаг?',start:'Начать раунд',next:'Далее',menu:'К уровням',finish:'Раунд завершён',score:'Верных ответов',best:'Лучший результат',cost:'5 NS за раунд. За 4–5 правильных ответов — 10 NS.',loading:'Загружаем флаги…',error:'Не удалось загрузить флаги.',retry:'Повторить',flag:'Флаг страны',exit:'Выйти из раунда',exitNote:'При выходе взнос 5 NS не возвращается.',correct:'Верно!'},
 kk:{levels:'Қиындық деңгейлері',names:['Бастапқы','Негізгі','Орташа','Жоғары','Қиын','Сарапшы'],desc:['Ең таныс тулар','Әлемдегі танымал елдер','Түстері ұқсас тулар','Шатастыруға оңай тулар','Орталық Азия мен Кавказ','Азырақ танымал елдер'],round:'Айналым',question:'Бұл қай елдің туы?',start:'Айналымды бастау',next:'Келесі',menu:'Деңгейлерге оралу',finish:'Айналым аяқталды',score:'Дұрыс жауаптар',best:'Үздік нәтиже',cost:'Бір айналымға 5 NS. 4–5 дұрыс жауапқа 10 NS беріледі.',loading:'Тулар жүктелуде…',error:'Тулар жүктелмеді.',retry:'Қайталау',flag:'Ел туы',exit:'Айналымнан шығу',exitNote:'Шыққанда 5 NS қайтарылмайды.',correct:'Дұрыс!'},
 en:{levels:'Difficulty levels',names:['Beginner','Basic','Intermediate','Advanced','Hard','Expert'],desc:['The most familiar flags','Popular countries','Similar colour patterns','Flags that are easy to confuse','Central Asia and the Caucasus','Less familiar countries'],round:'Round',question:'Which country does this flag belong to?',start:'Start round',next:'Next',menu:'Back to levels',finish:'Round complete',score:'Correct answers',best:'Best score',cost:'A round costs 5 NS. Get 4–5 answers right to earn 10 NS.',loading:'Loading flags…',error:'Flags could not be loaded.',retry:'Retry',flag:'Country flag',exit:'Leave round',exitNote:'The 5 NS entry fee is not refunded.',correct:'Correct!'},
 ko:{levels:'난이도',names:['입문','기초','중급','고급','어려움','전문가'],desc:['익숙한 국기','인기 있는 나라','비슷한 색의 국기','헷갈리기 쉬운 국기','중앙아시아와 캅카스','덜 알려진 나라'],round:'라운드',question:'어느 나라의 국기인가요?',start:'라운드 시작',next:'다음',menu:'단계로 돌아가기',finish:'라운드 완료',score:'정답 수',best:'최고 기록',cost:'참가비는 5 NS예요. 4–5개를 맞히면 10 NS를 받아요.',loading:'국기를 불러오는 중…',error:'국기를 불러오지 못했어요.',retry:'다시 시도',flag:'국기',exit:'라운드 나가기',exitNote:'참가비 5 NS는 반환되지 않아요.',correct:'정답입니다!'}
};
const fc=()=>flagCopy[state.ui]||flagCopy.kk;
let flagLevel=0,flagArt=null,flagArtStatus='idle',countryNames=null,countryNamesLocale=null;
function countryName(code){
 try{
  if(!countryNames||countryNamesLocale!==state.ui){countryNames=new Intl.DisplayNames([state.ui,'en'],{type:'region'});countryNamesLocale=state.ui}
  return countryNames.of(code.toUpperCase())||flagData.names[code]||code.toUpperCase();
 }catch{return flagData.names[code]||code.toUpperCase()}
}
function restoreFlagGame(g){
 if(!g||!Number.isInteger(g.level)||!flagData.levels[g.level]||!Array.isArray(g.questions)||g.questions.length!==5||!Number.isInteger(g.i)||g.i<0||g.i>4)return null;
 const allowed=flagData.levels[g.level];
 if(!g.questions.every(q=>allowed.includes(q.code)&&Array.isArray(q.options)&&q.options.length===4&&q.options.every(c=>allowed.includes(c))&&q.options.includes(q.code)))return null;
 return g;
}
function loadFlagArt(){
 if(flagArtStatus!=='idle')return;
 flagArtStatus='loading';
 fetch('flag-art.json?v=flags-1').then(r=>{if(!r.ok)throw Error('Flags unavailable');return r.json()})
 .then(data=>{if(!flagData.levels.flat().every(c=>typeof data[c]==='string'))throw Error('Invalid flags');flagArt=data;flagArtStatus='ready';if(location.hash==='#game')render()})
 .catch(()=>{flagArtStatus='error';if(location.hash==='#game')render()});
}
function newFlagGame(level){
 const pool=flagData.levels[level];
 return {level,i:0,score:0,selected:null,checked:false,finished:false,questions:shuffled(pool).slice(0,5).map(code=>({code,options:shuffled([code,...shuffled(pool.filter(c=>c!==code)).slice(0,3)])}))};
}
function flagImage(code){
 return '<img class="flag-picture" alt="'+esc(fc().flag)+'" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(flagArt[code])+'">';
}
function gamePage(){
 const l=fc();if(flagArtStatus==='idle')loadFlagArt();
 const artNotice=flagArtStatus==='error'?'<p role="alert">'+esc(l.error)+' <button class="secondary" id="flagRetryArt">'+esc(l.retry)+'</button></p>':flagArtStatus!=='ready'?'<p role="status">'+esc(l.loading)+'</p>':'';
 if(!game){
  const best=state.flagBest||{};
  return '<section class="panel flag-panel"><h1 class="page-title">🌍 '+esc(t('flag'))+'</h1><h2>'+esc(l.levels)+'</h2><p class="muted">'+esc(l.cost)+'</p>'+
  '<div class="flag-levels">'+l.names.map((name,i)=>'<button class="flag-level '+(flagLevel===i?'selected':'')+'" data-flag-level="'+i+'" aria-pressed="'+(flagLevel===i)+'"><span>'+String(i+1).padStart(2,'0')+'</span><b>'+esc(name)+'</b><small>'+esc(l.desc[i])+'</small>'+(best[i]!==undefined?'<small>'+esc(l.best)+': '+best[i]+'/5</small>':'')+'</button>').join('')+'</div>'+
  artNotice+'<button class="primary" id="startGame" '+(flagArtStatus!=='ready'?'disabled':'')+'>'+esc(l.start)+'</button><p class="error" id="gameError" role="status"></p></section>';
 }
 if(game.finished)return '<section class="panel flag-panel"><h1>'+esc(l.finish)+'</h1><p class="flag-score">'+game.score+'/5</p><p>'+esc(l.score)+'</p>'+
 (game.score>=4?'<p class="reward">+10 NS</p>':'')+'<div class="quiz-actions"><button class="secondary" id="flagMenu">'+esc(l.menu)+'</button><button class="primary" id="startGame" '+(flagArtStatus!=='ready'?'disabled':'')+'>'+esc(l.retry)+'</button></div><p class="error" id="gameError" role="status"></p>'+artNotice+'</section>';
 if(flagArtStatus!=='ready')return '<section class="panel flag-panel">'+artNotice+'</section>';
 const q=game.questions[game.i];
 return '<section class="panel flag-panel"><div class="quiz-actions"><span>'+esc(l.round)+' · '+(game.i+1)+'/5</span><b>'+esc(l.names[game.level])+'</b></div>'+
 '<div class="progress"><div style="width:'+((game.i+(game.checked?1:0))*20)+'%"></div></div><h2>'+esc(l.question)+'</h2>'+
 '<div class="flag-frame">'+flagImage(q.code)+'</div><div class="options">'+q.options.map((code,i)=>'<button class="option '+(game.checked?(code===q.code?'correct':i===game.selected?'wrong':''):'')+'" data-flag="'+i+'" '+(game.checked?'disabled':'')+'>'+esc(countryName(code))+'</button>').join('')+'</div>'+
 (game.checked?'<p role="status" class="grammar-feedback">'+esc(game.score>game.previousScore?l.correct:countryName(q.code))+'</p><button class="primary" id="flagNext">'+esc(l.next)+'</button>':'')+
 '<details class="flag-exit"><summary>'+esc(l.exit)+'</summary><p>'+esc(l.exitNote)+'</p><button class="secondary" id="flagExit">'+esc(l.exit)+'</button></details></section>';
}

function profilePage(){
 const l=cc();
 return '<h1 class="page-title">'+esc(t('profile'))+'</h1><div class="panel"><p class="notice">'+esc(l.local)+'</p><form id="profileForm" class="profile-form"><label for="personName">'+esc(t('name'))+'</label><input id="personName" maxlength="45" value="'+esc(state.name)+'" autocomplete="given-name"><button class="primary" type="submit">'+esc(t('save'))+'</button><div id="saved" role="status"></div></form><div class="profile-divider"></div>'+
 (NewStepCloud.user()?'<button class="auth-link" id="accountLogout">'+esc(l.logout)+'</button>':NewStepCloud.enabled?'<button class="auth-link" data-go="register">'+esc(l.signup)+' / '+esc(l.login)+'</button>':'')+'</div>';
}
const accountCopy={
 kk:{guest:'Қонақ ретінде бастау',local:'Оқу деректері осы браузерде сақталады.',name:'Атыңыз',signup:'Тіркелу',login:'Кіру',email:'Электрондық пошта',pass:'Құпиясөз',confirm:'Құпиясөзді қайтала',recover:'Құпиясөзді қалпына келтіру',sent:'Поштаңызды тексеріңіз.',error:'Қате орын алды. Қайта көріңіз.',mismatch:'Құпиясөздер сәйкес емес.',logout:'Шығу',sync:'Синхрондау қатесі. Қайта кіріп көріңіз.',cloud:'Оқу жолыңызды бастаңыз'},
 ru:{guest:'Начать как гость',local:'Прогресс хранится в этом браузере. Для синхронизации нужен аккаунт.',name:'Ваше имя',signup:'Регистрация',login:'Войти',email:'Электронная почта',pass:'Пароль',confirm:'Повторите пароль',recover:'Восстановить пароль',sent:'Проверьте почту.',error:'Ошибка. Попробуйте ещё раз.',mismatch:'Пароли не совпадают.',logout:'Выйти',sync:'Не удалось синхронизировать прогресс.',cloud:'Начните обучение'},
 en:{guest:'Continue as guest',local:'Progress is stored in this browser. An account enables sync.',name:'Your name',signup:'Sign up',login:'Log in',email:'Email',pass:'Password',confirm:'Repeat password',recover:'Reset password',sent:'Check your email.',error:'Something went wrong. Try again.',mismatch:'Passwords do not match.',logout:'Log out',sync:'Progress could not be synced.',cloud:'Start learning'},
 ko:{guest:'게스트로 시작',local:'학습 기록은 이 브라우저에 저장됩니다. 계정으로 동기화할 수 있습니다.',name:'이름',signup:'가입하기',login:'로그인',email:'이메일',pass:'비밀번호',confirm:'비밀번호 확인',recover:'비밀번호 재설정',sent:'이메일을 확인하세요.',error:'다시 시도해 주세요.',mismatch:'비밀번호가 일치하지 않습니다.',logout:'로그아웃',sync:'동기화하지 못했습니다.',cloud:'학습 시작'}
};
const cc=()=>accountCopy[state.ui]||accountCopy.kk;
function registerPage(){
 const l=cc(),cloud=NewStepCloud.enabled,mode=authMode;
 if(NewStepCloud.isRecovery())return '<section class="auth-shell"><section class="auth-card"><h1>'+esc(l.recover)+'</h1><form id="resetForm" class="auth-form"><label for="resetPass">'+esc(l.pass)+'</label><input id="resetPass" type="password" autocomplete="new-password" minlength="8" required><label for="resetConfirm">'+esc(l.confirm)+'</label><input id="resetConfirm" type="password" autocomplete="new-password" minlength="8" required><button class="auth-submit" type="submit">'+esc(l.recover)+'</button><p id="resetStatus" role="status"></p></form></section></section>';
 return '<section class="auth-shell"><section class="auth-card"><img class="auth-logo" src="newstep-logo-v2.webp" alt="NEW STEP"><h1>'+esc(cloud?l.cloud:l.guest)+'</h1><p class="auth-lead">'+esc(l.local)+'</p>'+
 (cloud?'<div class="tabs"><button data-auth-mode="signup" class="'+(mode==='signup'?'active':'')+'">'+esc(l.signup)+'</button><button data-auth-mode="login" class="'+(mode==='login'?'active':'')+'">'+esc(l.login)+'</button></div>':'')+
 '<form id="accountForm" class="auth-form">'+(cloud?'<label for="accountEmail">'+esc(l.email)+'</label><input id="accountEmail" type="email" autocomplete="email" required><label for="accountPass">'+esc(l.pass)+'</label><input id="accountPass" type="password" autocomplete="'+(mode==='signup'?'new-password':'current-password')+'" minlength="8" required>'+(mode==='signup'?'<label for="accountConfirm">'+esc(l.confirm)+'</label><input id="accountConfirm" type="password" autocomplete="new-password" minlength="8" required>':''):'<label for="guestName">'+esc(l.name)+'</label><input id="guestName" maxlength="45" autocomplete="given-name" required>')+
 '<button class="auth-submit" type="submit">'+esc(cloud?(mode==='signup'?l.signup:l.login):l.guest)+'</button><p id="accountStatus" role="status" aria-live="polite"></p></form>'+
 (cloud&&mode==='login'?'<button class="auth-link" id="recoverAccount">'+esc(l.recover)+'</button>':'')+
 (cloud?'<button class="auth-link" id="guestStart">'+esc(l.guest)+'</button>':'')+
 '<a class="auth-browse" href="#courses">'+esc(t('all'))+'</a></section></section>';
}
function trialPage(){const days=trialDaysLeft();return '<section class="trial-shell"><div class="trial-card"><div class="auth-mark">NEW STEP · A1</div><h1>'+ac('trialTitle')+'</h1><p>'+ (days?ac('trialLead'):ac('trialExpired')) +'</p><div class="trial-number">'+days+' <span>'+ac('trialDays')+'</span></div><a class="auth-submit trial-button" href="#courses">'+ac('trialButton')+'</a></div></section>'}
function progressPage(){return '<h1 class="page-title">'+t('progress')+'</h1>'+walletPanel()+'<div class="panel">'+metrics()+'</div><div class="section-head"><h2>'+t('courses')+'</h2></div><div class="courses">'+Object.keys(languages).map(courseCard).join('')+'</div>'}
function render(){let p=location.hash.slice(1)||(state.registered?'home':'register');
 const route=/^(lesson|quiz)\/(en|ko|ru)\/(\d+)$/.exec(p);
 if(route&&Number(route[3])<sets.length){activeLang=route[2];activeTopic=Number(route[3]);p=route[1];}

 const grammarMatch=/^grammar-(\d+)$/.exec(p);
 if(grammarMatch&&Number(grammarMatch[1])>=1&&Number(grammarMatch[1])<=koreanGrammar.length){activeGrammar=Number(grammarMatch[1])-1;activeLang='ko';p='grammar'}if(!['home','courses','words','lesson','quiz','game','profile','register','trial','progress','grammar'].includes(p))p=state.registered?'home':'register';if(p==='home'&&!state.registered)p='register';if((p==='lesson'||p==='quiz')&&!state.registered)p='register';else if((p==='lesson'||p==='quiz')&&state.registered&&!trialActive())p='trial';if(p==='quiz'&&!session)p='lesson';if(p==='trial')p='courses';document.body.classList.toggle('auth-landing',p==='register');header(p);let fn={home,grammar:grammarPage,courses:coursePage,words:wordsPage,lesson:lessonPage,quiz:quizPage,game:gamePage,profile:profilePage,register:registerPage,trial:trialPage,progress:progressPage}[p]||home;$('#view').innerHTML=fn();if(p==='words')updateWordSearch();$('.sidebar').classList.remove('open');$('.mobile-menu').setAttribute('aria-expanded','false');syncMenuAccess()}
window.addEventListener('hashchange',render);
$('#ui').addEventListener('change',e=>{state.ui=e.target.value;save();render()});
$('#profileButton').addEventListener('click',()=>go('profile'));
$('.mobile-menu').addEventListener('click',()=>{const open=$('.sidebar').classList.toggle('open');$('.mobile-menu').setAttribute('aria-expanded',String(open))});
function closeMenu(){if(!$('.sidebar').classList.contains('open'))return;$('.sidebar').classList.remove('open');$('.mobile-menu').setAttribute('aria-expanded','false');syncMenuAccess()}
const mobileNavMedia=matchMedia('(max-width: 760px)');
function syncMenuAccess(){
 const sidebar=$('.sidebar'),open=sidebar.classList.contains('open');
 sidebar.inert=mobileNavMedia.matches&&!open;
}
mobileNavMedia.addEventListener('change',syncMenuAccess);
document.querySelector('.mobile-menu').addEventListener('click',syncMenuAccess);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.sidebar,.mobile-menu'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.sidebar').classList.contains('open')){closeMenu();$('.mobile-menu').focus()}});
function cloudSnapshot(){
 const keys=['name','coins','completed','attempted','correct','wallet','grammarCompleted','flagBest'];
 return Object.fromEntries(keys.filter(k=>state[k]!==undefined).map(k=>[k,state[k]]));
}
function cloudNotice(){
 let el=$('#syncNotice');if(!el){el=document.createElement('div');el.id='syncNotice';el.setAttribute('role','status');el.className='sync-notice';document.body.appendChild(el)}el.textContent=cc().sync;
}
function enterGuest(){
 state.registered=true;state.trialStartedAt=null;save();go('home');
}
function applyCloudProgress(progress){
 if(!progress||typeof progress!=='object')return;
 for(const k of ['name','coins','completed','attempted','correct','wallet','grammarCompleted','flagBest'])if(progress[k]!==undefined)state[k]=progress[k];
}
async function enterAccount(user,importGuest=false,keepRoute=false){
 const guest=cloudSnapshot();
 let remote;
 try{remote=await NewStepCloud.load()}catch{cloudNotice();throw Error('Progress unavailable')}
 cloudReady=false;storageKey='newstep-user-'+user.id;
 const ui=state.ui;
 state={ui,name:'',coins:20,completed:{},attempted:0,correct:0,registered:true,trialStartedAt:null,wallet:{earned:0,spent:0,entries:[{amount:20,reason:'opening',at:Date.now()}]}};
 if(remote)applyCloudProgress(remote);else if(importGuest)applyCloudProgress(guest);
 if(!state.name)state.name=String(user.email||'').split('@')[0].slice(0,45);
 cloudReady=true;save();
 if(keepRoute)render();else go('home');
}
document.addEventListener('submit',async e=>{
 if(e.target.id==='resetForm'){
  e.preventDefault();const status=$('#resetStatus'),pass=$('#resetPass').value;
  if(pass!==$('#resetConfirm').value){status.textContent=cc().mismatch;return}
  const button=e.target.querySelector('button');button.disabled=true;
  try{await NewStepCloud.updatePassword(pass);go('home')}catch{status.textContent=cc().error}finally{button.disabled=false}return;
 }
 if(e.target.id==='profileForm'){e.preventDefault();state.name=$('#personName').value.trim();save();render();$('#saved').textContent=t('saved');return}
 if(e.target.id!=='accountForm')return;
 e.preventDefault();const status=$('#accountStatus'),button=e.target.querySelector('button[type=submit]'),l=cc();
 if(!NewStepCloud.enabled){state.name=$('#guestName').value.trim().slice(0,45);enterGuest();return}
 const email=$('#accountEmail').value.trim(),pass=$('#accountPass').value;
 if(authMode==='signup'&&pass!==$('#accountConfirm').value){status.textContent=l.mismatch;return}
 button.disabled=true;
 try{const user=authMode==='signup'?await NewStepCloud.signup(email,pass):await NewStepCloud.login(email,pass);
 if(!user){status.textContent=l.sent;return}
 await enterAccount(user,authMode==='signup');
 }catch{status.textContent=l.error}finally{button.disabled=false}
});
function handleWordInput(e){
 if(e.target.id!=='wordSearch')return;
 wordQuery=e.target.value;topikVisible=40;for(const file of Object.keys(sourceStatus))if(sourceStatus[file]==='error')delete sourceStatus[file];clearTimeout(searchTimer);
 searchTimer=setTimeout(updateWordSearch,120);
}
document.addEventListener('input',handleWordInput);
document.addEventListener('search',handleWordInput);
document.addEventListener('compositionend',handleWordInput);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.authMode){authMode=d.authMode;render();return}
if(b.id==='guestStart'){enterGuest();return}
if(b.id==='recoverAccount'){
 const email=$('#accountEmail'),status=$('#accountStatus');
 if(!email.reportValidity())return;
 NewStepCloud.recover(email.value.trim()).then(()=>{status.textContent=cc().sent}).catch(()=>{status.textContent=cc().error});return
}
if(b.id==='accountLogout'){
 b.disabled=true;NewStepCloud.logout().then(()=>{cloudReady=false;storageKey='newstep-v1';
 try{state={ui:state.ui,name:'',coins:20,completed:{},attempted:0,correct:0,registered:false,trialStartedAt:null,...JSON.parse(localStorage.getItem(storageKey)||'{}')}}catch{}
 go('register')}).catch(()=>{b.disabled=false;cloudNotice()});return
}
if(d.dictFilter!==undefined){dictionaryFilter=d.dictFilter;topikVisible=40;render();return}
if(b.id==='moreTopik'){topikVisible+=80;updateWordSearch();return}
if(d.grammarQuestion!==undefined&&grammarSession){
 const j=Number(d.grammarQuestion),k=Number(d.grammarOption),q=koreanGrammar[activeGrammar].questions[j];
 if(!q||grammarSession.answers[j]!==undefined)return;
 grammarSession.answers[j]=grammarSession.options[j][k];
 const answers=grammarSession.answers;
 if(Object.keys(answers).length===3){
  const score=koreanGrammar[activeGrammar].questions.filter((q,i)=>answers[i]===q[1]).length;
  if(score>=2&&!(state.grammarCompleted||{})[activeGrammar]){state.grammarCompleted={...(state.grammarCompleted||{}),[activeGrammar]:true};changeCoins(5,'grammar');save()}
 }
 render();return;
}
if(b.id==='grammarRetry'){grammarSession=null;render();return}
if(d.go){go(d.go==='lesson'?'lesson/'+activeLang+'/'+activeTopic:d.go);return}if(d.course){activeLang=d.course;if(!state.registered)go('register');else if(!trialActive())go('trial');else go('courses');return}if(d.lang){activeLang=d.lang;render();return}if(d.topic!==undefined){if(!state.registered){go('register');return}if(!trialActive()){go('trial');return}activeTopic=Number(d.topic);session=null;go('lesson/'+activeLang+'/'+activeTopic);return}if(d.say!==undefined){if(!('speechSynthesis' in window)){alert(t('noSpeech'));return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(d.say);u.lang=d.sayLocale||languages[activeLang].tts;u.rate=.85;
 const voices=speechSynthesis.getVoices(),locale=u.lang.toLowerCase(),voice=voices.find(v=>v.lang.toLowerCase().replace('_','-')===locale)||voices.find(v=>v.lang.toLowerCase().split(/[-_]/)[0]===locale.split('-')[0]);
 if(voice)u.voice=voice;
 if(!voice&&voices.length&&locale.startsWith('kk')){alert(({kk:'Қазақша дауыс құрылғыда жоқ.',ru:'На устройстве нет казахского голоса.',en:'No Kazakh voice is installed.',ko:'카자흐어 음성이 설치되지 않았습니다.'})[state.ui]);return}
 speechSynthesis.speak(u);return}
if(b.id==='startQuiz'){startQuiz();return}if(d.answer!==undefined&&session&&!session.checked){session.selected=Number(d.answer);render();return}if(b.id==='checkQuiz'&&session){const q=session.questions[session.i];if(!session.checked){if(session.selected===null)return;session.checked=true;state.attempted++;if(q.options[session.selected]===q.row){session.score++;state.correct++}save()}else{session.i++;session.checked=false;session.selected=null;if(session.i===5){const key=activeLang+':'+activeTopic;if(session.score>=4&&!state.completed[key]){state.completed[key]=true;changeCoins(10,'lesson');session.earned=true;save()}}}render();return}

if(d.flagLevel!==undefined&&!game){const n=Number(d.flagLevel);if(Number.isInteger(n)&&flagData.levels[n]){flagLevel=n;render()}return}
if(b.id==='flagRetryArt'){flagArtStatus='idle';render();return}
if(b.id==='flagMenu'||b.id==='flagExit'){game=null;state.flagSession=null;save();render();return}
if(b.id==='startGame'){
 if(flagArtStatus!=='ready')return;
 if(state.coins<5){$('#gameError').textContent=t('notEnough');return}
 changeCoins(-5,'gameEntry');game=newFlagGame(flagLevel=game?.level??flagLevel);state.flagSession=game;save();render();return;
}
if(d.flag!==undefined&&game&&!game.finished&&!game.checked){
 const k=Number(d.flag),q=game.questions[game.i];if(!Number.isInteger(k)||!q.options[k])return;
 game.previousScore=game.score;game.selected=k;game.checked=true;if(q.options[k]===q.code)game.score++;
 state.flagSession=game;save();render();return;
}
if(b.id==='flagNext'&&game?.checked&&!game.finished){
 if(game.i===4){
  game.finished=true;flagLevel=game.level;state.flagSession=null;
  const best=state.flagBest||{};state.flagBest={...best,[game.level]:Math.max(best[game.level]??0,game.score)};
  if(game.score>=4)changeCoins(10,'gameWin');
 }else{game.i++;game.checked=false;game.selected=null;state.flagSession=game}
 save();render();return;
}
});
render();syncMenuAccess();
NewStepCloud.restore().then(async user=>{if(user){await enterAccount(user,false,true);if(NewStepCloud.isRecovery())go('register')}}).catch(()=>cloudNotice());
