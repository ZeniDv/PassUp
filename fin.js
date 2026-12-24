const NICK=['Kapitan','Bida','Tita Vibes','Lodi','Bes','Chikadora','Pogi','Marites','Sleepy','Kulit','Boss','Sisiw','Tambay','Ninja','Bunso','Mayor','Idol','Siomai','Pandesal','Tsismis'];
let auto=load('auto',[]);const fresh=()=>pick(NICK.filter(n=>!P.includes(n))||NICK);
const nick=i=>{const n=fresh(),old=P[i];P[i]=n;auto=auto.filter(x=>x!==old).concat(n);save('auto',auto);save('players',P)};
fill=function(n){while(P.length<n){P.push('');nick(P.length-1)}};
function reshuffle(){P.forEach((p,i)=>{if(auto.includes(p))nick(i)})}
const prevPlayers=players;players=function(){prevPlayers();app.querySelectorAll('[data-x]').forEach(b=>{const r=document.createElement('button');r.textContent='Reroll name';r.onclick=()=>{nick(+b.dataset.x);players()};b.after?.(r)});const t=document.createElement('button');t.textContent='Shuffle turn order';t.onclick=()=>{P=mix(P);save('players',P);players()};app.append(t)};
$('#players').onclick=players;

const PACKS={'Everyday':'Toothbrush|Charger|Electric fan|Remote|Sandok|Timba','Pinoy Kanto Food':'Isaw|Fishball|Kwek-kwek|Betamax|Taho|Sorbetes','OPM and Anime':'Videoke|Harana|Gitara|Ninja|Cosplay|Konsyerto','Barkada':'Ambagan|Drawing lang|Seen zone|Libre|Inuman session|Group chat','Spicy':'Kilig|Ligawan|Ex|Holding hands|First kiss|Selos'};
const userPacks=()=>cfg.packs||{};
function packs(){view('Word packs',text('Turned-on packs are mixed into Pinoy Henyo.')+'<input id="pn" placeholder="New pack name"><textarea id="pw" placeholder="Words, separated by commas"></textarea>',[['Save custom pack',()=>{const n=$('#pn').value.trim(),w=$('#pw').value.split(',').map(x=>x.trim()).filter(Boolean);if(!n||!w.length)return alert('Add a name and words.');cfg.packs={...userPacks(),[n]:w.join('|')};save('cfg',cfg);packs()},''],...Object.keys({...PACKS,...userPacks()}).map(n=>{const on=(cfg.on||[]).includes(n);return[n+(on?' ✓':''),()=>{cfg.on=on?cfg.on.filter(x=>x!==n):[...(cfg.on||[]),n];save('cfg',cfg);packs()},on?'on':'']})]);}
const basePinoy=[...DECKS.pinoy];const mixPacks=()=>{const a={...PACKS,...userPacks()};DECKS.pinoy=[...new Set([...basePinoy,...(cfg.on||[]).flatMap(n=>a[n]?a[n].split('|'):[])])]};

const IC={Daily:'🏠',School:'🏫',Sports:'🏀',Characters:'🎭',All:'✨',NICE:'💐',FUNNY:'😂',MEAN:'😈',NASTY:'🌶️',General:'🧩',Filipino:'🇵🇭',Food:'🍜',Movies:'🎬',Anime:'⚔️',Music:'🎵',Random:'🎲',Custom:'✏️'};
const prevView=view;view=function(t,h,b=[]){prevView(t,h,b.map(([l,f,c])=>[IC[l.split(' ')[0]]&&l.length<28?IC[l.split(' ')[0]]+' '+l:l,f,c]))};

