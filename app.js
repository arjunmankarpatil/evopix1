const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const playIcon='<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M1 1 14 13 1 25Z" fill="#44baff"/><path d="M1 1Q2 0 4 1L19 10 14 14Z" fill="#39d475"/><path d="M1 25Q2 26 4 25L19 16 14 12Z" fill="#ff4958"/><path d="M14 13 18 9.4 23 12Q25 13 23 14L18 16.7Z" fill="#ffcd38"/></svg>'
all('[data-store]').forEach(a=>a.innerHTML=playIcon+'<span><span class="long">Get it on </span>Google Play</span>')
$('.waves').innerHTML=Array.from({length:31},(_,i)=>'<path d="M 315 '+(710+i*2)+' C 740 '+(550-i*9)+' 1030 '+(840-i*12)+' 1500 '+(75-i*6)+'" stroke="#a689ea" stroke-opacity=".23" stroke-width=".95" fill="none"/>').join('')
const slides=[['workspace','Editor and layers'],['templates','Templates'],['curves','Colour correction'],['advanced','Advanced tools'],['new-project','New project'],['export','Export options']]
let n=0
const gallery=$('#gallery'),manual=$('#manual'),demo=$('#demo')
function show(i){
 n=(i+slides.length)%slides.length
 const [id,label]=slides[n]
 $('#screen').src=id+'.webp'
 $('#screen').alt=label
 $('.large').innerHTML=$('.display').innerHTML.replace('id="screen"','').split('<span')[0]
 $('#caption').textContent=label
 all('#dots button').forEach((b,j)=>b.setAttribute('aria-current',j===n))
}
slides.forEach(([id,label],i)=>{const b=document.createElement('button');b.setAttribute('aria-label',label);b.onclick=()=>show(i);$('#dots').append(b)})
show(0)
all('[data-dir]').forEach(b=>b.onclick=()=>show(n+Number(b.dataset.dir)))
document.addEventListener('keydown',e=>{if(!manual.open&&(gallery.open||(!document.querySelector('dialog[open]')&&$('.hero').getBoundingClientRect().bottom>0))&&['ArrowLeft','ArrowRight'].includes(e.key))show(n+(e.key==='ArrowRight'?1:-1))})
let swiped=false
for(const el of [$('.display'),$('.large')]){
 let x
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;swiped=false},{passive:true})
 el.addEventListener('touchend',e=>{if(manual.open)return;let d=e.changedTouches[0].clientX-x;if(Math.abs(d)>42){show(n+(d<0?1:-1));swiped=true;setTimeout(()=>swiped=false,400)}})
}
const lanes=[['layers|Layers','pen-tool|Pen tool','palette|Colour grading','wand-sparkles|Object removal','type|Typography','crop|Crop & resize','blend|Blend modes','sliders-horizontal|RGB curves','eraser|Retouching'],['file-image|PSD import','camera|RAW editing','images|Carousels','wifi-off|Offline editing','scan-face|Passport photos','file-text|Multi-page PDFs','square-stack|Layer masks','swatch-book|Custom LUTs','aperture|Sky replacement']]
lanes.forEach((list,j)=>{
 const lane=document.createElement('div');lane.className='lane'
 const run=document.createElement('div');run.className='run'
 run.innerHTML=list.map((s,i)=>{let [icon,title]=s.split('|');return '<span style="--c:'+['#7842ef','#287aff','#ef598e','#ef8329','#009e86','#864add'][(i+2*j)%6]+'">'+(icons[icon]||icons.layers)+title+'</span>'}).join('')
 for(let k=0;k<3;k++){const copy=run.cloneNode(true);if(k)copy.setAttribute('aria-hidden','true');lane.append(copy)}
 $('.ribbons').append(lane)
})
;[['workspace','Design with layers','Combine editable text, photos and shapes. Hide part of a layer with a mask or blend two shots together.',3],['curves','Grade a photo','Balance shadows and highlights, adjust skin tones with colour wheels and save a look for your next shot.',7],['pdf','Create a multi-page PDF','Choose photos from your gallery or photograph each page with your camera. Combine them into one PDF.',15],['advanced','Retouch a portrait','Repair small marks, remove distractions or replace a background. Keep the original layer for comparison.',6],['passport','Prepare a print sheet','Arrange passport photos on a page, turn notes into a PDF or size a carousel for Instagram.',9],['export','Export your work','Choose an image format and size for sharing, or save a project copy to keep editing later.',10]].forEach(([id,title,desc,index])=>{
 const b=document.createElement('button');b.className='card';b.innerHTML='<img style="aspect-ratio:1536/698" loading="lazy" alt="" src="'+id+'.webp"><div><h3>'+title+'</h3><p>'+desc+'</p><span>Read guide</span></div>';b.onclick=()=>read(index);$('.cards').append(b)
})
const toggle=$('.mobile'),nav=$('nav')
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);toggle.innerHTML=open?icons.x:icons.menu}
toggle.onclick=e=>{e.stopPropagation();menu(!nav.classList.contains('open'))}
document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
all('dialog').forEach(d=>{
 const b=document.createElement('button');b.className='close';b.setAttribute('aria-label','Close');b.innerHTML=icons.x;b.onclick=()=>d.close();d.prepend(b)
 d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})
})
all('[data-open]').forEach(b=>b.onclick=()=>{
 if(swiped)return
 const d=$('#'+b.dataset.open);if(d===manual)return read()
 d.showModal();if(d===demo)$('video').play().catch(()=>{})
})
demo.onclose=()=>{$('video').pause();$('video').currentTime=0}
all('[data-i]').forEach(el=>el.innerHTML=icons[el.dataset.i]||'')
all('[data-chapter]').forEach(button => {
  button.onclick = () => read(Number(button.dataset.chapter))
})
