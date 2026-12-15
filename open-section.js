window.addEventListener('DOMContentLoaded',()=>{
 const match=location.hash.match(/^#(?:open-(gallery|manual|demo)|lesson-(0|3|7|9|15))$/)
 if(!match)return
 const button=document.querySelector(match[1]?'[data-open="'+match[1]+'"]':'[data-chapter="'+match[2]+'"]')
 if(button)button.click()
})
