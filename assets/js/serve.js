(()=>{
 const scene=document.querySelector('.pdm-serve');
 if(!scene)return;
 const clip=scene.querySelector('video'),control=scene.querySelector('button'),label=control.querySelector('span');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,enabled=!motion.matches&&!navigator.connection?.saveData,broken=false;
 const update=()=>{scene.classList.toggle('is-playing',!clip.paused);label.textContent=!clip.paused?'Pauzeren':clip.currentTime>0?'Verder afspelen':'Animatie afspelen'};
 const play=()=>{
  if(broken)return;
  if(!clip.getAttribute('src'))clip.src=(matchMedia('(max-width: 600px)').matches&&clip.dataset.mobile)||clip.dataset.src;
  clip.muted=true;
  clip.loop=true;
  clip.play().catch(err=>{if(err.name!=='AbortError')enabled=false;update()});
 };
 const toggle=()=>{enabled=clip.paused;if(enabled)play();else clip.pause()};
 control.hidden=false;
 control.addEventListener('click',toggle);
 clip.addEventListener('click',toggle);
 for(const event of ['play','pause','loadeddata'])clip.addEventListener(event,update);
 clip.addEventListener('error',()=>{
  broken=true;control.hidden=true;
  const still=new Image();still.src=clip.poster;still.alt=clip.getAttribute('aria-label');still.style='display:block;width:100%;height:auto';clip.replaceWith(still)
 });
 function sync(){
  const obstructed=document.body.classList.contains('menu-open')||document.querySelector('#shop[open]');
  if(!visible||document.hidden||!enabled||obstructed){if(!clip.paused)clip.pause();return}
  if(clip.paused)play()
 }
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:0}).observe(clip);
 else{visible=true;sync()}
 document.addEventListener('visibilitychange',sync);
 document.addEventListener('DOMContentLoaded',()=>{
  const changes=new MutationObserver(sync);
  changes.observe(document.body,{attributes:true,attributeFilter:['class']});
  const shop=document.getElementById('shop');
  if(shop)changes.observe(shop,{attributes:true,attributeFilter:['open']});
 },{once:true});
 motion.addEventListener?.('change',()=>{enabled=!motion.matches&&!navigator.connection?.saveData;sync()});
})();
