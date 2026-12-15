guide[9]=['Make passport photos','','Prepare one photo or a full sheet for printing.',[
 ['Choose a size','Open Passport photos from Home. Choose Passport, Visa / OCI, PAN card, Stamp or Custom. Check the size required for your application.'],
 ['Frame the face','Tap Choose photo or Take photo. Centre the face between the crown and chin guides. Adjust Head size to match the required framing.'],
 ['Pick a background','Choose Plain and select the required colour. Check that the edges of the hair and shoulders look natural. Follow the issuing authority’s editing rules.'],
 ['Prepare the print sheet','Under Output, select Single photo or a sheet such as 6×4 in or A4. Print at actual size and measure one photo before cutting the sheet.']
]]
guide.push(['Create a multi-page PDF','','Combine photos or scanned notes into one document.',[
 ['Choose your pages','From Home, tap Multi-page PDF. Choose Photos for saved images or Camera to scan paper documents.'],
 ['Add each page','In Photos, select the images in reading order. With Camera, photograph one page at a time in even light. Tap Add after each page.'],
 ['Review the document','Check the order. Rotate sideways pages and crop out the desk. Zoom in to make sure small text is readable.'],
 ['Save the PDF','Tap Create PDF. Save the file, then reopen it to check the page count and the first and last pages.']
]],['Design a carousel','','Build an Instagram post with multiple slides.',[
 ['Start a carousel','Tap New project, then Carousel. Pick a size for the slides. For a portrait post, try 1080 × 1350 pixels per slide.'],
 ['Lay out the slides','Give the cover a short headline. Use one idea per slide and keep important text away from the edges. Turn on Snap to line up headings.'],
 ['Export in order','Choose File → Export carousel slides. Review the images in order before selecting them for your post.']
]])
const categories=['All','Basics','Editing','Design','Documents','Saving']
const groupIds=[1,1,1,3,2,3,2,2,2,4,5,1,2,2,5,4,3]
const marks=['image','plus','file-image','layers','focus','type','eraser','sliders-horizontal','palette','scan-face','download','panels-top-left','wand-sparkles','wifi-off','square-stack','file-text','images']
const order=[0,1,3,7,9,15,16,10,2,4,5,6,8,11,12,13,14]
const pages=$('.pages'),topics=$('#topics'),query=$('#query'),lesson=$('#lesson'),turn=$('#turn'),browse=$('#browse')
let group=0,current=0,step=0,offset=0
const memoryKey='evopix-guide-v1'
let progress={}
try{progress=JSON.parse(localStorage.getItem(memoryKey))||{}}catch{}
function remember(value){
 progress[current]=value
 try{localStorage.setItem(memoryKey,JSON.stringify(progress))}catch{}
}
function list(){
 $('#groups').innerHTML=categories.map((name,i)=>`<button data-group="${i}" aria-pressed="${i===group}">${name}</button>`).join('')
 const words=query.value.toLowerCase().replace(/-/g,' ').trim().split(/\s+/)
 const ids=order.filter(i=>{
  const content=(JSON.stringify(guide[i])+' '+categories[groupIds[i]]+' '+({7:'colour grading color correction',9:'id photo print sheet',15:'scanner scan documents pdf',3:'layers masks',6:'retouch portrait background remover'}[i]||'')).toLowerCase().replace(/-/g,' ')
  return (!group||groupIds[i]===group)&&words.every(w=>content.includes(w))
 })
 $('#results').innerHTML=ids.map(i=>{
  const [title,,desc,steps]=guide[i],done=progress[i]===steps.length
  const label=done?'✓ Completed':progress[i]?'Resume at step '+(progress[i]+1):steps.length+' steps'
  if(!i&&!group&&!query.value)return `<button class="intro" data-lesson="0"><span><small>START HERE</small><strong>${title}</strong><span>Crop, brighten and save a photo.</span><b>${done?'Review guide':progress[0]?label:'Start in 4 steps'} →</b></span><img src="shots/p-001.jpg" alt=""></button>`
  return `<button class="entry" data-lesson="${i}"><i>${icons[marks[i]]}</i><span><strong>${title}</strong><small>${label}</small></span>${icons['chevron-right']}</button>`
 }).join('')||'<div class="empty">No guides found. Try a shorter search or <button id="clearGuide">show all topics</button>.</div>'
}
function library(){
 lesson.hidden=turn.hidden=true;browse.hidden=false
 topics.innerHTML=icons['book-open']+' User guide';topics.disabled=true
 list();pages.scrollTop=offset
 const target=$('#results [data-lesson="'+current+'"]')||$('#browse h2')
 target.focus({preventScroll:true})
}
function read(i=-1,at){
 group=offset=0;query.value=''
 if(!manual.open)manual.showModal()
 if(i<0){library();$('#browse h2').focus()}else startLesson(i,at)
}
function startLesson(i,at){
 current=i
 const saved=at??progress[i]??0
 step=saved<guide[i][3].length?saved:0
 browse.hidden=true;lesson.hidden=turn.hidden=false
 topics.disabled=false;topics.innerHTML=icons['chevron-left']+' All guides'
 renderStep()
}
function renderStep(){
 const [title,,desc,steps]=guide[current],count=steps.length
 const complete=step===count
 const header=`<h2 tabindex="-1">${title}</h2><p>${desc}</p>`
 lesson.innerHTML=header+(complete?`<div class="finished">${icons.sparkles}<h3>Guide complete</h3><p>You’ve finished all ${count} steps.</p></div>`:
 `<div class="steps">${steps.map(([name],j)=>`<button data-step="${j}" aria-label="Step ${j+1} — ${name}" aria-current="${step===j?'step':'false'}">${j<step?'✓':j+1}</button>`).join('')}</div>
 <small>STEP ${step+1} OF ${count}</small>
 <h3>${steps[step][0]}</h3><p>${steps[step][1].replaceAll(' > ',' → ')}</p>
 <div class="visual"></div>`)
 turn.innerHTML=complete?'<button data-move="restart">Start over</button><button data-move="all">Browse guides</button>':`<button data-move="prev">${step?'← Previous':'← Back'}</button><button data-move="next">${step===count-1?'Finish ✓':'Next step →'}</button>`
 pages.scrollTop=0
 $('#lesson h2').focus({preventScroll:true})
 if(!complete)drawShot(0)
}
topics.onclick=library
query.oninput=list
manual.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(b.id==='clearGuide'){read();query.focus()}
 if(d.group!=null){group=+d.group;list();$('#groups [aria-pressed="true"]').focus({preventScroll:true})}
 if(d.lesson!=null){offset=pages.scrollTop;startLesson(+d.lesson)}
 if(d.move==='all'||(d.move==='prev'&&!step))return library()
 if(d.step!=null||d.move){
  step=d.step!=null?+d.step:d.move==='restart'?0:step+(d.move==='prev'?-1:1)
  remember(step);renderStep()
 }
})
let marked=true
function drawShot(pos){
 const ids=routes[current][step],id=ids[pos]
 const [x,y,w,h,hint]=targets[[current,step,id].join('.')]||frames[id]
 const src='shots/p-'+String(id).padStart(3,'0')+'.jpg'
 const photo=`<img src="${src}" width="2800" height="1272" alt="${hint}"><span class="mark" style="left:${x/2.84}%;top:${y/1.29}%;width:${w/2.84}%;height:${h/1.29}%"></span>`
 const controls=()=>`<div class="views"><button aria-pressed="${marked}">Marked</button><button aria-pressed="${!marked}">Full screenshot</button></div>`
 const visual=$('.visual')
 visual.innerHTML=`<div class="shotbar">${controls()}<div class="shots">${ids.length>1?ids.map((_,i)=>`<button aria-label="Screenshot ${i+1} of ${ids.length}" aria-pressed="${i===pos}">${i+1}</button>`).join(''):''}</div></div>
 <button class="sample" aria-label="Enlarge Evopix screenshot">${photo}</button><div class="hint" aria-live="polite">${hint}</div>`
 function bind(root){
  root.classList.toggle('plain',!marked)
  root.querySelectorAll('.views button').forEach((button,i)=>button.onclick=()=>{
   marked=i===0
   for(const panel of [visual,$('.large')]){
    panel.classList.toggle('plain',!marked)
    panel.querySelectorAll('.views button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
   }
  })
 }
 bind(visual)
 all('.shots button').forEach((button,i)=>button.onclick=()=>{drawShot(i);$('.shots [aria-pressed=true]').focus({preventScroll:true})})
 $('.sample').onclick=()=>{
  const big=$('.large')
  big.innerHTML=controls()+'<div class="sample">'+photo+'</div>'
  bind(big)
  $('#caption').textContent=hint
  all('#gallery [data-dir]').forEach(b=>b.hidden=true)
  gallery.showModal()
  gallery.addEventListener('close',()=>{big.classList.remove('plain');all('#gallery [data-dir]').forEach(b=>b.hidden=false);show(n)},{once:true})
 }
}
