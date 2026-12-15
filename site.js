const $=s=>document.querySelector(s);
const sections=[...document.querySelectorAll('nav a')].map(a=>[a,$(a.hash)]);
function track(){
 const active=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2 ? sections.at(-1) : sections.filter(([,s])=>s.getBoundingClientRect().top<=window.innerHeight*.32).pop()||sections[0];
 for(const item of sections){
  if(item===active)item[0].setAttribute('aria-current','location');
  else item[0].removeAttribute('aria-current');
 }
}
addEventListener('scroll',track,{passive:true});
addEventListener('resize',track);track();
const controls=[...document.querySelectorAll('#choices button')];
const descriptions=['Camera view of the drum kit','Draft and photos of lot 5','Export counts and monthly limit','Download ZIP confirmation'];
function select(index){
 controls.forEach((b,i)=>{
  b.setAttribute('aria-expanded',String(i===index));
  b.parentElement.classList.toggle('selected',i===index);
  $('#detail'+i).hidden=i!==index;
 });
 const name=controls[index].dataset.asset+'.webp';
 $('#screen').dataset.src=name;
 $('#phone').src=name;$('#phone').alt=descriptions[index];
}
controls.forEach((b,i)=>{
 b.addEventListener('click',()=>{if(b.getAttribute('aria-expanded')==='true'){b.setAttribute('aria-expanded','false');b.parentElement.classList.remove('selected');$('#detail'+i).hidden=true}else select(i)});
 b.addEventListener('keydown',e=>{
 if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
 e.preventDefault();
 const j=e.key==='Home'?0:e.key==='End'?3:(i+(e.key==='ArrowUp'?3:1))%4;select(j);controls[j].focus();
 });
});
const viewer=$('#viewer'),media=$('#media');
function show(el){media.replaceChildren(el);viewer.showModal();media.scrollTo(0,0)}
document.querySelectorAll('.zoom').forEach(b=>b.addEventListener('click',()=>{
 const pic=new Image();pic.src=b.dataset.src;pic.alt=b.querySelector('img')?.alt||b.closest('figure').querySelector('img').alt;
 if(pic.src.endsWith('webp'))pic.className='mobile';
 pic.onclick=e=>{
 const x=e.offsetX/pic.clientWidth,y=e.offsetY/pic.clientHeight;
 pic.classList.toggle('full');
 media.scrollTo(x*pic.clientWidth-media.clientWidth/2,y*pic.clientHeight-media.clientHeight/2);
 };
 show(pic)
}));
$('#play').onclick=()=>{
 const v=document.createElement('video');v.src='demo.mp4';v.controls=true;v.playsInline=true;v.setAttribute('aria-label','LotJitsu product demo, 15 seconds');show(v);v.play().catch(()=>{});
};
viewer.addEventListener('close',()=>{media.querySelector('video')?.pause();media.replaceChildren()});
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
