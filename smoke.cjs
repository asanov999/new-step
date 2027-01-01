// Run with: node smoke.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const elements=new Map(),store=new Map(),events={};
function element(){return {innerHTML:'',textContent:'',value:'',options:[],dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},addEventListener(){},querySelector(){return element()},remove(){},style:{setProperty(){}},focus(){}}}
const document={hidden:false,documentElement:{lang:''},body:element(),querySelector(s){if(!elements.has(s))elements.set(s,element());return elements.get(s)},querySelectorAll(){return []},addEventListener(n,f){events[n]=f},createElement:element};document.body.appendChild=()=>{};
const ctx={document,location:{hash:'#words',search:'',pathname:'/new-step/',origin:'https://example.org'},history:{replaceState(){}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},matchMedia:()=>({matches:false,addEventListener(){}}),setTimeout,clearTimeout,Intl,Date,Math,URLSearchParams,console,fetch:async()=>({ok:true,json:async()=>[]}),addEventListener(){}};ctx.window=ctx;vm.createContext(ctx);
for(const f of ['newstep-cloud-config.js','newstep-cloud.js','korean-grammar.js','app.js','assistant.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);
assert.equal(run("normalizeSearch('  ЁЛКА  ')"),'елка');
assert.equal(run("(()=>{indexPair('ko','바다','теңізге',1);return dictionaryMatches('바다')[0].translation})()"),'теңіз');
assert.equal(run("(()=>{indexPair('en','a big cup','жанан');return dictionaryMatches('a big cup')[0].translation})()"),'үлкен кесе');
assert.equal(run("(()=>{state.registered=true;state.completed['ko:1']=true;location.hash='#lesson/ko/2';render();return activeLang+':'+activeTopic})()"),'ko:2');
assert.equal(run("(()=>{location.hash='#quiz/ko/2';session=null;render();return $('#view').innerHTML.includes('grammar-explain')})()"),true);
assert.equal(run("(()=>{const g=newFlagGame(5);return g.questions.length===5&&g.questions.every(q=>q.options.length===4&&q.options.includes(q.code))})()"),true);
assert.equal(run("(()=>{state.coins=20;changeCoins(-5,'gameEntry');return state.coins})()"),15);
assert.equal(run("NewStepCloud.enabled"),false);
assert.equal(run("document.querySelector('body')!==null"),true);
assert.match(fs.readFileSync(path.join(__dirname,'nexo-companion.svg'),'utf8'),/NEXO — кибер-котёнок/);
assert.equal(run("ruleMap.length===12&&examples.length===sets.length"),true);
console.log('Smoke checks passed');

for(const ui of ['kk','ru','ko','en']){
 run("state.ui='"+ui+"';state.trialStartedAt=Date.now()");
 for(const page of ['home','courses','progress','class','profile','practice','favorites','review','words','game','register','grammar-14']){
 const html=run("location.hash='#"+page+"';render();$('#view').innerHTML");assert.ok(html&&!html.includes('undefined'),page);
 }
 for(const lang of ['en','ru','ko'])for(let i=0;i<18;i++){
 const path=lang+'/'+i;
 run("state.completed['"+lang+":"+i+"']=true;location.hash='#lesson/"+path+"';render()");
 assert.ok(run("$('#view').innerHTML.includes('startQuiz')"),path);
 run("location.hash='#practice/"+path+"';render();drill('build');for(const word of task.answer.split(' '))perform('word'+task.words.findIndex((v,i)=>v===word&&!task.chosen.includes(i)));perform('check')");
 assert.ok(run("task.note.startsWith('✓')"));
 run("drill('listen');perform('pick'+task.options.indexOf(task.p[2]))");assert.ok(run("task.note.startsWith('✓')"));
 run("drill('match');for(let i=0;i<5;i++)task.tiles.forEach((v,j)=>{if(v.i===i)perform('tile'+j)})");assert.ok(run('task.done'));
 }
}
assert.ok(run("state.completed={};!unlocked('en',1)&&unlocked('en',0)"));
assert.ok(run("state.trialStartedAt=Date.now()-8*86400000;activeTopic=12;!trialActive()"));
assert.ok(run("activeTopic=0;trialActive()"));
console.log('216 localized lesson checks and practice checks passed');
