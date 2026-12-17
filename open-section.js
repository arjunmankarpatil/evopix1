window.addEventListener('DOMContentLoaded',()=>{
 // The guide now has its own page. Old links such as #open-manual or #lesson-3 go there.
 const guides=['your-first-edit','start-a-project','open-working-files','work-in-layers','select-with-precision','shape-a-design','clean-up-a-photo','correct-light-and-colour','reuse-a-look','make-passport-photos','choose-your-export','set-up-your-workspace','choose-the-right-wand','retouch-offline','protect-your-projects','create-a-multi-page-pdf','design-a-carousel']
 const lesson=location.hash.match(/^#lesson-(\d+)$/)
 if(location.hash==='#open-manual')return location.replace('guide.html')
 if(lesson)return location.replace('guide.html#'+(guides[lesson[1]]||''))
 const match=location.hash.match(/^#open-(gallery|demo)$/)
 if(!match)return
 const button=document.querySelector('[data-open="'+match[1]+'"]')
 if(button)button.click()
})
