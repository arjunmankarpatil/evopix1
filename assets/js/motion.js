(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const sections = [...document.querySelectorAll('.prose section[id]')];
  if (sections.length) {
    const bar = document.createElement('div');
    bar.className = 'read-progress';
    document.body.append(bar);
    const links = [...document.querySelectorAll('.toc a')];
    let current;
    function update() {
      bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0,scrollY / Math.max(1,document.documentElement.scrollHeight-innerHeight))) + ')';
      const active = sections.filter(s => s.getBoundingClientRect().top < innerHeight*.34).pop();
      if (active === current) return;
      current = active;
      links.forEach(a => active && a.hash === '#'+active.id ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
    }
    addEventListener('scroll',update,{passive:true});
    addEventListener('resize',update);
    update();
  }
  document.querySelectorAll('.stage-view,.install-card,.aside-box,.shelf-box').forEach(el => {
    const strength = el.matches('.stage-view') ? 14 : 6;
    let frame;
    el.addEventListener('pointermove', e => {
      if (reduced.matches || !fine.matches || e.pointerType==='touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const b = el.getBoundingClientRect();
        const x = (e.clientX-b.left)/b.width, y = (e.clientY-b.top)/b.height;
        el.style.setProperty('--yaw',(x-.5)*strength+'deg');
        el.style.setProperty('--pitch',(.5-y)*strength+'deg');
        el.style.setProperty('--x',100*x+'%');
        el.style.setProperty('--y',100*y+'%');
      });
    });
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      ['--yaw','--pitch','--x','--y'].forEach(p => el.style.removeProperty(p));
    });
  });
  if (reduced.matches || !window.IntersectionObserver) return;
  const reveal = new IntersectionObserver(entries => {
    let i = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      reveal.unobserve(el);
      if (reduced.matches || el.matches(':target,:focus-within')) continue;
      el.animate([{opacity:0,translate:el.matches('.index-row,.topics>li')?'-20px 0':'0 26px'},{opacity:1,translate:'0 0'}],
        {duration:560,delay:Math.min(i++,4)*55,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});
    }
  },{rootMargin:'0px 0px -3% 0px'});
  document.querySelectorAll('.section-head,.index-row,.shelf-box,.band-grid,.note,.install-card,.faq details,.cta-box,.topics>li,.aside-box,.prose section,.foot-grid').forEach(el => reveal.observe(el));
})();
