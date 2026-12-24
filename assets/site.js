// Evopix website: menu, 3D, before/after slider, guide and contact form. No tracking, no outside requests.
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];


// Header
{const top=$('.top'),btn=$('.burger'),nav=$('.nav');
 const mark=()=>top.classList.toggle('on',scrollY>8);mark();addEventListener('scroll',mark,{passive:true});
 const open=v=>{nav.classList.toggle('open',v);
 for(const node of $$('main,footer'))node.inert=v;
 if(v)nav.querySelector('a')?.focus({preventScroll:true});
 btn.setAttribute('aria-expanded',v);document.body.classList.toggle('menu',v)};
 btn.onclick=()=>open(btn.getAttribute('aria-expanded')!=='true');
 top.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||!nav.classList.contains('open'))return;
  const first=nav.querySelector('a');
  if(e.shiftKey&&e.target===first){e.preventDefault();btn.focus()}
  if(!e.shiftKey&&e.target===btn){e.preventDefault();first.focus()}
 });
 nav.addEventListener('click',e=>e.target.closest('a')&&open(false));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){open(false);btn.focus()}});
 matchMedia('(min-width:941px)').addEventListener('change',()=>open(false));
 const get=$('.top .btn');if(/Android/i.test(navigator.userAgent)){get.href=get.dataset.play;get.target='_blank';get.rel='noopener'}else if(/Windows/i.test(navigator.userAgent)){get.href=get.dataset.win;}
}

