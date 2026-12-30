importScripts('version.js');
const C='party-'+APP.version+'-'+APP.build,F=['./', 'index.html', 'style.css', 'content.js', 'app.js', 'more.js', 'last.js', 'gaps.js', 'up.js', 'fin.js', 'duo.js', 'lib.js', 'six.js', 'lib2.js', 'lib3.js', 'drink.js', 'tog.js', 'new.js', 'lib4.js', 'neon.js', 'neon.css', 'polish.js', 'three.js', 'fix.js', 'nine.js', 'batch1.js', 'batch1b.js', 'batch3.js', 'batch3b.js', 'batch2.js', 'batch2b.js', 'batch4.js', 'batch4b.js', 'batch5.js', 'batch5b.js', 'batch6.js', 'polish.css', 'manifest.webmanifest', 'icon.svg', '192.png', '512.png', 'version.js', 'update.js'];
// Install is all-or-nothing and waits: the running app keeps its own cache until the user approves.
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='SKIP')self.skipWaiting();if(e.data==='VERSION')e.ports[0]?.postMessage(APP.version)});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('party-')&&n!==C).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const font=e.request.url.includes('fonts.g');e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:!font}).then(r=>r||fetch(e.request).then(n=>{if(font&&n.ok)c.put(e.request,n.clone());return n}))))});
