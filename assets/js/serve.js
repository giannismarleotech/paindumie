(()=>{
 const scene=document.querySelector('.pdm-serve');
 if(!scene)return;
 const clip=scene.querySelector('video'),control=scene.querySelector('button'),label=control.querySelector('span');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const mobile=matchMedia('(max-width: 600px)').matches;
 const url=mobile?clip.dataset.mobile:clip.dataset.src;
 let visible=false,enabled=!motion.matches&&!navigator.connection?.saveData,broken=false,loading=null,waiting=false;
 const update=()=>{
   document.documentElement.classList.toggle('pdm-film',mobile&&!clip.paused);
   label.textContent=!clip.paused?'Pauzeren':clip.currentTime>0?'Verder afspelen':'Animatie afspelen'
 };
 const assign=src=>{
   if(clip.getAttribute('src'))return;
   clip.preload='auto';clip.muted=true;clip.loop=true;clip.src=src;
 };
 function prepare(){
   if(loading||clip.getAttribute('src'))return;
   if(!mobile){assign(url);return}
   // Cache one complete small MP4 for repeat playback without network seeks.
   loading=fetch(url,{priority:'low'}).then(r=>{
     if(!r.ok)throw Error();
     return r.blob()
   }).then(data=>{
     if(!clip.getAttribute('src'))assign(URL.createObjectURL(data))
   }).catch(()=>assign(url)).finally(sync)
 }
 function play(){
   if(broken||waiting||!clip.paused)return;
   if(!clip.getAttribute('src')){prepare();if(!clip.getAttribute('src'))return}
   waiting=true;
   clip.play().catch(err=>{if(err.name!=='AbortError')enabled=false;update()}).finally(()=>{waiting=false})
 }
 function sync(){
   const obstructed=document.body.classList.contains('menu-open')||document.querySelector('#shop[open]');
   if(!visible||document.hidden||!enabled||obstructed){if(!clip.paused)clip.pause();return}
   play()
 }
 function toggle(){enabled=clip.paused;if(enabled){assign(url);play()}else clip.pause()}
 control.hidden=false;
 control.addEventListener('click',toggle);
 clip.addEventListener('click',toggle);
 for(const event of ['play','pause','loadeddata'])clip.addEventListener(event,update);
 clip.addEventListener('error',()=>{
  if(clip.src.startsWith('blob:')){URL.revokeObjectURL(clip.src);clip.src=url;clip.addEventListener('loadeddata',sync,{once:true});return}
  broken=true;control.hidden=true;document.documentElement.classList.remove('pdm-film');
  const still=new Image();still.src=clip.poster;still.alt=clip.getAttribute('aria-label');still.style='display:block;width:100%;height:auto';clip.replaceWith(still)
 });
 if('IntersectionObserver' in window){
  const warm=new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting&&enabled&&!document.hidden){warm.disconnect();prepare()}
  },{rootMargin:'620px 0px'});
  warm.observe(clip);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(clip)
 }else{visible=true;sync()}
 document.addEventListener('visibilitychange',sync);
 document.addEventListener('DOMContentLoaded',()=>{
  let menu=false;
  new MutationObserver(()=>{let open=document.body.classList.contains('menu-open');if(menu!==open){menu=open;sync()}}).observe(document.body,{attributes:true,attributeFilter:['class']});
  const shop=document.getElementById('shop');
  if(shop)new MutationObserver(sync).observe(shop,{attributes:true,attributeFilter:['open']});
  sync()
 },{once:true});
 motion.addEventListener?.('change',()=>{enabled=!motion.matches&&!navigator.connection?.saveData;sync()});
})();