// 3D. Every object is made of ordinary page elements placed in CSS 3D, so there is no WebGL to switch off or block.
{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mix=(a,b,t)=>a+(b-a)*t,lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>(t=lim(t),t*t*(3-2*t)),out=t=>1-Math.pow(1-lim(t),4),span=(v,a,b)=>lim((v-a)/(b-a));
const put=(e,t)=>{e.style.transform=t};
const T=(x,y,z)=>`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) `,X=a=>`rotateX(${a.toFixed(2)}deg) `,Y=a=>`rotateY(${a.toFixed(2)}deg) `,Z=a=>`rotateZ(${a.toFixed(2)}deg) `,S=k=>`scale3d(${k.toFixed(4)},${k.toFixed(4)},${k.toFixed(4)})`;

const make={
 // The name with a skater jumping through it. Scrolling opens the word, brings the phone in and lifts its poster apart.
 hero(el){
  const box=el.closest('.hero'),world=$('.world',el),phone=$('.phone',el),sk=$('.skater',el),[A,B]=$$('.half',el),text=$('.hero-text',el),pl=Object.fromEntries($$('.pl',el).map(p=>[p.dataset.p,p]));
  let w,h,P,o,sw,sh,sy;
  return{size(){w=el.clientWidth;h=el.clientHeight;P=Math.max(w,h)*1.15;el.style.perspective=P+'px';sw=sk.offsetWidth;sh=sk.offsetHeight;sy=sk.offsetTop-h/2;
    const top=$('.word',el).offsetTop-$('.word',el).offsetHeight*.5;o=[A,B].map(e=>`${w/2-e.offsetLeft}px ${h/2-(top+e.offsetTop)}px`)},
   draw(s){
    const p=lim((scrollY-box.offsetTop)/Math.max(1,box.offsetHeight-h-60)),tall=w/h<.8,side=w>940||w/h>1.5;
    const a=ease(span(p,.04,.46)),b=ease(span(p,.5,.8)),i1=out(span(s.t,0,1.1)),i2=out(span(s.t,.12,1.3)),i3=out(span(s.t,.3,1.5));
    const k=(side?Math.min(w*.62,h*1.35):w*.92)/1000*mix(1,side?1:.96,b),ox=side?-w*.14*b:0,oy=mix(0,side?h*.03:-h*.1,b);
    put(world,Y(s.x*mix(9,7,a)+s.d+mix(0,side?-27:-22,b))+X(-s.y*6+mix(0,side?-13:-22,b)));
    const g=a*a,fz=P*.13,fk=(P-fz)/P;
    A.style.transformOrigin=o[0];B.style.transformOrigin=o[1];
    put(A,T(-w*1.1*g,0,0)+Y(62*g)+X(-70*(1-i1))+T(0,h*.5*(1-i1),0));
    put(B,T(w*1.1*g,0,fz)+S(fk)+Y(-62*g)+X(-70*(1-i2))+T(0,h*.6*(1-i2),0));
    phone.style.visibility=a>.02?'visible':'hidden';
    put(phone,T(ox,oy+h*(1-a)*1.05,-300*(1-a))+X(58*(1-a))+S(k));
    // the skater leaves the word and lands in the poster
    const px=(14+972*(.17113+(.29+.72625)/2*.57164)-500),py=(14+441.6*(.17846+(.072+.761)/2*.78616)-235),pw=972*.57164*(.72625-.29);
    const l=mix(26,185,b),e=ease(span(p,.1,.46));
    const x0=(tall?0:w*.005)-w*.75*(1-i3),y0=sy+h*.28*(1-i3),z0=P*.07;
    put(sk,'translate(-50%,-50%) '+T(mix(x0,ox+px*k,e),mix(y0,oy+py*k,e)-sy-Math.sin(e*Math.PI)*h*.1,mix(z0,l*k,e))+Z(-46*(1-i3)+Math.sin(e*Math.PI)*-9)+S(mix(1,pw*k/sw,e)));
    put(pl.sky,T(0,0,mix(2,34,b)));put(pl['s-air'],T(6*b,14*b,mix(3,37,b)));put(pl.air,T(0,0,mix(4,95,b)));put(pl.session,T(0,0,mix(5,135,b)));put(pl['s-skater'],T(10*b,24*b,mix(5,99,b)));
    pl['s-air'].style.opacity=pl['s-skater'].style.opacity=(b*.55).toFixed(2);
    const f=1-span(p,.03,.13);text.style.opacity=(f*(calm?1:span(s.t,.5,1.2))).toFixed(2);text.style.visibility=f?'':'hidden';
    el.classList.toggle('open',b>.6);
   }}},
 // One phone that turns a little for each step
 tour(el){
  const ph=$('.phone',el),pose=[[-26,10],[20,8],[-14,16],[24,12],[-22,4],[14,18],[-28,12],[20,14],[-18,20]];let k,cy=0,cx=0,first=1;
  return{size(){k=Math.min(el.clientWidth*.86,el.clientHeight*1.5)/1000;el.style.perspective=Math.max(700,el.clientWidth*1.7)+'px'},
   draw(s,dt){const[y,x]=pose[el.step||0],m=first?1:1-Math.exp(-dt*4);first=0;cy=mix(cy,y,m);cx=mix(cx,x,m);put(ph,X(cx-s.y*6)+Y(cy+s.x*9+s.d)+S(k));return Math.abs(cy-y)+Math.abs(cx-x)>.05}}},
 laptop(el){const l=$('.laptop',el);let k;return{size(){k=Math.min(el.clientWidth*.68,el.clientHeight*.8)/1000;el.style.perspective=Math.max(800,el.clientWidth*2)+'px'},draw(s){lap(l,s,k,0,-10*k,out(span(s.t,.1,1.7)))}}},
 both(el){const l=$('.laptop',el),ph=$('.phone',el);let k,w;return{size(){w=el.clientWidth;k=Math.min(w*.56,el.clientHeight*.86)/1000;el.style.perspective=Math.max(800,w*1.7)+'px'},
  draw(s){const o=out(span(s.t,.1,1.6));lap(l,s,k,-w*.1,-10*k,o);put(ph,X(-6-s.y*5)+Y(s.x*9+s.d-20)+T(w*.2,170*k,mix(900,430,o)*k)+Z(-4)+S(k*.62))}}},
 // Six sheets in a pile. The top one lifts away when you reach the next idea.
 stack(el){
  const li=$$('.ideas li'),sh=$$('.sheet',el);let w;
  return{size(){w=Math.min(el.clientWidth*.8,el.clientHeight*1.05);el.style.setProperty('--sw',w+'px');el.style.perspective=Math.max(800,el.clientWidth*2.2)+'px'},
   draw(s){const c=innerWidth>820?innerHeight*.55:innerHeight*.75;let f=0;li.forEach((l,i)=>{if(!i)return;const r=l.getBoundingClientRect();const g=span(c-r.top,-innerHeight*.18,innerHeight*.18);if(g>0)f=i-1+g});if(f<=0)f=0;
    const turn=X(52-s.y*5)+Z(-30+s.x*8+s.d*.5);
    sh.forEach((e,j)=>{const d=j-f,go=ease(-d),z=d>=0?-d*w*.15:go*w*.75;const g=d<0?go:0;
     put(e,T(0,-w*.02,0)+turn+T(-g*w*.35,-g*w*.2,z+w*.34)+X(-g*34)+Y(g*18)+S(d>0?1-d*.0:1));e.style.opacity=(1-span(g,.45,.95)).toFixed(2);e.style.visibility=g>=.95?'hidden':''})}}},
 // Eight screens in a ring: drag, swipe, arrow keys or buttons
 ring(el){
  const cards=$$('.card',el),say=$$('.spin .say1'),n=cards.length,step=360/n;let cw,R,at=0,a=calm?0:-150,held=0,v=0,seen=0,cur=0;
  const show=()=>{const i=((Math.round(-a/step)%n)+n)%n;if(i!==cur&&seen){cur=i;say.forEach((x,j)=>x.hidden=j!==i)}};
  el.turn=d=>{at=Math.round(at/step)*step-d*step;el.wake()};
  $$('.spin .turn').forEach(b=>b.onclick=()=>el.turn(+b.dataset.d));
  el.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();el.turn(d)}});
  return{own:1,size(){const w=el.clientWidth;cw=Math.min(w*(w<700?.74:.4),620);R=cw/2/Math.tan(Math.PI/n)*1.12;el.style.setProperty('--cw',cw+'px');el.style.perspective=cw*3.2+'px'},
   move(dx){held=1;at+=dx/cw*step*1.5;v=dx},free(){held=0;at=Math.round((at+lim(v,-30,30)*1.6)/step)*step;v=0},
   draw(s,dt){a=calm?at:mix(a,at,1-Math.exp(-dt*(held?18:seen>1.6?6:2.6)));seen+=dt;
    const rest=Math.abs(a-at)<.03&&!held;if(rest)a=at;show();
    cards.forEach((c,i)=>put(c,T(0,-cw*.02,-R)+X(-9-s.y*3)+Y(a+i*step+s.x*3)+T(0,0,R)));return!rest}}},
};
function lap(l,s,k,x,y,open){
 put(l,T(x,y,0)+X(-14-s.y*5)+Y(s.x*8+s.d-22*open)+S(k));
 put($('.lid',l),X(mix(88,-12,open)));put($('.base',l),X(90)+'translateY(100%) translateZ(0)');
}

