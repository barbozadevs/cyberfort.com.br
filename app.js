(() => {
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro=$('#intro'), skip=$('#skip-intro'), pageKey='cf-intro-seen';
  let introDone=false;
  function finishIntro(){
    if(introDone||!intro)return;introDone=true;sessionStorage.setItem(pageKey,'1');intro.classList.add('leaving');
    setTimeout(()=>intro.remove(),1050);
  }
  if(sessionStorage.getItem(pageKey)==='1'||reduced){intro?.remove();introDone=true}
  else {setTimeout(finishIntro,3600);skip?.addEventListener('click',finishIntro)}
  // Real WebGL scene: logo plane in a deep particle field, with a slow camera orbit.
  const canvas=$('#intro-canvas');
  if(canvas&&window.THREE&&!reduced){
    try{
      const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);
      const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,.1,100);camera.position.set(0,0,9);
      const group=new THREE.Group();scene.add(group);
      const texture=new THREE.TextureLoader().load('cyberfort-logo.webp');
      const material=new THREE.MeshBasicMaterial({map:texture,transparent:true,opacity:.92,depthWrite:false,side:THREE.DoubleSide});
      const plane=new THREE.Mesh(new THREE.PlaneGeometry(5.5,4.4),material);group.add(plane);
      const edge=new THREE.Mesh(new THREE.TorusGeometry(2.7,.008,6,160),new THREE.MeshBasicMaterial({color:0x1678ff,transparent:true,opacity:.42}));edge.rotation.x=.15;group.add(edge);
      const count=650,positions=new Float32Array(count*3);
      for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*18;positions[i*3+1]=(Math.random()-.5)*11;positions[i*3+2]=(Math.random()-.5)*13}
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
      const particles=new THREE.Points(geo,new THREE.PointsMaterial({color:0x398fff,size:.018,transparent:true,opacity:.75}));scene.add(particles);
      const clock=new THREE.Clock();let raf;
      const animate=()=>{raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();group.rotation.y=Math.sin(t*.24)*.12;group.rotation.x=Math.cos(t*.2)*.035;group.position.y=Math.sin(t*.7)*.07;particles.rotation.y=t*.012;renderer.render(scene,camera)};
      animate();
      addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
      addEventListener('pagehide',()=>{cancelAnimationFrame(raf);geo.dispose();material.dispose();renderer.dispose()},{once:true});
    }catch(e){console.warn('WebGL intro fallback:',e)}
  }
  // Shader-based page wipe. A noisy, irregular tear front is rendered in WebGL.
  const layer=$('#transition-layer'),tc=$('#transition-canvas');let transitioning=false;
  function runTear(destination){
    if(transitioning){location.href=destination;return}transitioning=true;
    if(!layer||!tc||!window.THREE){location.href=destination;return}
    layer.classList.add('active');
    try{
      const renderer=new THREE.WebGLRenderer({canvas:tc,alpha:false,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);
      const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
      const uniforms={uTime:{value:0},uProgress:{value:0},uResolution:{value:new THREE.Vector2(innerWidth,innerHeight)}};
      const material=new THREE.ShaderMaterial({uniforms,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position,1.0);}`,fragmentShader:`precision highp float;varying vec2 vUv;uniform float uTime;uniform float uProgress;uniform vec2 uResolution;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
      void main(){vec2 uv=vUv;float n=noise(vec2(uv.y*15.0,uTime*.5))*.09+noise(uv*vec2(5.,18.))*.025;float tear=uv.x-(uProgress*1.65-.35)+n;float edge=1.0-smoothstep(-.012,.012,tear);float glow=exp(-abs(tear)*90.);vec3 navy=vec3(.012,.035,.075);vec3 blue=vec3(.0,.28,.95);vec3 col=mix(navy,blue,glow*.8);col+=vec3(.18,.45,.95)*glow*.35;col*=.75+.25*noise(uv*180.);gl_FragColor=vec4(col,1.);}`});
      const mesh=new THREE.Mesh(new THREE.PlaneGeometry(2,2),material);scene.add(mesh);
      const start=performance.now(),duration=900;
      function frame(now){const p=Math.min(1,(now-start)/duration);uniforms.uTime.value=p*3;uniforms.uProgress.value=p;renderer.render(scene,camera);if(p<1)requestAnimationFrame(frame);else{renderer.dispose();material.dispose();location.href=destination}}
      requestAnimationFrame(frame);
    }catch(e){location.href=destination}
  }
  // Intercept only local HTML navigation; preserve external links, downloads and modifiers.
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
    const url=new URL(a.href,location.href);if(url.origin!==location.origin||!url.pathname.endsWith('.html')||url.pathname===location.pathname)return;
    e.preventDefault();runTear(url.href);
  });
  // Back/forward remains native and never traps navigation.
  const menuBtn=$('#menu-toggle'),mobile=$('#mobile-menu');
  menuBtn?.addEventListener('click',()=>{const open=menuBtn.getAttribute('aria-expanded')!=='true';menuBtn.setAttribute('aria-expanded',String(open));mobile.classList.toggle('open',open);mobile.setAttribute('aria-hidden',String(!open))});
  const more=$('.nav-more>button');more?.addEventListener('click',()=>{const parent=more.parentElement;parent.classList.toggle('open');more.setAttribute('aria-expanded',String(parent.classList.contains('open')))});
  const sound=$('#sound-toggle');let audioCtx=null,soundOn=false;
  sound?.addEventListener('click',()=>{soundOn=!soundOn;sound.setAttribute('aria-pressed',String(soundOn));sound.innerHTML=`<span class="sound-dot"></span>SOM ${soundOn?'ON':'OFF'}`;if(soundOn){try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=520;g.gain.value=.025;o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.07)}catch(e){}}});
  // Optional, user-initiated interface tone on interactive elements.
  document.addEventListener('pointerdown',e=>{if(!soundOn||!audioCtx||!e.target.closest('a,button'))return;try{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=680;g.gain.value=.012;o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.035)}catch(e){}});
  const observer=('IntersectionObserver'in window)?new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12}):null;
  $$('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));
  const year=$('#year');if(year)year.textContent=new Date().getFullYear();
  // Mark current navigation item.
  const current=document.body.dataset.page;$$('a').forEach(a=>{const u=new URL(a.href,location.href);if(u.pathname.endsWith('/'+current+'.html')|| (current==='index'&&u.pathname.endsWith('/index.html')))a.setAttribute('aria-current','page')});
})();