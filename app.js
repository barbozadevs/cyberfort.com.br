(() => {
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro=$('#intro'),skip=$('#skip-intro'),status=$('#intro-status');
  let done=false;
  const alreadySeen=(()=>{try{return sessionStorage.getItem('cf-intro-seen')==='1'}catch(e){return false}})();
  function finishIntro(){
    if(done||!intro)return;done=true;
    try{sessionStorage.setItem('cf-intro-seen','1')}catch(e){}
    intro.classList.add('leaving');
    setTimeout(()=>intro.remove(),760);
  }
  if(alreadySeen||reduced){intro?.remove();done=true}
  else{
    const start=performance.now(),duration=2850;
    function progress(now){
      if(done)return;
      const p=Math.min(1,(now-start)/duration),percent=Math.round(p*100);
      if(status)status.innerHTML=`PREPARANDO AMBIENTE SEGURO <span>— ${String(percent).padStart(2,'0')}%</span>`;
      if(p<1)requestAnimationFrame(progress);else finishIntro();
    }
    requestAnimationFrame(progress);
    skip?.addEventListener('click',finishIntro);
  }
  const layer=$('#transition-layer');let navigating=false;
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
    const url=new URL(a.href,location.href);
    if(url.origin!==location.origin||!url.pathname.endsWith('.html')||url.pathname===location.pathname)return;
    e.preventDefault();
    if(navigating){location.href=url.href;return}
    navigating=true;
    if(layer){layer.classList.add('active');setTimeout(()=>location.href=url.href,360)}
    else location.href=url.href;
  });
  const menuBtn=$('#menu-toggle'),mobile=$('#mobile-menu');
  menuBtn?.addEventListener('click',()=>{
    const open=menuBtn.getAttribute('aria-expanded')!=='true';
    menuBtn.setAttribute('aria-expanded',String(open));
    mobile?.classList.toggle('open',open);
    mobile?.setAttribute('aria-hidden',String(!open));
  });
  const more=$('.nav-more>button');
  more?.addEventListener('click',()=>{
    const parent=more.parentElement;parent.classList.toggle('open');
    more.setAttribute('aria-expanded',String(parent.classList.contains('open')));
  });
  const sound=$('#sound-toggle');let soundOn=false,ctx=null;
  function tone(freq=620){
    if(!soundOn)return;
    try{
      ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();
      const osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type='sine';osc.frequency.value=freq;gain.gain.setValueAtTime(.012,ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.045);
      osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.05);
    }catch(e){}
  }
  sound?.addEventListener('click',()=>{
    soundOn=!soundOn;sound.setAttribute('aria-pressed',String(soundOn));
    sound.innerHTML=`<span class="sound-dot"></span>SOM ${soundOn?'ON':'OFF'}`;
    tone(520);
  });
  document.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))tone(680)});
  const observer=('IntersectionObserver'in window)?new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
  },{threshold:.12}):null;
  $$('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));
  const year=$('#year');if(year)year.textContent=new Date().getFullYear();
  const current=document.body.dataset.page;
  $$('a').forEach(a=>{
    const u=new URL(a.href,location.href);
    if(u.pathname.endsWith('/'+current+'.html')||(current==='index'&&u.pathname.endsWith('/index.html')))a.setAttribute('aria-current','page');
  });
})();