$$('[data-3d]').forEach(el=>{
 const s={x:0,y:0,d:0,t:calm?9:0},want={x:0,y:0,d:0},scene=make[el.dataset['3d']](el);
 let on=false,raf=0,last=0,held=null;
 const frame=now=>{raf=0;if(!on)return;const dt=Math.min(.05,(now-last)/1000||.016);last=now;s.t+=dt;
  const m=1-Math.exp(-dt*6);let sx=0,sy=0;if(!calm&&s.t<3){const fade=1-ease(span(s.t,1.6,3));sx=Math.sin(s.t*.55)*.28*fade;sy=Math.cos(s.t*.42)*.2*fade}
  s.x=mix(s.x,want.x+sx,m);s.y=mix(s.y,want.y+sy,m);if(held===null&&!scene.own)want.d*=Math.exp(-dt*1.1);s.d=mix(s.d,want.d,1-Math.exp(-dt*12));
  const more=scene.draw(s,dt);if((!calm&&s.t<3)||more||held!==null||Math.abs(s.d)>.05||Math.abs(s.x-want.x)+Math.abs(s.y-want.y)>.002)raf=requestAnimationFrame(frame)};
 el.wake=()=>{if(on&&!raf){last=performance.now();raf=requestAnimationFrame(frame)}};
 const size=()=>{scene.size();scene.draw(s,.016);el.wake()};
 new ResizeObserver(size).observe(el);document.fonts?.ready.then(size);
 $$('img',el).forEach(i=>i.complete||i.addEventListener('load',()=>el.dataset['3d']==='hero'&&size(),{once:true}));
 new IntersectionObserver(e=>{on=e.at(-1).isIntersecting;el.wake()}).observe(el);
 addEventListener('scroll',el.wake,{passive:true});
 el.addEventListener('pointermove',e=>{
  if(held!==null){const dx=e.clientX-held;held=e.clientX;scene.own?scene.move(dx):want.d=lim(want.d+dx*.35,-70,70)}
  else if(!calm&&e.pointerType==='mouse'){const r=el.getBoundingClientRect();want.x=((e.clientX-r.left)/r.width-.5)*2;want.y=((e.clientY-r.top)/r.height-.5)*2}el.wake()});
 el.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;held=e.clientX;el.classList.add('held');el.setPointerCapture?.(e.pointerId);el.wake()});
 const free=()=>{if(held===null)return;held=null;el.classList.remove('held');scene.free?.();el.wake()};
 ['pointerup','pointercancel','lostpointercapture'].forEach(n=>el.addEventListener(n,free));
 el.addEventListener('pointerleave',()=>{want.x=want.y=0;el.wake()});
});}

// Home: layers panel
$$('.lay button').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);$$('.hero [data-p$="'+b.dataset.l+'"],.hero .'+b.dataset.l).forEach(x=>x.classList.toggle('off',!on))});

