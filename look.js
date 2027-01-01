(()=>{
const MK='passup_mode';
const mode=()=>{try{return localStorage.getItem(MK)==='light'?'light':'dark'}catch{return'dark'}};
const setMode=m=>{try{localStorage.setItem(MK,m)}catch{}document.documentElement.dataset.mode=m};
setMode(mode());
const mb=makeBackup;window.makeBackup=()=>({...mb(),mode:mode()});
const rb=restoreBackup;window.restoreBackup=d=>{rb(d);if(d.mode==='light'||d.mode==='dark')setMode(d.mode)};
// icons: [path, colour role a=main b=accent i=ink]
const c=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0z`,box=(x,y,w,h,r=4)=>`M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${h-2*r}q0 ${r}-${r} ${r}h${2*r-w}q-${r} 0-${r}-${r}v${2*r-h}q0-${r} ${r}-${r}z`;
const S={
flame:[['M32 4c3 12 19 19 19 35a19 19 0 01-38 0c0-9 6-13 9-19 1 8 7 9 7 9s-3-15 3-25z','a'],['M32 33c2 6 9 9 9 16a9 9 0 01-18 0c0-6 6-9 9-16z','b']],
ask:[['M32 6C17 6 6 16 6 29c0 7 3 13 9 17l-3 13 13-8q3 1 7 1c15 0 26-10 26-23S47 6 32 6z','a'],['M23 23c1-13 20-12 20-1 0 8-8 8-8 13h-7c0-8 8-9 7-13-1-3-5-3-5 1zM28 39h7v7h-7z','b']],
crown:[['M6 17l14 12 12-21 12 21 14-12-6 31H12z','a'],[box(12,47,40,9,2),'b'],['M27 35l5-7 5 7-5 7z','b']],
masks:[['M4 8h34v19a17 17 0 01-34 0z','b'],['M26 22h34v19a17 17 0 01-34 0z','a'],['M33 34h7v5h-7zM47 34h7v5h-7zM34 44q9 12 19 0z','i']],
mask:[['M4 18q28-12 56 0 0 30-18 30l-10-9-10 9C4 48 4 18 4 18z','a'],['M13 27q7-6 13 2-8 6-13-2zM51 27q-7-6-13 2 8 6 13-2z','b']],
eye:[['M3 32q29-36 58 0-29 36-58 0z','b'],[c(32,32,13),'a'],[c(32,32,5),'i']],
cap:[['M8 42c0-34 44-34 44 0z','a'],['M40 39h22q2 11-12 9L8 48v-7z','b'],[c(30,16,5),'b']],
lips:[['M4 31q13-19 28-8 15-11 28 8-28 34-56 0z','a'],['M8 31q24 8 48 0-24 20-48 0z','i']],
rainbow:[['M4 50a28 28 0 0156 0h-9a19 19 0 00-38 0z','a'],['M13 50a19 19 0 0138 0h-9a10 10 0 00-20 0z','b']],
box:[['M32 4l26 14-26 14L6 18z','b'],['M6 18l26 14v28L6 46z','a'],['M58 18L32 32v28l26-14z','a']],
trophy:[['M18 6h28v18c0 20-28 20-28 0z','b'],['M18 12H7c0 15 7 17 14 17M46 12h11c0 15-7 17-14 17','a'],[box(28,38,8,12,1),'a'],[box(17,49,30,9),'a']],
books:[[box(8,8,14,48),'a'],[box(23,16,14,40),'b'],['M39 12l13-3 10 45-13 3z','a']],
bolt:[['M36 3L10 37h18l-4 24 30-38H36z','b']],
mic:[[box(21,4,22,34,11),'a'],['M12 28h6c0 18 28 18 28 0h6c0 15-9 22-17 23v5h10v6H19v-6h10v-5c-8-1-17-8-17-23z','b']],
chat:[['M4 8h42v28H24L12 47V36H4z','a'],['M30 24h30v26h-6v10L42 50H30z','b']],
cards:[['M8 14l26-7 12 44-26 7z','b'],[box(24,10,32,46),'a'],['M40 22l8 11-8 11-8-11z','i']],
cup:[['M10 10h44l-6 48H16z','b'],['M13 24h38l-4 30H17z','a'],['M38 3l8 2-6 18-6-2z','i']],
bomb:[[c(28,38,22),'i'],['M36 18l8-8 10 10-8 8z','a'],['M52 2l3 8 8 1-7 5 2 9-7-6-7 3 4-8-4-7 8 2z','b']],
target:[[c(32,32,28),'a'],[c(32,32,18),'b'],[c(32,32,8),'a']],
hand:[['M16 32V16q4-5 8 0v12V8q4-5 8 0v20V10q4-5 8 0v20V17q4-5 8 0v26c0 24-29 22-35 8L5 35q3-7 11 4z','b']],
flag:[[box(10,4,6,56,2),'i'],['M16 8h42L46 22l12 14H16z','a']],
grid:[[box(6,6,52,52,8),'b'],[c(19,19,7),'a'],[c(45,45,7),'a'],[c(32,32,7),'i']],
pen:[['M8 56l4-16 30-30 12 12-30 30z','b'],['M42 10l6-6 12 12-6 6z','a'],['M8 56l4-13 9 9z','i']],
user:[[c(32,19,14),'b'],['M7 59c0-34 50-34 50 0z','a']],
heart:[['M32 57C-6 33 7 6 22 10q8 2 10 10 2-8 10-10c15-4 28 23-10 47z','a']]};
const MAP=[[/Saboteur|Impostor|Mafia|Fake/,'mask'],[/Paranoia|Who|Know|Mind/,'ask'],[/Comedy|Charades/,'masks'],[/Most|Pinaka|King/,'crown'],[/Hot Seat/,'flame'],[/Wink|Stroop|Telepathy/,'eye'],[/Fact|Blitz/,'cap'],[/Lips/,'lips'],[/Color/,'rainbow'],[/Jar|Forbidden|Capture/,'box'],[/Henyo/,'books'],[/Bomb|Poison Grid|Clock/,'bomb'],[/Flag/,'flag'],[/Reaction|Tug|Luck|Dare Picker/,'bolt'],[/Sing|Speak|Silent/,'mic'],[/Talk|Opinion|Sync|Poison|Count/,'chat'],[/Cards|Bus|Memory/,'cards'],[/Cheers|Drink|Never/,'cup'],[/Tic|Connect/,'grid'],[/Draw/,'pen'],[/Finger|Rock/,'hand'],[/Name|Werewolf|Ballot/,'user'],[/Breath|Truth/,'heart'],[/Cup|MVP/,'trophy']];
const art=n=>{const k=(MAP.find(m=>m[0].test(n))||[0,'target'])[1],th=document.documentElement.dataset.theme2;
const P={'playful-arcade':{a:'#FF6B35',b:'#FFD23F',i:'#2b1a45',line:'#1b1030',w:3.5},'shonen-zine':{a:'#F5224F',b:'#FFFFFF',i:'#000000',line:'#000000',w:4},'party-deck':{a:'#C8102E',b:'#E8B73A',i:'#3a2408',line:'#7a5312',w:2}}[th]||{a:'#FF6B35',b:'#FFD23F',i:'#2b1a45',line:'#1b1030',w:3.5};
const paint=S[k].map(([d,r])=>`<path d="${d}" fill="${P[r]}" stroke="${P.line}" stroke-width="${P.w}" stroke-linejoin="round"/>`).join('');
const under=S[k].map(([d])=>`<path d="${d}" fill="${P.line}" stroke="${P.line}" stroke-width="${P.w+1}"/>`).join('');
const body=th==='party-deck'?`<circle cx="32" cy="32" r="39" fill="#FFF6DF" stroke="#C99A2E" stroke-width="3"/><circle cx="32" cy="32" r="34" fill="none" stroke="#C99A2E"/><g transform="translate(9 9) scale(.72)">${paint}</g>`:`<g transform="translate(${th==='shonen-zine'?'4 3':'0 4'})">${under}</g>${paint}`+(th==='playful-arcade'?'<path d="M18 22q3-7 10-9" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>':'');
return`<svg class="art" aria-hidden="true" viewBox="-9 -9 82 82">${body}</svg>`};
window.gameArt=art;
const h0=home;home=function(){h0();
app.querySelectorAll('.card').forEach(b=>{const n=b.querySelector('span')?.textContent,i=b.querySelector('.ni');if(n&&i)i.outerHTML=art(n)});
const rows=app.querySelectorAll('.chips'),cats=app.querySelector('.cats'),old=[...rows].find(r=>r!==cats&&!r.classList?.contains('cats'));if(!cats?.append||!old?.querySelectorAll)return;
old.classList.add('filters');old.hidden=true;const all_=old.querySelector('button');if(all_)all_.textContent='All Games';
const on=old.querySelector('button.on')?.textContent,f=document.createElement('button');f.className='fbtn'+(on&&on!=='All Games'?' on':'');f.textContent=on&&on!=='All Games'?on+' ▾':'Filter ▾';f.onclick=()=>{old.hidden=!old.hidden};cats.append(f);cats.after(old)};
const s0=settings;settings=function(){s0();const t=app.querySelector?.('.themes');if(!t?.before)return;const d=document.createElement('div');d.className='two modes';[['dark','🌙 Dark'],['light','☀ Light']].forEach(([m,l])=>{const b=document.createElement('button');b.textContent=l;if(mode()===m)b.className='on';b.onclick=()=>{setMode(m);settings()};d.append(b)});t.before(d)};
$('#home').onclick=home;$('#settings').onclick=settings;home();
})();
