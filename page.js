// Shared by the guide, privacy and 404 pages: header menu, icons, store buttons and background lines.
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const playIcon='<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M1 1 14 13 1 25Z" fill="#44baff"/><path d="M1 1Q2 0 4 1L19 10 14 14Z" fill="#39d475"/><path d="M1 25Q2 26 4 25L19 16 14 12Z" fill="#ff4958"/><path d="M14 13 18 9.4 23 12Q25 13 23 14L18 16.7Z" fill="#ffcd38"/></svg>'
all('[data-store]').forEach(a=>a.innerHTML=playIcon+'<span><span class="long">Get it on </span>Google Play</span>')
const waves=$('.waves')
if(waves)waves.innerHTML=Array.from({length:31},(_,i)=>'<path d="M 315 '+(710+i*2)+' C 740 '+(550-i*9)+' 1030 '+(840-i*12)+' 1500 '+(75-i*6)+'" stroke="#a689ea" stroke-opacity=".23" stroke-width=".95" fill="none"/>').join('')
const toggle=$('.mobile'),nav=$('nav')
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);toggle.innerHTML=open?icons.x:icons.menu}
if(toggle){
 toggle.onclick=e=>{e.stopPropagation();menu(!nav.classList.contains('open'))}
 document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
}
all('[data-i]').forEach(el=>el.innerHTML=icons[el.dataset.i]||'')
