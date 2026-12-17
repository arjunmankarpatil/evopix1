;(()=>{
 const guides=['your-first-edit','start-a-project','open-working-files','work-in-layers','select-with-precision','shape-a-design','clean-up-a-photo','correct-light-and-colour','reuse-a-look','make-passport-photos','choose-your-export','set-up-your-workspace','choose-the-right-wand','retouch-offline','protect-your-projects','create-a-multi-page-pdf','design-a-carousel']
 const features=[
  [9,'Design with layers','Stack photos, text and shapes. Hide one layer or change its opacity without touching the rest.',3,0],
  [23,'Grade a photo','Warm the highlights and cool the shadows with separate colour wheels. Check the histogram as you edit.',7,1],
  [33,'Remove a background','Isolate a subject and save a transparent PNG to use in a poster or product listing.',6,0],
  [42,'Create a multi-page PDF','Photograph your notes or select images from your gallery. Arrange the pages and save one PDF.',15,1],
  [55,'Design a carousel','Lay out a post across several slides, then export each slide in order for Instagram.',16,1],
  [34,'Replace the sky','Preview a new sky and adjust the light so it matches the scene below.',6,2],
  [48,'Print passport photos','Set the photo size, centre the face and arrange multiple copies on a single print sheet.',9,3],
  [16,'Use 3D Warp','Match the perspective of a sign or a wall by adjusting the corners of your artwork.',5,1],
  [36,'Upscale a photo','Increase the image size, adjust sharpness and inspect details before printing.',6,3],
  [8,'Export your work','Choose JPG for photos, PNG for transparency or a layered PSD with Pro. Set the size before saving.',10,0]
 ]
 const root=$('#tools'), track=$('.tool-track'), pages=$('.tool-pages'), auto=$('#autoTool')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let index=0,playing=!motion.matches,visible=false,hover=false,drag=null,timer,animation,suppress=false
 const cards=features.map(([id,name,body,lesson,step],i)=>{
  const card=document.createElement('button')
  card.className='card'
  card.innerHTML=`<img draggable="false" loading="lazy" width="2800" height="1272" src="shots/sm/p-${String(id).padStart(3,'0')}.webp" alt="${name} in Evopix"><div><h3>${name}</h3><p>${body}</p><span>Read guide →</span></div>`
  card.onclick=()=>{if(!suppress)location.href='guide.html#'+guides[lesson]+'-step-'+(step+1)}
  track.append(card)
  const dot=document.createElement('button')
  dot.setAttribute('aria-label','Show '+name)
  dot.onclick=()=>move(i-index)
  pages.append(dot)
  return card
 })
 function schedule(){
  clearTimeout(timer)
  if(playing&&visible&&!hover&&!drag&&!document.hidden&&!track.matches(':focus-within')&&!document.querySelector('dialog[open]'))timer=setTimeout(()=>move(1),5500)
 }
 function paint(){
  const count=Number(getComputedStyle(root).getPropertyValue('--visible'))
  cards.forEach((card,i)=>{
   const order=(i-index+cards.length)%cards.length
   card.style.order=order
   card.inert=order>=count
   pages.children[i].setAttribute('aria-current',String(i===index))
  })
  $('.position').textContent=String(index+1).padStart(2,'0')+' / '+cards.length
  auto.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow')
  auto.innerHTML=playing?'<svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="3.5" height="12" rx="1"/><rect x="10.5" y="3" width="3.5" height="12" rx="1"/></svg>':icons.play
  schedule()
 }
 function move(delta){
  animation?.cancel()
  const step=cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap)
  const first=cards[index]
  index=(index+delta+cards.length)%cards.length
  paint()
  if(!delta||motion.matches)return
  if(delta===1||delta===1-cards.length){
   first.style.order=-1
   animation=track.animate([{transform:'translateX(0)'},{transform:'translateX(-'+step+'px)'}],{duration:410,easing:'ease-out'})
   animation.onfinish=()=>{first.style.order=cards.length-1}
  }else if(delta===-1||delta===cards.length-1){
   animation=track.animate([{transform:'translateX(-'+step+'px)'},{transform:'translateX(0)'}],{duration:410,easing:'ease-out'})
  }else animation=track.animate([{opacity:.55},{opacity:1}],240)
 }
 $('#prevTool').onclick=()=>move(-1)
 $('#nextTool').onclick=()=>move(1)
 auto.onclick=()=>{playing=!playing;paint()}
 root.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault();e.stopPropagation()
  const focus=track.contains(e.target)
  move(e.key==='ArrowRight'?1:-1)
  if(focus)cards[index].focus({preventScroll:true})
 })
 track.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;schedule()}}
 track.onpointerleave=()=>{hover=false;schedule()}
 track.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  drag={x:e.clientX,y:e.clientY,id:e.pointerId};suppress=false;schedule()
 }
 track.onpointermove=e=>{
  if(drag?.id===e.pointerId&&Math.abs(e.clientX-drag.x)>12){
   suppress=true;track.setPointerCapture(e.pointerId)
  }
 }
 window.addEventListener('pointerup',e=>{
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  drag=null
  if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){suppress=true;move(dx<0?1:-1)}
  setTimeout(()=>suppress=false,200);schedule()
 })
 window.addEventListener('pointercancel',()=>{drag=null;suppress=false;schedule()})
 root.addEventListener('focusin',schedule)
 root.addEventListener('focusout',()=>queueMicrotask(schedule))
 document.addEventListener('visibilitychange',schedule)
 new MutationObserver(schedule).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()}).observe(track.parentElement)
 new ResizeObserver(()=>{animation?.cancel();paint()}).observe(track.parentElement)
 motion.onchange=()=>{playing=!motion.matches;paint()}
 paint()
})()
