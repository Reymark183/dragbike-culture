
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(toggle&&nav) toggle.addEventListener('click',()=>nav.classList.toggle('show'));
 const galleryItems=[...document.querySelectorAll('.gallery-item')],box=document.querySelector('.lightbox');
 if(box&&galleryItems.length){
  const boxImg=box.querySelector('img');let current=0;
  const show=i=>{current=(i+galleryItems.length)%galleryItems.length;const im=galleryItems[current].querySelector('img');boxImg.src=im.src;boxImg.alt=im.alt;box.classList.add('open');document.body.style.overflow='hidden'};
  const close=()=>{box.classList.remove('open');document.body.style.overflow=''};
  galleryItems.forEach((item,i)=>item.addEventListener('click',()=>show(i)));
  box.querySelector('.close').addEventListener('click',close);
  box.querySelector('.prev').addEventListener('click',()=>show(current-1));
  box.querySelector('.next').addEventListener('click',()=>show(current+1));
  box.addEventListener('click',e=>{if(e.target===box)close()});
  document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
 }
 const form=document.querySelector('#contactForm');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();form.querySelector('.success').style.display='block';form.reset()});
});
