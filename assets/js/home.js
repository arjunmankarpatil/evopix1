(()=>{
 const $=s=>document.querySelector(s);
 const scene=$('#scene'),tablet=$('#tablet');
 const stack=$('#labstack'),planes=[...document.querySelectorAll('.labplane')];
 const slider=$('#depth'),status=$('#labstatus');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=x=>Math.max(0,Math.min(1,x));
 let frame=0,last=0,depth=0,x=0,y=0,pointer=null,goal=0;
 function schedule(){if(!frame)frame=requestAnimationFrame(render)}
 function measure(){goal=Number(slider.value)/100;status.textContent=slider.value+"%";schedule()}
 function render(time){
   const dt=last?Math.min(50,time-last):16;
   last=time;
   let tx=0,ty=0;
   if(pointer&&!reduce.matches){
     const r=scene.getBoundingClientRect();
     tx=clamp((pointer.clientX-r.left)/r.width)-.5;
     ty=clamp((pointer.clientY-r.top)/r.height)-.5;
   }
   function ease(a,b,t){return reduce.matches||Math.abs(a-b)<.0005?b:b+(a-b)*Math.exp(-dt/t)}
   x=ease(x,tx,90);y=ease(y,ty,90);
   depth=ease(depth,goal,125);
   tablet.style.transform='rotateX('+(6-y*11)+'deg) rotateY('+x*15+'deg)';
   const q=depth;
   stack.style.transform='scale('+(1-.24*q)+') rotateX('+14*q+'deg) rotateY('+-32*q+'deg) rotateZ('+-5*q+'deg)';
   planes.forEach((el,i)=>{
     const offset=(i-1.5)*q;
     el.style.transform='translate3d('+offset*24+'%,'+offset*(-9)+'%,'+offset*24+'px)';
     el.style.outlineColor='rgba(150,168,200,'+q*.7+')';
   });
   frame=0;
   if(depth!==goal||x!==tx||y!==ty)schedule();else last=0;
 }
 scene.onpointermove=e=>{if(e.pointerType==='mouse'){pointer=e;schedule()}};
 scene.onpointerleave=scene.onpointercancel=()=>{pointer=null;schedule()};
 slider.addEventListener('input',measure);
 addEventListener('resize',measure);
 reduce.addEventListener('change',measure);
 measure();
})();

(()=>{
 const filters=document.querySelector('.categories');
 const cards=document.querySelectorAll('#features [data-kind]');
 filters.hidden=false;
 filters.addEventListener('click',event=>{
   const button=event.target.closest('button[data-group]');
   if(!button)return;
   filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
   const key=button.dataset.group;
   cards.forEach(card=>{
     card.hidden=key!=='All' && card.dataset.kind!==key;
     if(!card.hidden)card.classList.add('seen');
   });
 });
})();
