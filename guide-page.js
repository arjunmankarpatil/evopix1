;(()=>{
 const guides=all('.guide'),links=all('.toc a'),query=$('#query'),chips=all('.chips button'),empty=$('.guides .empty'),box=$('#tocBox')
 const small=matchMedia('(max-width:900px)')
 // Old links used #lesson-N; send them to the matching guide.
 const legacy=['your-first-edit','start-a-project','open-working-files','work-in-layers','select-with-precision','shape-a-design','clean-up-a-photo','correct-light-and-colour','reuse-a-look','make-passport-photos','choose-your-export','set-up-your-workspace','choose-the-right-wand','retouch-offline','protect-your-projects','create-a-multi-page-pdf','design-a-carousel']
 const old=location.hash.match(/^#lesson-(\d+)$/)
 if(old&&legacy[old[1]])location.replace('#'+legacy[old[1]])
 if(small.matches)box.open=false

 // Search and topic filter
 let group=0
 function filter(){
  const words=query.value.toLowerCase().replace(/-/g,' ').trim().split(/\s+/).filter(Boolean)
  let shown=0
  guides.forEach(g=>{
   const ok=(!group||g.dataset.group==group)&&words.every(w=>g.dataset.words.replace(/-/g,' ').includes(w))
   g.hidden=!ok;if(ok)shown++
   const link=$('.toc a[data-for="'+g.id+'"]');if(link)link.hidden=!ok
  })
  all('.toc-group').forEach(t=>t.hidden=!t.querySelector('a:not([hidden])'))
  empty.hidden=shown>0
  $('#tocCount').textContent=shown
 }
 query.addEventListener('input',filter)
 chips.forEach(c=>c.onclick=()=>{group=+c.dataset.group;chips.forEach(b=>b.setAttribute('aria-pressed',b===c));filter()})
 $('#clearGuide').onclick=()=>{query.value='';group=0;chips.forEach((b,i)=>b.setAttribute('aria-pressed',i===0));filter();query.focus()}
 links.forEach(a=>a.addEventListener('click',()=>{if(small.matches)box.open=false}))

 // Screenshot tabs
 all('.shot[data-shots]').forEach(fig=>{
  const shots=JSON.parse(fig.dataset.shots),img=fig.querySelector('img'),mark=fig.querySelector('.mark'),hint=fig.querySelector('.hint')
  fig.querySelectorAll('.tabs button').forEach((b,k)=>b.onclick=()=>{
   const s=shots[k]
   img.src=s.src;img.alt=s.hint;hint.textContent=s.hint
   Object.assign(mark.style,{left:s.x+'%',top:s.y+'%',width:s.w+'%',height:s.h+'%'})
   fig.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b))
   img.animate?.([{opacity:.35},{opacity:1}],{duration:260,easing:'ease-out'})
  })
 })

 // Enlarge a screenshot
 const zoom=$('#zoom'),frame=$('.zoom-frame')
 const close=document.createElement('button');close.className='close';close.setAttribute('aria-label','Close');close.innerHTML=icons.x;close.onclick=()=>zoom.close();zoom.prepend(close)
 zoom.addEventListener('click',e=>{if(e.target===zoom)zoom.close()})
 all('.shot .frame').forEach(btn=>btn.onclick=()=>{
  const img=btn.querySelector('img'),mark=btn.querySelector('.mark')
  frame.innerHTML='<img src="'+img.src.replace('/sm/','/').replace('.webp','.jpg')+'" width="2800" height="1272" alt="'+img.alt.replace(/"/g,'&quot;')+'">'+mark.outerHTML
  $('.zoom-hint').textContent=img.alt
  zoom.showModal()
 })

 // Mark a guide as done (kept in this browser only)
 const key='evopix-guide-done'
 let done={}
 try{done=JSON.parse(localStorage.getItem(key))||{}}catch{}
 function paintDone(){
  all('[data-done]').forEach(b=>{
   const on=!!done[b.dataset.done]
   b.setAttribute('aria-pressed',on);b.querySelector('.label').textContent=on?'Done':'Mark as done'
   $('.toc a[data-for="'+b.dataset.done+'"]')?.classList.toggle('is-done',on)
  })
 }
 all('[data-done]').forEach(b=>b.onclick=()=>{
  const id=b.dataset.done
  if(done[id])delete done[id];else done[id]=1
  try{localStorage.setItem(key,JSON.stringify(done))}catch{}
  paintDone()
  if(done[id])b.animate?.([{transform:'scale(.94)'},{transform:'scale(1.04)'},{transform:'none'}],{duration:320,easing:'ease-out'})
 })
 paintDone()

 // Highlight the guide you're reading
 const seen=new Map()
 const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>seen.set(e.target.id,e.isIntersecting?e.boundingClientRect.top:null))
  let best=null,top=Infinity
  for(const [id,t] of seen)if(t!==null&&Math.abs(t)<top){top=Math.abs(t);best=id}
  if(best)links.forEach(a=>a.dataset.for===best?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 },{rootMargin:'-20% 0px -55% 0px'})
 guides.forEach(g=>io.observe(g))
})()