// Before / after
$$('[data-cmp]').forEach(box=>{
 const c=$('.cmp',box),r=$('input',c),set=v=>{r.value=v;c.style.setProperty('--x',v+'%')};
 r.oninput=()=>set(r.value);
 let touch=null;
 c.addEventListener('pointerdown',e=>{touch=1;c.setPointerCapture?.(e.pointerId);move(e)});
 const move=e=>{if(!touch)return;const b=c.getBoundingClientRect();set(Math.min(100,Math.max(0,(e.clientX-b.left)/b.width*100)))};
 c.addEventListener('pointermove',move);['pointerup','pointercancel'].forEach(n=>c.addEventListener(n,()=>touch=null));
 $$('.cmp-tabs button',box).forEach(b=>b.onclick=()=>{
  $$('.cmp-tabs button',box).forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('.b',c).src=b.dataset.b;$('.a',c).src=b.dataset.a;$('.b',c).alt=b.dataset.bt;$('.a',c).alt=b.dataset.at;
  $('[data-l]',box).textContent=b.dataset.bt;$('[data-r]',box).textContent=b.dataset.at;set(50);
 });
});

// Features: the step in view decides the phone's screen
{const li=$$('.tour li');if(li.length){const st=$('.tour .stage');let now;
 const pick=()=>{const edge=innerWidth>820?innerHeight/2:$('.tour .hold').getBoundingClientRect().bottom+innerHeight*.16;
  let best=li[0];li.forEach(l=>{if(l.getBoundingClientRect().top<edge)best=l});
  if(best!==now){now=best;st.wake?.();li.forEach(l=>l.classList.toggle('on',l===best));st.step=li.indexOf(best);$$('.face img',st).forEach(x=>x.classList.toggle('on',x.dataset.n===best.dataset.s))}};
 pick();addEventListener('scroll',pick,{passive:true});
}}

// Guide: search on the first page, and old #links go to the topic's own page
{const home=$('.guide-home');if(home){
 const names=JSON.parse($('#old-links').textContent),jump=()=>{let id;try{id=decodeURIComponent(location.hash.slice(1)).replace(/-step-\d+$/,'')}catch{return}
  if(Object.prototype.hasOwnProperty.call(names,id)&&!document.getElementById(id)){location.replace('guide/'+names[id]+'.html');return}
  const d=document.getElementById(id);if(d?.matches('details')){d.open=true;d.scrollIntoView()}};
 jump();addEventListener('hashchange',jump);
 const q=$('#query'),box=$('.found'),list=$('ul',box),items=$$('.chaps li').map(l=>({l,head:$('b',l).textContent.toLowerCase(),all:(l.dataset.k+' '+l.textContent).toLowerCase()}));
 const skip=new Set('a an the to of my in on how do i can is what for with and'.split(' '));
 q.oninput=()=>{const w=q.value.toLowerCase().split(/[^\p{L}\p{M}\d]+/u).filter(x=>x&&!skip.has(x));box.hidden=!w.length;$('.browse').hidden=!!w.length;if(!w.length)return;
  const hit=items.filter(i=>w.every(x=>i.all.includes(x))).sort((a,b)=>w.filter(x=>b.head.includes(x)).length-w.filter(x=>a.head.includes(x)).length);
  list.replaceChildren(...hit.map(i=>i.l.cloneNode(true)));$('.soft',box).textContent=hit.length?hit.length+(hit.length===1?' topic':' topics'):'';$('.none',box).hidden=hit.length>0};
 if(q.value)q.oninput();
}}
{const d=$('#zoom');if(d){$$('.pic button').forEach(b=>b.onclick=()=>{const i=$('img',b);$('img',d).src=i.src;$('img',d).alt=i.alt;d.showModal()});d.onclick=()=>d.close()}}

// Contact: writes the message for you, then opens your own mail app or WhatsApp
{const f=$('#write');if(f){
 const bug=$('#bug'),err=$('.err',f),topic=()=>f.elements.topic.value;
 const sync=()=>bug.hidden=topic()!=='Report a bug';f.addEventListener('change',sync);
 const want=location.hash.slice(1);const r=$$('input[name=topic]',f).find(x=>x.dataset.h===want);if(r)r.checked=true;sync();
 $$('[data-send]',f).forEach(b=>b.onclick=()=>{
  const m=$('#msg').value.trim(),n=$('#name').value.trim(),v=$('#ver').value.trim();
  err.hidden=!!m;if(!m){$('#msg').focus();return}
  const body=[m,!bug.hidden&&v?'Phone and versions: '+v:'',n?'From: '+n:''].filter(Boolean).join('\n\n');
  if(b.dataset.send==='mail')location.href='mailto:evopixsupport@gmail.com?subject='+encodeURIComponent('Evopix: '+topic())+'&body='+encodeURIComponent(body);
  else window.open('https://wa.me/919225228906?text='+encodeURIComponent('Evopix: '+topic()+'\n\n'+body),'_blank','noopener,noreferrer');
 });
 f.onsubmit=e=>e.preventDefault();
}}
