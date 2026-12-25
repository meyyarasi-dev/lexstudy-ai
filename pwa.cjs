const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.equal(manifest.display,'standalone');assert.equal(manifest.start_url,'/');assert.equal(manifest.scope,'/');
for(const icon of manifest.icons){
 const data=fs.readFileSync('.'+icon.src);
 const [w,h]=icon.sizes.split('x').map(Number);
 assert.equal(data.readUInt32BE(16),w);assert.equal(data.readUInt32BE(20),h);
}
const html=fs.readFileSync('index.html','utf8');
assert.match(html,/<link rel="manifest" href="\/manifest.webmanifest" crossorigin="use-credentials">/);
assert.match(html,/id="installApp"/);
const nodes={},events={},state={matches:false,addEventListener(){}};
function element(id){return nodes[id]??=( {hidden:false,open:false,addEventListener(type,fn){this[type]=fn},showModal(){this.open=true},close(){this.open=false}} )}
let registered='';
const context={document:{getElementById:element},window:{matchMedia:()=>state,addEventListener:(type,fn)=>events[type]=fn,isSecureContext:true},navigator:{userAgent:'Android Chrome',serviceWorker:{register:async(path)=>{registered=path}}}};
vm.runInNewContext(fs.readFileSync('install.js','utf8'),context);
(async()=>{
 assert.equal(registered,'/sw.js');
 await nodes.installApp.click();assert.ok(nodes.installHelp.open);assert.match(nodes.installInstructions.textContent,/Chrome/);
 nodes.installDone.click();assert.equal(nodes.installHelp.open,false);
 let promptCalled=false;
 events.beforeinstallprompt({preventDefault(){},prompt:async()=>{promptCalled=true},userChoice:Promise.resolve({outcome:'accepted'})});
 await nodes.installApp.click();assert.equal(promptCalled,true);
 events.appinstalled();assert.equal(nodes.installApp.hidden,true);
 const source=fs.readFileSync('sw.js','utf8');assert.ok(!/caches\.|cache\.put|cache\.match/.test(source));
 console.log('PASS: PWA manifest, icon dimensions, install prompt, help fallback, network-only worker');
})().catch(e=>{console.error(e);process.exitCode=1});
