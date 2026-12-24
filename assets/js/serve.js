(()=>{
 const scene=document.querySelector('.pdm-serve');
 if(!scene)return;
 const clip=scene.querySelector('video'),control=scene.querySelector('button'),label=control.querySelector('span');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let visible=false,started=false,manual=false,broken=false;
 const update=()=>{scene.classList.toggle('finished',clip.ended);label.textContent=clip.ended?'Nog eens afspelen':!clip.paused?'Pauzeren':clip.currentTime>0?'Verder afspelen':'Animatie afspelen'};
 const play=()=>{
   if(broken)return;
   if(!clip.getAttribute('src'))clip.src=clip.dataset.src;
   if(clip.ended)clip.currentTime=0;
   clip.muted=true;
   clip.play().catch(()=>{manual=true;update()});
 };
 const toggle=()=>{manual=true;started=true;if(clip.paused||clip.ended)play();else clip.pause()};
 control.hidden=false;
 control.addEventListener('click',toggle);
 clip.addEventListener('click',toggle);
 for(const event of ['play','pause','ended','loadeddata'])clip.addEventListener(event,update);
 clip.addEventListener('error',()=>{
  broken=true;control.hidden=true;
  const still=new Image();still.src=clip.poster;still.alt=clip.getAttribute('aria-label');still.style='display:block;width:100%;height:auto';clip.replaceWith(still)
 });
 function sync(){
  if(!visible||document.hidden){if(!clip.paused)clip.pause();return}
  if(!manual&&!motion.matches&&!navigator.connection?.saveData&&!clip.ended&&(!started||clip.paused)){started=true;play()}
 }
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.38;sync()},{threshold:[0,.38]}).observe(clip);
 document.addEventListener('visibilitychange',sync);
 motion.addEventListener?.('change',()=>{if(motion.matches)clip.pause();else sync()});
})();
