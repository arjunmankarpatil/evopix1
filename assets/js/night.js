(()=>{
 const root=document.documentElement;
 let light=false;
 try{light=localStorage.getItem('evopix-light')==='yes'}catch{}
 root.classList.toggle('light',light);
 document.addEventListener('DOMContentLoaded',()=>{
 const button=document.querySelector('#themeSwitch,.mode-switch');
 function apply(){
 root.classList.toggle('light',light);
 document.body.classList.toggle('lightmode',light);
 if(button){button.textContent=light?'Dark mode':'Light mode';button.setAttribute('aria-pressed',String(light))}
 }
 apply();
 if(button)button.onclick=()=>{light=!light;apply();try{localStorage.setItem('evopix-light',light?'yes':'no')}catch{}};
 });
})();
