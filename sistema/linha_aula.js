/* Lista de aulas: tocar em qualquer lugar da linha abre a aula, como nas plataformas de curso */
document.addEventListener('click',e=>{const l=e.target.closest('.aula');if(!l||l.classList.contains('fora'))return;
 if(e.target.closest('button,a,input,label,select,textarea'))return;
 const b=l.querySelector('.aula-a > .b');if(b)b.click()});
