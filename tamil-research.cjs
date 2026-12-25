const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('app.js','utf8');const c={console,URL,$:()=>({textContent:''}),Translator:{availability:async()=> 'available',create:async()=>({translate:async t=>'தமிழ் மொழிபெயர்ப்பு '+t,measureInputUsage:async t=>t.length,inputQuota:4000})}};
vm.createContext(c);
vm.runInContext(s.slice(s.indexOf('function constitutionalArticle'),s.indexOf('async function invalidateEngine'))+'\n globalThis.ca=constitutionalArticle;globalThis.ans=exactArticleAnswer;',c);
const d=require('./fixture.cjs');
for(const n of ['12','13','14','19','21','32','35','226','368']){let h=c.ca(d,n);assert.ok(h,n);assert.ok(c.ans('explain article '+n,h,'ta-IN'),n)}
assert.doesNotMatch(c.ca(d,'12').text,/13\. Next heading/);
vm.runInContext(s.slice(s.indexOf('let tamilTranslator='),s.indexOf('function translationButton'))+'\nglobalThis.translate=translateSourceText;',c);
(async()=>{assert.match(await c.translate('[S1] Statute text.',false),/தமிழ்/);assert.ok(s.includes('site:gov.in OR site:nic.in OR site:rbi.org.in'));assert.ok(s.includes('https://scr.sci.gov.in/scrsearch/'));console.log('PASS: Tamil notes, separate provisions, translator mock, official domain query')})().catch(e=>{console.error(e);process.exitCode=1})
