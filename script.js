(()=>{
  const header=document.querySelector('.header'),toggle=document.getElementById('nav-toggle');
  const onScroll=()=>header&&header.classList.toggle('is-scrolled',window.scrollY>8);
  onScroll();addEventListener('scroll',onScroll,{passive:true});
  if(toggle){
    document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{toggle.checked=false}));
    addEventListener('keydown',e=>{if(e.key==='Escape')toggle.checked=false});
  }
  const tl=document.querySelector('.timeline');
  if(tl){
    const update=()=>{const r=tl.getBoundingClientRect();
      tl.style.setProperty('--p',Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height)).toFixed(3))};
    update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
  }
})();