function flip(done){view('Flipping','<p class="big" id="coin">●</p>',[['Skip',()=>{stop();done()},'']]);let i=0;(function turn(){const c=$('#coin');c.textContent=i%2?'TAILS':'HEADS';c.style.transform=`rotateX(${i*180}deg)`;beep(i>13?80:400+i*30,.08);buzz(20);if(++i>17){stop();timers.push(setTimeout(done,500));return}timers.push(setTimeout(turn,60+i*i*.7))})()}
function friend(){view('Friend question',text('Pick a level.'),cats('friend',['NICE','MEAN','NASTY']).map(([c,k])=>[c,()=>{const p=pick(P),q=draw(k);pass(p,()=>view('Read silently',text(esc(q))+text('Say a friend’s name out loud.'),[['Flip the coin',()=>flip(()=>{const h=rand(2);view(h?'Heads':'Tails',h?big(q):text('The question stays secret.'),[['Next',friend]])})]]))}]))}
all().find(g=>g[0]==='Friend Question')[1]=friend;

const wide=on=>document.body.classList.toggle('wide',on);
const prevGuess=guess;guess=function(n,d){mixPacks();prevGuess(n,d);const b=document.createElement('button');b.textContent='Landscape view: '+(cfg.wide?'on':'off');b.onclick=()=>{cfg.wide=!cfg.wide;save('cfg',cfg);guess(n,d)};app.append(b)};
const prevStop=stop;stop=function(){prevStop()};
new MutationObserver(()=>wide(!!(cfg.wide&&$('#t')&&app.querySelector('.big')))).observe(app,{childList:true});

const prevMafia=mafia;function mafiaSetup(){const max=Math.max(1,Math.floor((P.length-1)/2)),o=cfg.maf||(cfg.maf={n:0,know:true});const n=Math.min(o.n||(P.length>=12?3:P.length>=8?2:1),max);const set=(k,v)=>()=>{o[k]=v;save('cfg',cfg);mafiaSetup()};view('Mafia setup',text(n+' Mafia, maximum '+max+(n===max&&n>1?'. Very hard for the town.':'')),[['− Mafia',set('n',Math.max(1,n-1)),''],['+ Mafia',set('n',Math.min(max,n+1)),''],['Mafia know each other: '+(o.know?'yes':'no'),set('know',!o.know),''],['Deal roles',()=>{cfg.mk=n;mafia()}]])}
all().find(g=>g[0]==='Mafia')[1]=mafiaSetup;

function mvp(){const s=load('night',{}),top=Object.entries(s).sort((a,b)=>b[1]-a[1]);view('Tonight’s MVP',top.length?big('👑 '+top[0][0])+top.map(([n,v])=>text(esc(n)+': '+v+' wins')).join('')+text('PassUp · screenshot this for the GC'):text('Tap a winner to start the tally.'),[...P.map(p=>['+1 '+p,()=>{s[p]=(s[p]||0)+1;save('night',s);mvp()},'']),['New night',()=>{save('night',{});mvp()},'']])}

let current=null;const prevHowto=howto;howto=function(n,h,g){prevHowto(n,h,()=>{reshuffle();current={n,g};g()})};
const prevHome=home;home=function(){prevHome();[['🏆 MVP card',mvp],['📚 Word packs',packs],...(current?[['▶ Resume '+current.n+' (restarts round)',current.g]]:[])].forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;app.append(b)})};
$('#home').onclick=home;home();

const prevSettings=settings;settings=function(){prevSettings();const b=document.createElement('button');b.textContent='Install app';b.onclick=install;app.append(b);app.insertAdjacentHTML('beforeend','<p class="credit">made by ZeniDV (Davenci)</p>')};
$('#settings').onclick=settings;

const homeNoBar=home;home=function(){homeNoBar();const bar=document.createElement('div');bar.className='quick';const add=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{beep();f()};bar.append(b)};add('Random game',()=>{const l=all().filter(g=>F[flt](g)&&g[2]<=P.length);l.length?launch(pick(l)):players()});const last=all().find(g=>g[0]===load('recent',[])[0]);if(last)add('Play last',()=>launch(last));app.append(bar)};
$('#home').onclick=home;home();
