const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('app.js','utf8'),c={};
vm.createContext(c);
vm.runInContext(s.slice(s.indexOf('function chatLanguageRequest'),s.indexOf('function tamilFallback'))+'\nglobalThis.req=chatLanguageRequest;',c);
const prev=[{role:'user',content:'Article 12 na enna'},{role:'assistant',content:'தமிழில் பதில்'}];
for(const [q,lang,normalized] of [
 ['Article 12 na enna','ta-IN','article 12'],
 ['article 12 pathi sollu pa','ta-IN','article 12'],
 ['அரசியலமைப்பின் உறுப்பு 12 என்ன?','ta-IN','article 12'],
 ['What is Article 12?','en-IN'],
 ['Explain Tamil Nadu Rent Control Act','en-IN'],
 ['explain article 32 in tamil','ta-IN','article 32'],
 ['article 32 in english','en-IN','article 32'],
 ['Section 10 contract act','en-IN'],
 ['வணக்கம்','ta-IN'],
 ['tamila','ta-IN','article 12'],
 ['English la sollu','en-IN','article 12'],
 ['தமிழில் சொல்லுங்கள்','ta-IN','article 12'],
 ['தமிழ்','ta-IN','article 12']
]){const r=c.req(q,prev);assert.equal(r.lang,lang,q);if(normalized)assert.equal(r.q,normalized,q)}
vm.runInContext(s.slice(s.indexOf('function constitutionalArticle'),s.indexOf('async function invalidateEngine'))+'\nglobalThis.ca=constitutionalArticle;globalThis.ans=exactArticleAnswer;',c);
const d=require('./fixture.cjs');
for(const n of ['12','13','14','19','21','32','35','226','368']){
 const h=c.ca(d,n);assert.ok(h,n);
 assert.match(c.ans('article '+n,h,'ta-IN'),/[\u0B80-\u0BFF]/,n);
 assert.doesNotMatch(c.ans('article '+n,h,'en-IN'),/[\u0B80-\u0BFF]/,n);
}
console.log('PASS: automatic English, Tamil and Tanglish switching, language follow-ups, bilingual article notes');
