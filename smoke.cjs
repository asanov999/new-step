// Run with: node tests/smoke.cjs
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
assert.equal(run("(()=>{state.registered=true;location.hash='#lesson/ko/2';render();return activeLang+':'+activeTopic})()"),'ko:2');
assert.equal(run("(()=>{location.hash='#quiz/ko/2';session=null;render();return $('#view').innerHTML.includes('grammar-explain')})()"),true);
assert.equal(run("(()=>{const g=newFlagGame(5);return g.questions.length===5&&g.questions.every(q=>q.options.length===4&&q.options.includes(q.code))})()"),true);
assert.equal(run("(()=>{state.coins=20;changeCoins(-5,'gameEntry');return state.coins})()"),15);
assert.equal(run("NewStepCloud.enabled"),false);
assert.equal(run("document.querySelector('body')!==null"),true);
assert.match(fs.readFileSync(path.join(__dirname,'..','nexo-companion.svg'),'utf8'),/NEXO — кибер-котёнок/);
assert.equal(run("koreanRuleForTopic.length===sets.length"),true);
console.log('Smoke checks passed');
