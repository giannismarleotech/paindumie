;(()=>{
const style=document.createElement('style');style.textContent=`
.ftr-bot{align-items:center}body .ftr a.pdm-brand{background:transparent!important;box-shadow:none!important;padding:0;transition:filter .35s,transform .35s}
body .ftr .pdm-brand .gt{background:linear-gradient(100deg,#ff953b,#ff488f);background-clip:text;color:transparent}
body .ftr a.pdm-brand:hover{filter:drop-shadow(0 2px 6px #ff5e3855)}
`;document.head.append(style);
const note=document.querySelector('.pdm-noel');
if(!note)return;
document.querySelector('.pdm-snow')?.remove();
note.remove();
})();;(()=>{
const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels'}).format(new Date());
if(!document.querySelector('.pdm-links')||now<'2026-12-23'||now>'2027-01-06')return;
const hero=document.querySelector('.hero'),bar=document.querySelector('.pdm-links');
if(!bar)return;
const css=document.createElement('style');css.textContent=`
.pdm-noel:before,.pdm-noel:after{font-size:0!important}.pdm-noel{position:relative;text-align:center;background:var(--cream);color:var(--choc);padding:38px 24px 32px;overflow:hidden}
.pdm-noel strong{display:block;color:var(--brick);font:400 clamp(44px,5.6vw,80px)/1.1 var(--script);margin-bottom:7px}
.pdm-noel span{display:block;font:400 17px/1.55 var(--sans);max-width:min(490px,62vw);margin:auto}
.pdm-noel:before,.pdm-noel:after{content:'';position:absolute;top:50%;width:17%;height:1px;background:linear-gradient(90deg,transparent,#bc784d)}
.pdm-noel:before{left:4%}.pdm-noel:after{left:auto!important;right:4%;transform:rotate(180deg)}
.pdm-noel em{display:block;color:var(--brick);font:italic 600 21px var(--serif);margin-top:10px}
.pdm-trim{position:absolute;inset:0 0 auto;z-index:1;pointer-events:none}
.pdm-trim svg{display:block;width:100%;height:auto;overflow:visible}
.pdm-trim .light{animation:pdmglow 3.6s ease-in-out infinite alternate;filter:drop-shadow(0 0 5px #ffba43)}
@keyframes pdmglow{from{opacity:.55}to{opacity:1;filter:drop-shadow(0 0 9px #ffbc49)}}
.pdm-trim .cookie{transform-origin:top;animation:sway 6s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-2deg)}to{transform:rotate(2deg)}}
@media(max-width:740px){.pdm-noel span{max-width:100%;font-size:16px}.pdm-noel:before,.pdm-noel:after{display:none}.pdm-trim svg{width:170%;margin-left:-35%}}
@media(prefers-reduced-motion:reduce){.pdm-trim *{animation:none!important}}
.pdm-links button{font:500 17px var(--sans);transition:color .25s,transform .25s}.pdm-links button:hover{transform:translateY(-2px);color:var(--wheat)}
.pdm-snow{pointer-events:none;position:fixed;inset:0;overflow:hidden;z-index:45}
.pdm-snow i{position:absolute;top:-30px;color:white;text-shadow:0 1px 5px #7f542950;animation:pdm-fall linear infinite}
@keyframes pdm-fall{0%{transform:translate(0,-20px);opacity:0}12%,82%{opacity:.68}100%{transform:translate(40px,110vh) rotate(100deg);opacity:0}}

@media(prefers-reduced-motion:reduce){.pdm-snow{display:none}}
.hero-copy .pdm-links button:last-child{color:#ffe0a2}.pdm-links button:last-child:before{content:'✦ ';color:#d39c46}
`;document.head.append(css);
const note=document.createElement('aside');note.className='pdm-noel';
note.innerHTML='<strong>'+(now<'2027-01-01'?'Warme feestdagen!':'Gelukkig nieuwjaar!')+'</strong><span>Bedankt om dit jaar bij ons aan tafel te schuiven. We wensen jullie een heerlijk 2027 vol gezellige momenten samen.<br><em>Veel liefs, Mieke en het team van Pain du Mie</em></span>';
(hero||bar).after(note);

const frame=document.querySelector('.hero-frame');
if(frame){
const trim=document.createElement('div');trim.className='pdm-trim';trim.setAttribute('aria-hidden','true');
let art='<svg viewBox="0 0 1200 170" fill="none"><path d="M0 0 Q150 72 300 0 Q450 72 600 0 Q750 72 900 0 Q1050 72 1200 0" stroke="#bea06a" stroke-width="1.3"/>';
for(let i=0;i<32;i++){
let x=i*37.5+18.75,t=x%300/300,y=144*t*(1-t);
art+='<g transform="translate('+x+' '+y+')"><path d="M0 0v7" stroke="#ddba78" stroke-width="2"/><ellipse class="light" style="animation-delay:-'+(i%5)*.8+'s" cy="10" rx="3" ry="5" fill="'+(i%3?'#ffe9a4':'#ffb765')+'"/></g>';
}
for(const x of [70,1130]){
art+='<g transform="translate('+x+' 26)"><g class="cookie"><path d="M0 0V57" stroke="#eac783" stroke-width="1.5"/><g transform="translate(0 72) rotate('+(x===70?-11:14)+')"><path d="M0 -25L8 -9L26 -7L13 6L16 25L0 16L-16 25L-13 6L-26 -7L-8 -9Z" fill="#b96631" stroke="#844820" stroke-width="5" stroke-linejoin="round"/><path d="M0 -17L6 -5L18 -4L9 5L11 17L0 11L-11 17L-9 5L-18 -4L-6 -5Z" stroke="#fff1d2" stroke-width="2.8" stroke-linejoin="round"/><circle r="3" fill="#fff1d2"/></g><path d="M0 46C-31 25 -20 65 0 46C25 24 26 63 0 46L-9 60M0 46L11 59" stroke="#c75835" stroke-width="4" stroke-linejoin="round"/></g></g>';
}
trim.innerHTML=art+'</svg>';frame.append(trim);
}
if(matchMedia("(max-width:980px), (prefers-reduced-motion:reduce)").matches)return;
const snow=document.createElement('div');snow.className='pdm-snow';snow.setAttribute('aria-hidden','true');
for(let i=0;i<6;i++){let flake=document.createElement('i');flake.textContent=i%6?'•':'❄';flake.style.cssText='left:'+(i*37%100)+'%;font-size:'+(9+i%8)+'px;animation-duration:'+(13+i%9)+'s;animation-delay:-'+(i*7%21)+'s';snow.append(flake)}document.body.append(snow);
})();