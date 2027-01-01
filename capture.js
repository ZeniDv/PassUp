(()=>{
// ---------- photo store (IndexedDB Blobs) ----------
const open=()=>new Promise((ok,no)=>{const r=indexedDB.open('passup',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(mode,fn)=>{const db=await open();try{return await new Promise((ok,no)=>{const t=db.transaction('photos',mode),q=fn(t.objectStore('photos'));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=()=>no(t.error)})}finally{db.close()}};
const all_=()=>tx('readonly',s=>s.getAll()),put=p=>tx('readwrite',s=>s.put(p)),del=id=>tx('readwrite',s=>s.delete(id));
window.Photos={all:all_,put,del};
const sid=()=>{let s=load('sess',null);if(!s){s={start:Date.now(),games:[]};save('sess',s)}return s.start};
const keyOf=r=>r.sid||r.id;
const add=async(blob,key,player='')=>{try{await put({id:Date.now()+'-'+rand(1e6),sid:key,ts:Date.now(),game:'Capture Rush',player,blob});return true}catch(e){alert(e?.name==='QuotaExceededError'?'Phone storage is full. Photo was not saved.':'Photo could not be saved.');return false}};
const file=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),8000)};
const jpg=(c,q=.92)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
let urls=[];const url=b=>{const u=URL.createObjectURL(b);urls.push(u);return u};const free=()=>{urls.forEach(u=>URL.revokeObjectURL(u));urls=[]};

// ---------- store-only ZIP ----------
const CRC=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
window.makeZip=files=>{const enc=new TextEncoder(),parts=[],dir=[];let off=0;const n2=v=>[v&255,v>>>8&255],n4=v=>[...n2(v),...n2(v>>>16)];
files.forEach(([name,d])=>{const nm=enc.encode(name);let c=~0;for(const b of d)c=CRC[(c^b)&255]^(c>>>8);c=~c>>>0;const meta=[...n2(20),...n2(0),...n2(0),...n4(0),...n4(c),...n4(d.length),...n4(d.length),...n2(nm.length),...n2(0)];const head=new Uint8Array([...n4(0x04034b50),...meta]);parts.push(head,nm,d);dir.push(new Uint8Array([...n4(0x02014b50),...n2(20),...meta,...n2(0),...n2(0),...n2(0),...n4(0),...n4(off)]),nm);off+=head.length+nm.length+d.length});
const size=dir.reduce((a,x)=>a+x.length,0);return new Blob([...parts,...dir,new Uint8Array([...n4(0x06054b50),...n4(0),...n2(files.length),...n2(files.length),...n4(size),...n4(off),...n2(0)])],{type:'application/zip'})};

// ---------- collection ----------
window.photoList=async function list(key,back){free();let l;try{l=(await all_()).filter(p=>p.sid===key).sort((a,b)=>a.ts-b.ts)}catch{return view('Photos',text('Photo storage is not available in this browser.'),[['Back',back]])}
view('Session Photos',text(l.length+' photo(s)')+'<div id="ph" class="ph"></div>',[['Attach photo from phone',()=>{const f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=async()=>{try{const bm=await createImageBitmap(f.files[0]),k=Math.min(1,1600/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=bm.width*k;c.height=bm.height*k;c.getContext('2d').drawImage(bm,0,0,c.width,c.height);await add(await jpg(c),key)}catch{alert('That image could not be read.')}list(key,back)};f.click()},''],...(l.length?[['Download all (ZIP)',async()=>file(makeZip(await Promise.all(l.map(async(p,i)=>['passup-'+(i+1)+'.jpg',new Uint8Array(await p.blob.arrayBuffer())]))),'passup-photos.zip'),'']]:[]),['Back',()=>{free();back()},'']]);
const g=$('#ph');l.forEach(p=>{const i=document.createElement('img');i.alt='Captured photo';i.src=url(p.blob);i.onerror=()=>{i.alt='Broken photo'};i.onclick=()=>view(new Date(p.ts).toLocaleString(),`<img class="big-ph" src="${url(p.blob)}">`+(p.player?text(esc(p.player)):''),[['Download',()=>file(p.blob,'passup-'+p.ts+'.jpg')],['Delete from PassUp',async()=>{if(confirm('Delete this photo from PassUp?')){await del(p.id);list(key,back)}},''],['Back',()=>list(key,back),'']]);g?.append(i)})};
window.dropPhotos=async r=>{const k=keyOf(r);if(k===load('sess',{}).start||load('receipts',[]).some(x=>x.id!==r.id&&keyOf(x)===k))return;const l=(await all_()).filter(p=>p.sid===k);if(l.length&&confirm('Also delete its '+l.length+' photo(s)?'))for(const p of l)await del(p.id)};

// ---------- receipt as PNG ----------
window.exportPNG=async r=>{const W=720,lines=[];const x=document.createElement('canvas').getContext('2d');const L=(t,s=26,b='')=>{x.font=b+' '+s+'px monospace';let cur='';String(t).split(' ').forEach(w=>{const n=cur?cur+' '+w:w;if(x.measureText(n).width>W-80&&cur){lines.push([cur,s,b]);cur=w}else cur=n});lines.push([cur,s,b])};
L('PASSUP RECEIPT',40,'bold');if(r.title)L(r.title);L(r.date,22);L('- - - - - - - - - - - - - -');L('THE MVP',24);L(r.mvp||'No winner yet',48,'bold');L('- - - - - - - - - - - - - -');(r.wins||[]).forEach(([n,v])=>L(n+' ... '+v+' wins'));(r.awards||[]).forEach(([a,n])=>L(a+': '+n));L((r.games||[]).length+' games opened, '+(r.mins||0)+' min');L([...new Set(r.games||[])].join(', '),20);
let pics=[];try{pics=(await all_()).filter(p=>p.sid===keyOf(r)).slice(-6)}catch{}
const textH=lines.reduce((a,l)=>a+l[1]*1.5,0),c=document.createElement('canvas');c.width=W;c.height=Math.ceil(textH+120+Math.ceil(pics.length/3)*220);const g=c.getContext('2d');const th=document.documentElement.dataset.theme2;g.fillStyle='#fffdf5';g.fillRect(0,0,c.width,c.height);g.strokeStyle=th==='party-deck'?'#c99a2e':th==='shonen-zine'?'#000':'#F5224F';g.lineWidth=th==='party-deck'?18:12;g.strokeRect(10,10,c.width-20,c.height-20);if(th==='shonen-zine'){g.fillStyle='#0001';for(let i=30;i<c.width-20;i+=18)for(let j=30;j<c.height-20;j+=18)g.fillRect(i,j,3,3)}if(th==='playful-arcade'){g.fillStyle='#FFC857';[[50,50],[W-60,50],[50,c.height-60],[W-60,c.height-60]].forEach(([a,b])=>g.fillRect(a,b,14,14))}g.fillStyle='#111';g.textAlign='center';let y=60;lines.forEach(([t,s,b])=>{g.font=b+' '+s+'px monospace';g.fillText(t,W/2,y);y+=s*1.5});
for(let i=0;i<pics.length;i++){try{const bm=await createImageBitmap(pics[i].blob),k=Math.min(210/bm.width,210/bm.height);g.drawImage(bm,30+i%3*225+(210-bm.width*k)/2,y+Math.floor(i/3)*220+(210-bm.height*k)/2,bm.width*k,bm.height*k)}catch{}}
c.toBlob(b=>b?file(b,'passup-receipt.png'):alert('Image could not be created.'),'image/png')};

// ---------- Moving Capture Box ----------
let stream,raf,gen=0,facing='user';
const off=()=>{gen++;cancelAnimationFrame(raf);stream?.getTracks().forEach(t=>t.stop());stream=null};
const old=stop;stop=function(){off();old()};
const paint=(g,v,c)=>{const w=v.videoWidth,h=v.videoHeight,z=Math.max(c.width/w,c.height/h);g.save();if(facing==='user'){g.translate(c.width,0);g.scale(-1,1)}g.drawImage(v,(c.width-w*z)/2,(c.height-h*z)/2,w*z,h*z);g.restore()};
window.cropBox=(src,b)=>{const o=document.createElement('canvas');o.width=o.height=b.s;o.getContext('2d').drawImage(src,b.x,b.y,b.s,b.s,0,0,b.s,b.s);return o};
async function run(){stop();const mine=gen;view('Capture Box','<canvas id="cap" class="cam" width="720" height="960"></canvas><p id="msg" class="status">Starting camera…</p>',[['Switch camera',()=>{facing=facing==='user'?'environment':'user';run()},''],['Cancel',menu,'']]);
const c=$('#cap'),g=c.getContext('2d'),v=document.createElement('video');v.muted=v.playsInline=true;let s;
try{s=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:1280},height:{ideal:960}},audio:false});if(mine!==gen)return s.getTracks().forEach(t=>t.stop());stream=s;v.srcObject=s;await v.play()}catch(e){if(mine!==gen)return;off();return view('Camera problem',text(e?.name==='NotAllowedError'?'Camera permission was denied. Allow it in your browser settings.':e?.name==='NotFoundError'?'No camera was found.':'The camera could not start.'),[['Try again',run],['Back',menu,'']])}
onHide=()=>{off();view('Capture interrupted',text('The app left the screen.'),[['Try again',run],['Back',menu,'']])};awake();
const b={x:210,y:330,s:300},total=4000+rand(5000);let vx=0,vy=0,turn=0,t0=0,last=0,beepAt=0;
const frame=now=>{if(mine!==gen||!c.isConnected)return off();if(!v.videoWidth)return raf=requestAnimationFrame(frame);t0=t0||now;const dt=Math.min(.05,(now-(last||now))/1000);last=now;
if(now>turn){const mode=rand(4),a=Math.random()*6.283,sp=[60,260,520,800][mode];vx=Math.cos(a)*sp;vy=Math.sin(a)*sp;turn=now+180+rand(mode>1?350:900)}
b.x+=vx*dt;b.y+=vy*dt;if(b.x<0||b.x>c.width-b.s){vx*=-1;b.x=Math.max(0,Math.min(c.width-b.s,b.x))}if(b.y<0||b.y>c.height-b.s){vy*=-1;b.y=Math.max(0,Math.min(c.height-b.s,b.y))}
const left=total-(now-t0);paint(g,v,c);if(left<=0)return shoot(c,g,v,b);
const warn=left<1500;g.lineWidth=warn?16:8;g.strokeStyle=warn&&Math.floor(now/120)%2?'#FFD60A':'#FF2E54';g.strokeRect(b.x,b.y,b.s,b.s);$('#msg').textContent=warn?'GET IN THE BOX!':'Follow the box…';if(warn&&now>beepAt){beepAt=now+250;beep(1000,.08);buzz(30)}raf=requestAnimationFrame(frame)};
raf=requestAnimationFrame(frame)}
async function shoot(c,g,v,b){paint(g,v,c);const shot=cropBox(c,{x:Math.round(b.x),y:Math.round(b.y),s:b.s});off();beep(1400,.2);buzz(200);const blob=await jpg(shot);if(!blob)return view('Capture failed',text('Try again.'),[['Try again',run]]);const key=sid(),saved=await add(blob,key);free();
view('Captured!',`<img class="big-ph" src="${url(blob)}">`+text(saved?'Saved to this session’s photos.':'Not saved.'),[['Play again',run],['Download',()=>file(blob,'passup-capture.jpg'),''],['Session photos',()=>photoList(key,menu),''],['Back',menu,'']])}
const entry=all().find(x=>x[0]==='Dodge the Box'),dodge=entry[1];
function menu(){stop();free();view('Capture Rush',text('Use a clear space and watch your step.'),[['Dodge Box',dodge],['Moving Capture Box',run],['Session photos',()=>photoList(sid(),menu),'']])}
ART['Capture Rush']=ART['Dodge the Box'];entry[0]='Capture Rush';entry[1]=menu;entry[3]='Dodge the moving squares, or get inside the capture box before it shoots.';
const ren=a=>a.map(n=>n==='Dodge the Box'?'Capture Rush':n);cfg.fav=ren(cfg.fav||[]);save('cfg',cfg);save('recent',ren(load('recent',[])));

// ---------- backup including photos ----------
const toURL=b=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(b)});
window.backupExport=async()=>{const d=makeBackup();try{d.photos=await Promise.all((await all_()).map(async p=>({...p,blob:await toURL(p.blob)})))}catch{if(!confirm('Photos could not be read. Export without photos?'))return}file(new Blob([JSON.stringify(d)],{type:'application/json'}),'passup-backup-'+new Date().toISOString().slice(0,10)+'.json')};
window.backupImport=()=>{const f=document.createElement('input');f.type='file';f.accept='.json,application/json';f.onchange=async()=>{let d;try{d=JSON.parse(await f.files[0].text())}catch{return alert('That file cannot be read. Nothing was changed.')}if(!confirm('Restore this backup? Current players and settings will be replaced. Saved receipts and photos are kept.'))return;try{restoreBackup(d)}catch{return alert('Restore failed. Your current data was kept.')}let bad=0;const have=new Set((await all_().catch(()=>[])).map(p=>p.id));for(const p of d.photos||[]){if(have.has(p.id))continue;try{await put({...p,blob:await(await fetch(p.blob)).blob()})}catch{bad++}}if(bad)alert(bad+' photo(s) could not be restored.');location.reload()};f.click()};
home();
})();
