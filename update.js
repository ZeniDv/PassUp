(()=>{
const PRE='party:',SCHEMA=2;
const keys=()=>{const k=[];for(let i=0;i<localStorage.length;i++){const n=localStorage.key(i);if(n.startsWith(PRE))k.push(n)}return k};
// Storage schema: additive only. Nothing is removed or rewritten here.
if(!load('schema',0))save('schema',SCHEMA);
window.makeBackup=()=>{const data={};keys().forEach(k=>{try{data[k.slice(PRE.length)]=JSON.parse(localStorage.getItem(k))}catch{data[k.slice(PRE.length)]=localStorage.getItem(k)}});return{app:'PassUp',format:2,schema:SCHEMA,version:APP.version,date:new Date().toISOString(),data}};
window.restoreBackup=d=>{if(!d||typeof d!=='object')throw new Error('bad');let data;
if(d.format===2&&d.data&&Array.isArray(d.data.players))data={...d.data};
else if(Array.isArray(d.players))data={players:d.players.map(String),used:d.used||{},cfg:{...cfg,...d.cfg}};
else throw new Error('bad');
if(Array.isArray(data.receipts)){const m=new Map([...load('receipts',[]),...data.receipts].map(r=>[r.id,r]));data.receipts=[...m.values()].sort((a,b)=>b.id-a.id)}
data.schema=SCHEMA;const before=Object.fromEntries(Object.keys(data).map(k=>[k,localStorage.getItem(PRE+k)]));
try{Object.entries(data).forEach(([k,v])=>localStorage.setItem(PRE+k,JSON.stringify(v)))}catch(e){Object.entries(before).forEach(([k,v])=>v===null?localStorage.removeItem(PRE+k):localStorage.setItem(PRE+k,v));throw e}};
window.backupExport=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(makeBackup())],{type:'application/json'}));a.download='passup-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
window.backupImport=()=>{const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{let d;try{d=JSON.parse(await f.files[0].text())}catch{return alert('That file cannot be read. Nothing was changed.')}if(!confirm('Restore this backup? Current players and settings will be replaced. Saved receipts are kept.'))return;try{restoreBackup(d);location.reload()}catch{alert('Restore failed. Your current data was kept.')}};f.click()};

const modal=(html,btns)=>{const m=document.createElement('div');m.className='modal';const box=document.createElement('div');box.innerHTML=html;btns.forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{m.remove();f?.()};box.append(b)});m.append(box);document.body.append(m)};
const seen=load('seen','');
if(seen!==APP.version){if(seen||load('players',[]).length)modal(`<h2>What’s New in PassUp v${APP.version}</h2><ul>${APP.news.map(n=>'<li>'+esc(n)+'</li>').join('')}</ul>`,[['Close']]);save('seen',APP.version)}

let asked=false,later=null,bar=null;
const offer=w=>{if(!w||w===later||bar)return;const ch=new MessageChannel();const show=v=>{if(bar)return;bar=document.createElement('div');bar.className='upd';bar.innerHTML=`<b>New Update Available</b><p>PassUp ${esc(v||'')} is ready.</p>`;[['Update Now',()=>{if(!document.body.classList.contains('home')&&!confirm('Update now? The current round will end.'))return;asked=true;w.postMessage('SKIP');setTimeout(()=>{if(asked){asked=false;alert('Update did not finish. The current version still works. Close the app and open it again.')}},10000)}],['Later',()=>{later=w;bar.remove();bar=null}]].forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;bar.append(b)});document.body.append(bar)};ch.port1.onmessage=e=>show(e.data);w.postMessage('VERSION',[ch.port2]);setTimeout(()=>show(''),1500)};
const sw=navigator.serviceWorker;
if(sw){sw.addEventListener('controllerchange',()=>{if(asked){asked=false;location.reload()}});
sw.register('sw.js',{updateViaCache:'none'}).then(reg=>{if(reg.waiting&&sw.controller)offer(reg.waiting);reg.addEventListener('updatefound',()=>{const w=reg.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed'&&sw.controller)offer(w)})});document.addEventListener('visibilitychange',()=>{if(document.hidden)return;later=null;reg.update().catch(()=>{});if(reg.waiting)offer(reg.waiting)})}).catch(()=>{})}

window.repairApp=async()=>{if(!navigator.onLine)return alert('Connect to the internet first.');if(!confirm('Download the app files again? Players, settings and receipts are NOT deleted.'))return;try{const r=await fetch('version.js',{cache:'reload'});if(!r.ok)throw 0;for(const g of await navigator.serviceWorker.getRegistrations())if(g.scope===new URL('./',location.href).href)await g.unregister();for(const k of await caches.keys())if(k.startsWith('party-'))await caches.delete(k);location.reload()}catch{alert('Repair could not start. Nothing was removed.')}};
const s0=settings;settings=function(){s0();const b=document.createElement('button');b.className='util';b.textContent='Repair App Files';b.onclick=repairApp;app.querySelector('.foot')?.before(b)};
$('#settings').onclick=settings;
})();
