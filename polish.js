// Sticky header shadow and scroll-reveal animations.
;(()=>{
 const header=document.querySelector('header')
 const onScroll=()=>header&&header.classList.toggle('scrolled',scrollY>8)
 addEventListener('scroll',onScroll,{passive:true});onScroll()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return
 const staggered=['.about>*','.faq-list details','.foot>*']
 const single=['.installbox','#tools .kicker','#tools .tool-head','#tools .tool-window','.faq-intro','.guide-top','.guide .lede','.step-list li','.guide-end','.help-card','.policy-body aside','.policy-body section']
 const items=[]
 const add=(sel,stagger)=>document.querySelectorAll(sel).forEach((el,i)=>{
  el.setAttribute('data-reveal','')
  if(stagger)el.style.setProperty('--d',(i%6)*.08+'s')
  items.push(el)
 })
 staggered.forEach(s=>add(s,true));single.forEach(s=>add(s,false))
 // Anything already on screen shows straight away.
 const fold=innerHeight
 items.forEach(el=>{if(el.getBoundingClientRect().top<fold*.92)el.classList.add('in')})
 document.documentElement.classList.add('reveal-on')
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:.06})
 items.forEach(el=>{if(!el.classList.contains('in'))io.observe(el)})
})()
