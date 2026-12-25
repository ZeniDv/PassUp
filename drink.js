if(cfg.drink===undefined)cfg.drink=true;
const tally=(a,n)=>{const s=load('awards',{});s[a]=s[a]||{};s[a][n]=(s[a][n]||0)+1;save('awards',s)};
const pen=()=>cfg.drink?'Take one small sip. Water or juice is fine, and skipping is okay.':'1 penalty point. No drinking.';
let pts={};
const toggle=back=>['Mode: '+(cfg.drink?'sips':'points only'),()=>{cfg.drink=!cfg.drink;save('cfg',cfg);back()},''];
function scorer(back){if(cfg.drink)return back();view('Who gets the point?',text(Object.entries(pts).map(([n,x])=>esc(n)+': '+x).join('<br>')),[...P.map(p=>[p,()=>{pts[p]=(pts[p]||0)+1;back()},'']),['Nobody / skip',back]])}
const SUIT=['♠','♥','♦','♣'],RANK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const newDeck=()=>mix(SUIT.flatMap(s=>RANK.map((r,v)=>({s,r,v}))));
const card=c=>`<p class="big" style="color:${'♥♦'.includes(c.s)?'#e11d48':'inherit'}">${c.r}${c.s}</p>`;
const KC=['Waterfall: 5-second group toast, one small sip at most.','You: pick a player for the penalty.','Me: you get the penalty.','Floor: last to touch the floor gets the penalty.','Guys: penalty, or everyone does a dance move.','Girls: penalty, or everyone strikes a pose.','Heaven: last to raise a hand gets the penalty.','Mate: pick a partner who shares your penalties.','Rhyme: say a word, others rhyme. First to fail gets the penalty.','Categories: name items in turn. First to fail gets the penalty.','Make a rule that lasts until the next Jack.','Questions: answer only with questions. First to fail gets the penalty.','King: add a toast. The 4th King gives a light dare, no mixed cup.'];
function kings(){const rules=cfg.kc||KC;let s=load('kc',null);if(!s||!s.d.length)s={d:newDeck(),k:0,t:0};
view('King’s Cup',text(s.d.length+' cards left. '+esc(P[s.t%P.length])+' draws.'),[['Draw',()=>{const c=s.d.pop(),who=P[s.t++%P.length];if(c.r==='K')s.k++;save('kc',s);view(esc(who),card(c)+text(c.r==='K'&&s.k===4?'4th King: the group gives you one light dare. Skipping is fine.':esc(rules[c.v]))+text('Penalty: '+pen()),[['Next',()=>scorer(kings)]])}],['Edit rules',edit,''],['New deck',()=>{save('kc',null);kings()},''],toggle(kings)])}
function edit(){view('Edit rules',(cfg.kc||KC).map((r,i)=>`<label>${RANK[i]}<textarea data-r="${i}" rows="2">${esc(r)}</textarea></label>`).join(''),[['Save',()=>{cfg.kc=KC.map((d,i)=>app.querySelectorAll('[data-r]')[i]?.value.trim()||d);save('cfg',cfg);kings()}],['Restore classic',()=>{delete cfg.kc;save('cfg',cfg);kings()},'']])}
const more2=(k,v)=>DECKS[k]=[...new Set([...(DECKS[k]||[]),...v.split('|')])];
more2('nhie','been late to class|replied “otw” while still at home|slept during a lecture|forgotten a friend’s birthday|waved back at someone who was not waving at me|pretended to know a song|sent a message to the wrong chat|cried over a movie|eaten food that fell|ghosted a group chat|lied about being busy|sung loudly in the bathroom|borrowed something and never returned it|gotten lost in a mall|laughed at the wrong moment|stalked my own old posts|skipped a shower before class|faked a phone call to escape|copied homework|fallen asleep on a jeep');
more2('nhieS','had a crush on a friend|sent a risky late-night message|stalked a crush for an hour|gone back to an ex|had two talking stages at once|flirted to get a favor|rehearsed a confession|been kilig over one emoji|liked an old photo by accident|been jealous without the right to be|posted a story for one viewer|pretended not to care|replied slowly on purpose|had a secret crush in this group’s school|asked a friend to check on a crush');
more2('drinkif','you are wearing black|you were the last to arrive|your battery is below 30%|you have an unread message|you skipped a meal today|you own more than two tumblers|you said “wait lang” today|your phone screen is cracked|you have siblings|you took a selfie today|you are the group photographer|you still owe someone money for food|you have glasses|you sang today|you were born in the first half of the year|you replied to no one today|you are wearing slippers|your name has more than six letters');
more('nhie',DECKS['nhie c'].join('|'));more('nhieS',DECKS['nhie s'].join('|'));
function prompts(title,k,lead){const q=draw(k);view(title,big(lead+q)+text((title==='Drink If...'?'If this is you: ':'If you have: ')+pen()),[['Next',()=>scorer(()=>prompts(title,k,lead))],['Skip',()=>prompts(title,k,lead),''],toggle(()=>prompts(title,k,lead))])}
const never=()=>prompts('Never Have I Ever',cfg.spicy?'nhieS':'nhie','Never have I ever ');
const drinkIf=()=>prompts('Drink If...','drinkif','Drink if ');
function bus(t=0){const who=P[t%P.length],d=newDeck(),h=[];
const ask=()=>{const n=h.length,q=['Red or black?','Higher or lower?','Inside or outside?','Which suit?'][n],o=[['Red','Black'],['Higher','Lower'],['Inside','Outside'],SUIT][n];
view(esc(who),`<h2>${q}</h2>`+(h.length?text('Your cards: '+h.map(c=>c.r+c.s).join('  ')):''),o.map(x=>[x,()=>{const c=d.pop();let ok;if(n===0)ok=x===('♥♦'.includes(c.s)?'Red':'Black');else if(n===1)ok=x==='Higher'?c.v>h[0].v:c.v<h[0].v;else if(n===2){const[a,b]=[h[0].v,h[1].v].sort((m,k)=>m-k);ok=x==='Inside'?c.v>a&&c.v<b:c.v<a||c.v>b}else ok=x===c.s;h.push(c);view(ok?'Correct':'Wrong',card(c)+(ok?'':text(pen())),ok&&n<3?[['Keep riding',ask]]:[[ok?'You got off the bus! Next player':'Next player',()=>ok?bus(t+1):scorer(()=>bus(t+1))]])},'']))};ask()}
function clock(){view('Shot Clock',text('A countdown for group rounds. It is not a drinking race.'),[5,10,30,60].map(s=>[s+' seconds',()=>timed(s,'Go','',[['Stop',clock]],()=>view('Time',big('Time is up'),[['Again',clock]]))]))}
const AGE=' Alcohol is for 18+ only. Water or juice always counts, and anyone can skip.';
GAMES['Drinking & Inuman']=[...(GAMES['Drinking & Inuman']||[]).filter(g=>['Cheers Roulette','Walwal Cards'].includes(g[0])),['King’s Cup',kings,2,'Take turns drawing from 52 cards and follow the rule.'+AGE],['Never Have I Ever',never,2,'Read the line. Anyone who has done it takes the penalty.'+AGE],['Drink If...',drinkIf,2,'Read the callout. Whoever matches takes the penalty.'+AGE],['Ride the Bus',bus.bind(null,0),2,'Guess color, higher or lower, inside or outside, then suit. Equal cards count as wrong.'+AGE],['Shot Clock',clock,0,'Pick a countdown for any group round.']];
HUE.push('#d97706');F['No drinking']=g=>!GAMES['Drinking & Inuman'].includes(g);
const I=(c,p)=>[c,`<path d="${p}"/>`];
ART['King’s Cup']=I('#ffd60a','M2 7l5 4 5-8 5 8 5-4-2 10H4zM4 19h16v3H4z');
ART['Never Have I Ever']=I('#f97316','M7 12V4h3v7h1V2h3v9h1V4h3v11l-3 7H9l-6-8 2-2z');
ART['Drink If...']=I('#80ed99','M4 3h13l-1 4h4v8h-5l-1 6H6zM16 9v4h2V9z');
ART['Ride the Bus']=I('#4cc9f0','M4 3h16v15h-2v3h-3v-3H9v3H6v-3H4zM6 6v5h12V6z');
ART['Shot Clock']=I('#ff6b7d','M9 1h6v3H9zM12 5a9 9 0 110 18 9 9 0 010-18zm-1 4v6h6v-2h-4V9z');
Object.assign(IC,{Everyday:'🧺',Places:'📍',Jobs:'💼',Clothing:'👕',Chores:'🧹',Transportation:'🚌',Emotions:'😊',Awkward:'😬',Relationships:'💘',Health:'🩺',Celebrations:'🎉',Hobbies:'🎨',Social:'📱',Apps:'📲',Animals:'🐾',Weather:'⛅',Travel:'✈️',Fantasy:'🐉',Childhood:'🪁',Friendship:'🤝',Celebrities:'⭐',Cartoon:'📺',Athletes:'🏅',Musicians:'🎤',Historical:'📜',Fictional:'📖'});
const prevMvp=mvp;mvp=function(){prevMvp();Object.entries(load('awards',{})).forEach(([a,s])=>{const top=Object.entries(s).sort((x,y)=>y[1]-x[1])[0];app.insertAdjacentHTML('beforeend',`<h2>${a}</h2>`+text(esc(top[0])+' ('+top[1]+')'))})};
home();
