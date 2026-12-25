const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const a=fs.readFileSync('app.js','utf8');const constitution=require('./fixture.cjs');
const els={};const $=id=>els[id]||=( {textContent:'',value:'',disabled:false} );
let retryCount=0,unloads=0;const good={chat:{completions:{create:async()=>({choices:[{message:{content:'Recovered'}}]})}}};const disposed={chat:{completions:{create:async()=>{throw Error('Object has already been disposed')}}},unload:async()=>{unloads++;throw Error('Already disposed')}};
const context={console:{warn(){}},$,cacheStatus(){},status(){},engine:disposed,modelId:'cached-model',startAI:async opts=>{assert.equal(opts.allowDownload,false);assert.equal(opts.internal,true);retryCount++;context.engine=good;return true}};
vm.createContext(context);vm.runInContext(a.slice(a.indexOf('function constitutionalArticle'),a.indexOf("$('composer').onsubmit"))+'\nglobalThis.run=runModel;globalThis.article=constitutionalArticle;globalThis.answer=exactArticleAnswer;globalThis.fallback=sourceFallback;',context);
(async()=>{
 const h=context.article(constitution,'32');assert.equal(h.page,50);assert.match(h.text,/Supreme Court/);assert.match(context.answer('explain article 32',h,'en-IN'),/Fundamental Rights/);assert.match(context.answer('explain article 32',h,'ta-IN'),/அடிப்படை உரிமைகள்/);assert.equal(context.answer('compare article 32 and 226',h,'en-IN'),null);
 for(const n of ['14','21','226'])assert.ok(context.article(constitution,n),n);
 assert.equal(await context.run([{role:'user',content:'test'}]),'Recovered');assert.equal(retryCount,1);assert.equal(unloads,1);
 context.engine=disposed;context.startAI=async()=>false;await assert.rejects(()=>context.run([]),/disposed/);assert.equal(context.engine,null);assert.match(context.fallback([h],h.text,'AI interrupted'),/Supreme Court/);
 console.log('PASS: Article 32 source, English/Tamil explanation, additional article lookup, disposed recovery, no redownload, fallback');
})().catch(e=>{console.error(e);process.exitCode=1});
