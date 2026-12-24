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
.pdm-noel{position:relative;text-align:center;background:radial-gradient(ellipse at 50% 0%,#285044,#132f26);color:#fff2dc;padding:43px 24px 39px;margin:18px clamp(10px,1.4vw,20px) 2px;border-radius:26px;overflow:hidden;isolation:isolate}
.pdm-noel:before{content:'';position:absolute;inset:9px;border:1px solid #e8ba745c;border-radius:19px;pointer-events:none}
.pdm-noel strong{display:block;color:#ffdc9c;font:400 clamp(50px,5.6vw,78px)/1.12 var(--script);margin-bottom:10px}
.pdm-noel span{display:block;font:400 17px/1.55 var(--sans);max-width:min(510px,62vw);margin:auto;text-wrap:pretty}
.pdm-noel em{display:block;color:#ffe0aa;font:italic 600 21px/1.3 var(--serif);margin-top:13px}
.pdm-trim{position:absolute;inset:0 0 auto;z-index:1;pointer-events:none}
.pdm-trim svg{display:block;width:100%;height:auto;overflow:visible}
.pdm-trim .light{fill:#fff0b6}
.pdm-trim:before,.pdm-trim:after,.pdm-noel .pine,.pdm-welcome.festive:before{content:"";position:absolute;top:-2px;left:-2px;width:min(22%,300px);aspect-ratio:1.5;background:url(/img/winter-pine.webp) left top/contain no-repeat;pointer-events:none}
.pdm-trim:after,.pdm-noel .pine:last-child{left:auto;right:-2px;transform:scaleX(-1)}
.pdm-trim:before{width:min(14%,180px)}
.pdm-trim:after{width:min(27%,420px)}
.pdm-welcome.festive:before{width:min(44vw,400px)}
.pdm-noel .pine{z-index:-1;width:min(25%,300px)}
@media(max-width:980px){
 .pdm-trim:before,.pdm-trim:after{width:min(32%,185px)}
 .pdm-trim .light{animation:none!important}
 .pdm-trim svg{width:160%;margin-left:-30%}
 .hero-frame .hero-copy{padding-top:76px!important}
}
@media(max-width:740px){
 .pdm-noel{padding:50px 24px 32px;border-radius:19px;margin-top:12px}
 .pdm-noel:before{border-radius:13px}
 .pdm-noel strong{font-size:clamp(38px,9vw,54px)}
 .pdm-noel span{max-width:100%;font-size:16px}
 .pdm-noel em{font-size:19px}
 .pdm-noel .pine{width:32%}
 .hero-frame .hero-copy{padding-top:clamp(52px,14vw,76px)!important}
}
.pdm-links button{font:500 17px var(--sans);transition:color .25s,transform .25s}.pdm-links button:hover{transform:translateY(-2px);color:var(--wheat)}
.hero-copy .pdm-links button:last-child{color:#ffe0a2}.pdm-links button:last-child:before{content:'✦ ';color:#d39c46}
`;document.head.append(css);
document.querySelector('.pdm-welcome')?.classList.add('festive');
const note=document.createElement('aside');note.className='pdm-noel';
const nextYear=now>='2027-01-01';
note.innerHTML='<i class="pine" aria-hidden="true"></i><strong>'+(nextYear?'Gelukkig nieuwjaar!':'Warme feestdagen!')+'</strong><span>'+(nextYear?'Op een heerlijk 2027, met tijd voor elkaar en een vaste plek aan onze tafel.':'Bedankt om dit jaar bij ons aan tafel te schuiven. We wensen jullie een warme kerst en een heerlijk 2027.')+'<em>Veel liefs, Mieke en het team van Pain du Mie</em></span><i class="pine" aria-hidden="true"></i>';
(hero||bar).after(note);

const frame=document.querySelector('.hero-frame');
if(frame){
const trim=document.createElement('div');trim.className='pdm-trim';trim.setAttribute('aria-hidden','true');
let art='<svg viewBox="0 0 1200 68" fill="none"><defs><radialGradient id="warmHalo"><stop stop-color="#ffcf70" stop-opacity=".7"/><stop offset="1" stop-color="#ffb632" stop-opacity="0"/></radialGradient></defs><g fill="none"><path d="M0 0 Q150 72 300 0 Q450 72 600 0 Q750 72 900 0 Q1050 72 1200 0" stroke="#bea06a" stroke-width="1.3"/>';
for(let i=0;i<32;i++){
let x=i*37.5+18.75,t=x%300/300,y=144*t*(1-t);
art+='<g transform="translate('+x+' '+y+')"><path d="M0 0v7" stroke="#ddba78" stroke-width="2"/><circle cy="10" r="15" fill="url(#warmHalo)"/><ellipse class="light" style="animation-delay:-'+(i%5)*.8+'s" cy="10" rx="3" ry="5" fill="'+(i%3?'#ffe9a4':'#ffb765')+'"/></g>';
}
trim.innerHTML=art+'</g></svg>';frame.append(trim);
}
})();
