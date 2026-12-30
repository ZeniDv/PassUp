(()=>{
// ---------- install state ----------
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('appinstalled',()=>{save('installed',true);installer=null;paint()});
addEventListener('beforeinstallprompt',()=>{save('installed',false);setTimeout(paint,0)});
function paint(){const b=app.querySelector?.('.install');if(!b)return;const done=standalone()||(load('installed',false)&&!installer);b.disabled=done;b.textContent=done?'✓ Already Installed':installer?'Install App':'How to Install'}
install=function(){if(standalone())return;if(installer){const p=installer;installer=null;p.prompt();p.userChoice?.finally(paint);return}alert('This browser is not offering one-tap install right now. In Chrome on Android, open the ⋮ menu and choose “Add to Home screen” or “Install app”. If PassUp is already there, open it from your home screen.')};
const s0=settings;settings=function(){s0();paint();const b=document.createElement('button');b.className='util';b.textContent='Show all game instructions again';b.onclick=()=>{save('nohelp',[]);alert('Instructions will show again.')};app.querySelector('.foot')?.before(b)};
$('#settings').onclick=settings;
// ---------- Android Back button ----------
const arm=()=>{try{if(!history.state?.pu)history.pushState({pu:1},'')}catch{}};
const v0=view;view=function(t,h,b){v0(t,h,b);if(t)arm()};
addEventListener('popstate',()=>{const m=document.querySelector('.modal');if(m){m.remove();if(!document.body.classList.contains('home'))arm();return}if(document.body.classList.contains('home'))return;if(document.body.classList.contains('settings')||confirm('Leave this screen? The current round will end.'))home();else arm()});
})();
