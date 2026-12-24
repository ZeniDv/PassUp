const C='party-v14',F=['./','index.html','style.css','content.js','app.js','more.js','last.js','gaps.js','up.js','fin.js','duo.js','drink.js','manifest.webmanifest','icon.svg','192.png','512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('party-')&&n!==C).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:!e.request.url.includes('fonts.g')}).then(r=>r||fetch(e.request).then(n=>{if(e.request.url.includes('fonts.g')){const x=n.clone();caches.open(C).then(c=>c.put(e.request,x))}return n}))));
