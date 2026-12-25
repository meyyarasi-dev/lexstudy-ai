'use strict';
let catalogPromise, sourcePromise;
const getJson=async path=>{let r=await fetch(path);if(!r.ok)throw Error('Unable to load '+path);return r.json()};
function getCatalog(){return catalogPromise ||= getJson('course-index.json').catch(e=>{catalogPromise=null;throw e})}
async function builtInDocs(){
 return sourcePromise ||= getCatalog().then(async rows=>{const results=await Promise.allSettled(rows.map(r=>getJson(r.path)));return results.filter(r=>r.status==='fulfilled').map(r=>r.value)}).catch(e=>{sourcePromise=null;return []})
}
function sourceLabel(h){return h.name+(h.page?' · PDF page '+h.page:'')+(h.kind==='course'?' (2020 course material; may be outdated)':h.kind==='outline'?' (study outline, not statute)':'')}
function askLibrary(q){show('chat');$('prompt').value=q;$('prompt').focus()}
async function openCourse(row){$('courseStatus').textContent='Opening '+row.name+'…';try{let d=await getJson(row.path);let p=d.pages.find(x=>/\bSYLLABUS\b/i.test(x.text))||d.pages[0];$('noteSource').value=d.pages.map(p=>'[[Page '+p.page+']]\n'+p.text).join('\n\n');$('noteTitle').value=row.name;show('notes');$('scanTopics').click();$('courseStatus').textContent='Course ready.'}catch(e){$('courseStatus').textContent=e.message}}
async function refreshLawLibrary(local=[]){
 try{
 let rows=await getCatalog(),q=$('librarySearch').value.trim().toLowerCase(),sem=$('librarySemester').value;
 $('courseStatus').textContent=rows.length?rows.length+' course subjects · '+rows.reduce((a,b)=>a+b.readable,0)+' searchable pages.':'No course documents bundled. Import your own study materials below.';
 $('courseShelf').replaceChildren();
 for(let r of rows.filter(r=>(!sem||r.semester===Number(sem))&&(!q||(r.name+' '+r.id).toLowerCase().includes(q)))){
 let row=el('div',undefined,'library-row'), info=el('div');info.append(el('strong',r.name),el('small','Semester '+r.semester+' · '+r.id+' · PDF pages '+r.start+'–'+r.end));let actions=el('div',undefined,'library-actions');actions.append(button('Ask in chat',()=>askLibrary('Explain the important topics in '+r.name+' ('+r.id+').')),button('Topic notes',()=>openCourse(r)));row.append(info,actions);$('courseShelf').append(row)}
 if(!$('courseShelf').children.length)$('courseShelf').append(el('p','No matching course subjects.'));
 $('actShelf').replaceChildren();
 for(let a of LAW_ACTS.filter(a=>!q||(a.name+' '+a.subject).toLowerCase().includes(q))){
 let row=el('div',undefined,'library-row'),info=el('div'),indexed=local.some(d=>d.official&&d.actId===a.id);
 info.append(el('strong',a.name),el('small',a.subject+' · '+(indexed?'Full text indexed':'Official source — PDF not yet indexed')));
 let actions=el('div',undefined,'library-actions'),link=el('a','Official source');link.href=a.url;link.target='_blank';link.rel='noopener';actions.append(link);const saved=sourcePdfCopies.get(a.pdf);if(saved)actions.append(chatAnchor('Open saved PDF',saved,'chat-source-copy'));if(indexed)actions.append(button('Ask',()=>askLibrary('Explain the key provisions of '+a.name+'.')));
 else {let file=el('input');file.type='file';file.accept='.pdf,.txt';file.hidden=true;file.onchange=async()=>{if(!file.files[0])return;$('courseStatus').textContent='Indexing '+a.name+'…';try{let pages=await extract(file.files[0]);await db('readwrite',s=>s.put({id:'official-'+a.id,actId:a.id,name:a.name,pages,official:true,sourceUrl:a.pdf||a.url}));await renderDocs()}catch(e){$('courseStatus').textContent=e.message}};actions.append(button('Add full PDF',()=>file.click()),file)}row.append(info,actions);$('actShelf').append(row)
 }
 }catch(e){$('courseStatus').textContent=e.message}
}
$('librarySearch').oninput=()=>docs().then(refreshLawLibrary);
$('librarySemester').onchange=()=>docs().then(refreshLawLibrary);
