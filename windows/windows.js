const find = selector => document.querySelector(selector);
find('.waves').innerHTML = Array.from({length:31},(_,i)=>
  '<path d="M 315 '+(710+i*2)+' C 740 '+(550-i*9)+' 1030 '+(840-i*12)+' 1500 '+(75-i*6)+'" stroke="#a689ea" stroke-opacity=".23" stroke-width=".95" fill="none"/>'
).join('');
const screenLink = find('.screen');
const preview = find('.screen img');
const modal = find('dialog');
const tabs = document.querySelectorAll('.tabs button');
tabs[0].dataset.alt = preview.alt;
tabs.forEach(tab => tab.onclick = () => {
  tabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
  screenLink.href = preview.src = tab.dataset.img;
  preview.alt = tab.dataset.alt;
});
find('.tabs').hidden = false;
screenLink.onclick = event => {
  if (!modal.showModal || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  find('dialog img').src = preview.src;
  find('dialog img').alt = preview.alt;
  modal.showModal();
};
modal.onclick = event => { if(event.target === modal) modal.close(); };
find('.verify').onclick = () => { find('#verify').open = true; };
if(location.hash === '#verify') find('#verify').open = true;
