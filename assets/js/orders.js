;(()=>{const C=window.PDM,bar=document.querySelector('.pdm-links');if(!C||!bar)return;
const old=document.getElementById('shop');if(old){old.close();old.remove()}

const skin=document.createElement('style');skin.textContent=`
.pdm-links.pdm-links{gap:10px;background:transparent;align-items:center}
.pdm-links.pdm-links button,.shopTrigger{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:500 16px var(--sans);line-height:1.15;border:1px solid var(--brick);background:var(--brick);color:var(--paper);border-radius:40px;padding:12px 19px;cursor:pointer;transition:background .25s,transform .25s}
.pdm-links.pdm-links button:last-child{background:var(--cream);color:var(--brick-d)}
.hero-copy .pdm-links.pdm-links button{background:#281b15b8;color:#fff4db;border-color:#ffe8b788;backdrop-filter:blur(8px)}
.pdm-links.pdm-links button:last-child:before{display:none}
.pdm-links.pdm-links button:hover,.shopTrigger:hover{background:#f3d9ae;color:var(--choc);transform:translateY(-2px)}
.pdm-links svg,.shopTrigger svg,#shop svg{height:21px;width:21px;flex-shrink:0}
.nav .shopLink{color:var(--brick);font-weight:550}
.hdr .nav{gap:clamp(12px,1.45vw,24px)}
#drawer .shopLink{color:#f3d4a0}
#drawer{overflow-y:auto}
#drawer nav a{font-size:clamp(23px,4.8vh,44px)}
#broodjes .shopTrigger{margin:0 auto 25px;display:flex}
#shop{font:400 16px/1.45 var(--sans);background:var(--paper);border-radius:26px;width:min(670px,96vw);max-height:min(92dvh,940px);box-shadow:0 24px 90px #160c0955;color:var(--choc);scrollbar-width:thin;scrollbar-color:#cdb79c transparent}
#shop::backdrop{background:#21160f99;backdrop-filter:blur(5px)}
#shop header{padding:14px 26px;background:var(--cream);font:600 31px/1.1 var(--serif);z-index:4}
#shop header img{width:44px;height:44px;object-fit:contain}
#shop header span{flex:1;margin-left:6px}
#shop form{padding:0 28px 20px}
#shop button{font:500 16px var(--sans);color:var(--brick-d);transition:background .2s,color .2s}
#shop button:hover,#shop button.on,#shop #addGift,#shop #review,#shop button[type=submit]{background:var(--brick);color:white}
#shop button:focus-visible,#shop :is(input,textarea,select):focus{outline:2px solid var(--caramel);outline-offset:3px}
#shop .switcher{display:flex;gap:5px;margin:18px 0;background:var(--cream);border-radius:35px;padding:5px}
#shop .switcher button{flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:9px 5px}
#shop .shopIntro{background:linear-gradient(90deg,#24150fe6,#28170c55),url('img/counter.jpg') center 53%/cover;color:#fff6e8;border-radius:17px;padding:25px 20px;margin:0 0 6px}
#shop .shopIntro strong,#shop .shopTitle{font:600 clamp(28px,4vw,36px)/1.1 var(--serif);display:block;margin:0 0 6px;letter-spacing:-.4px}
#shop .shopIntro small{color:#fce2bd;font-size:15px}
#shop .line{border-color:#e4d7c8;padding:11px 0}
#shop #products .line>span{font-size:18px;font-weight:500;line-height:1.27}
#shop #products small{font:400 15px var(--sans);color:#78513a}
#shop .shopQty{border-radius:32px;background:var(--cream);gap:0;flex-shrink:0}
#shop .shopQty button,#shop #basket button,#shop header button{width:43px;min-height:43px;padding:0;line-height:1;font-size:22px;flex-shrink:0}
#shop .shopQty b{font-weight:500;text-align:center;min-width:28px}
#shop .shopQty button:last-child{border:1px solid #dcbba6}
#shop #products .chosen{color:var(--brick)}
#shop #products .chosen button:last-child{color:white;background:var(--brick)}
#shop .gift{position:relative;background:radial-gradient(ellipse at 10% 110%,#a75932,transparent 70%),#482818;box-shadow:inset 0 0 0 7px #ffffff08,inset 0 0 0 8px #f4d2a274;padding:25px;text-align:center;font:500 16px var(--sans);color:#ffe7c0;overflow:hidden}
#shop .gift strong{display:block;font:400 55px/1.2 var(--script)}
#shop .gift b{display:block;font:600 34px var(--serif);color:white}
#shop .gift em{display:block;font:italic 20px var(--serif);margin-top:5px}
#shop .amounts{display:flex;gap:7px;margin:16px 0}
#shop .amounts button{flex:1;padding:8px 3px}
#shop label{font:500 16px var(--sans);color:var(--choc)}
#shop input,#shop textarea,#shop select{font:400 16px var(--sans);border:1px solid #d7c6b5;border-radius:12px;background:white;color:var(--ink);padding:12px;max-width:100%}
#shop #addGift,#shop button[type=submit]{width:100%;padding:14px}
#shop .bill{padding-top:16px}
#shop #total{font:600 26px var(--serif);margin-bottom:10px}
#shop #checkout p{color:#674633;font:400 15px/1.45 var(--sans);background:var(--cream);padding:16px;border-radius:13px}
#shop #checkout small{font:400 15px var(--sans)}
#shop .dock{display:flex;align-items:center;justify-content:space-between;gap:9px;position:sticky;bottom:-1px;margin:0 -28px -20px;padding:13px 28px max(14px,env(safe-area-inset-bottom));background:#f4ece2;border-top:1px solid #dccabc;z-index:3}
#shop .dock strong{font:600 24px var(--serif)}
#shop #review{padding:12px 19px}
#shop .back{margin:15px 0}
#shop .receipt{padding:25px 5px;line-height:1.65}
#shop #sendHelp{color:#883313;margin-top:12px}
@media(max-width:1050px){.hdr .nav{font-size:14px;gap:10px}.hdr .wrap{gap:10px}}
@media(max-width:620px){
#shop{width:100vw;max-width:100vw;max-height:96dvh;margin:auto 0 0;border-radius:22px 22px 0 0}
#shop header{font-size:25px;padding:10px 15px}#shop form{padding:0 16px 15px}#shop .dock{margin:0 -16px -15px;padding-inline:16px}#shop .switcher{margin:12px 0}
#shop .switcher button{font-size:15px}#shop .shopIntro{padding:17px}
#shop #products .line>span{font-size:16px}
.pdm-links.pdm-links{gap:6px}.pdm-links.pdm-links button{font-size:14px;gap:5px;padding:12px 11px}
.pdm-links svg{width:17px}
}
@media(prefers-reduced-motion:no-preference){#shop[open]{animation:shopIn .32s var(--ease)}@keyframes shopIn{from{opacity:0;transform:translateY(14px)}}}

#shop .shopIntro{position:relative;padding-right:39%;min-height:145px;display:flex;flex-direction:column;justify-content:center;overflow:hidden;perspective:600px}
#shop .shopIntro .bake{width:37%;height:auto;position:absolute;right:2%;top:50%;transform:translateY(-47%) rotateY(-12deg);filter:drop-shadow(3px 12px 8px #17080488)}
#shop .gift{background:radial-gradient(ellipse at 10% 110%,#a75932,transparent 70%),#482818;transform-origin:center}
#shop .gift:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(112deg,transparent 35%,#fff5cd30,transparent 65%);transform:translateX(-100%)}
#drawer{justify-content:safe flex-end}
@media(max-width:620px){#shop .shopIntro{min-height:122px;padding-right:38%}#shop .shopIntro strong{font-size:26px}#shop .shopIntro small{font-size:14px}}
@media(prefers-reduced-motion:no-preference){
#shop[open] .bake g[style]{animation:bakeLayer .85s var(--ease) both}
#shop[open] .shopIntro .bake{animation:bakeFloat 5s ease-in-out infinite alternate}
#shop[open] .gift{animation:giftOpen .6s var(--ease) both}
#shop[open] .gift:after{animation:foil 1.45s ease-out .25s}
#shop[open] #products .line,#shop[open] .bill{animation:rowIn .35s var(--ease) backwards}
#shop .shopQty button:active{transform:scale(.88)}
@keyframes bakeLayer{from{transform:translateY(var(--lift));opacity:0}to{transform:none;opacity:1}}
@keyframes bakeFloat{to{transform:translateY(-53%) rotateY(12deg) rotateZ(4deg)}}
@keyframes giftOpen{from{opacity:0;transform:perspective(650px) rotateX(-15deg) translateY(10px)}to{opacity:1;transform:none}}
@keyframes foil{to{transform:translateX(100%)}}
@keyframes rowIn{from{opacity:0;transform:translateY(7px)}}
}

main .pdm-links.pdm-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(100%,370px);gap:10px;padding:0;margin:20px auto}
main .hero-copy .pdm-links.pdm-links{margin:24px auto 0}
main .pdm-links.pdm-links button,main .hero-copy .pdm-links.pdm-links button{width:100%;height:50px;padding:0 10px;background:var(--brick);color:white;border:1px solid transparent;box-shadow:0 3px 9px #35170815;font:500 17px/1 var(--sans);gap:9px;white-space:nowrap}
main .pdm-links.pdm-links button:last-child,main .hero-copy .pdm-links.pdm-links button:last-child{background:var(--cream);border-color:#d6b79c;color:var(--choc)}
main .pdm-links.pdm-links button:hover{background:var(--brick-d);color:white}
main .pdm-links.pdm-links button:last-child:hover{background:#ffe5bd;color:var(--choc)}
@media(max-width:600px){
main .pdm-links.pdm-links{gap:8px;max-width:340px}
main .pdm-links.pdm-links button,main .hero-copy .pdm-links.pdm-links button{height:47px;font-size:15px;gap:6px;padding:0 4px}
#shop{overflow-x:hidden;overscroll-behavior:contain;max-height:96svh;max-height:96dvh}
#shop button{touch-action:manipulation;min-height:44px}
#shop .line>span,#shop .line>div{min-width:0}
#shop #products .line>span{overflow-wrap:anywhere}
#shop #day,#shop #hour{width:100%;min-width:0;min-height:48px}
#shop #checkout{padding-bottom:env(safe-area-inset-bottom)}
#shop #review{font-size:15px;padding-inline:14px}
#shop #basket .line{font-size:15px}
#shop .switcher button{font-size:15px}
}
@media(max-width:360px){#shop .switcher svg{display:none}main .pdm-links svg{width:15px}#shop .shopQty b{min-width:20px}#shop .shopIntro strong{font-size:22px}}

main .hero-copy .hero-actions,main .hero-copy .pdm-links.pdm-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(100%,424px);margin:10px auto 0;padding:0;gap:10px}
main .hero-copy .hero-actions{margin-top:24px;animation-delay:1.35s}
main .hero-copy .hero-actions .btn,main .hero-copy .pdm-links.pdm-links button{height:50px;padding:0 10px;font:500 17px/1.1 var(--sans);text-shadow:none;white-space:nowrap;gap:8px}
main .hero-copy .hero-actions .btn-brick{background:#a44c2d;box-shadow:0 4px 16px #30130940}
main .hero-copy .hero-actions .btn-brick:hover{background:#843a20}
main .hero-copy .pdm-links.pdm-links button{color:var(--cream);background:#24171096;border:1px solid #f4ece29c;backdrop-filter:blur(8px)}
main .hero-copy .pdm-links.pdm-links button:hover{background:var(--cream);color:var(--choc)}
@media(max-width:980px){
.hdr .hdr-cta .btn[href="/reserveren"]{display:inline-flex;min-height:44px;padding:0 16px;font-size:15px;white-space:nowrap}
.hdr .hdr-cta{gap:8px}
}
@media(max-width:600px){
main .hero-copy .hero-actions,main .hero-copy .pdm-links.pdm-links{gap:8px;margin-top:8px;max-width:380px}
main .hero-copy .hero-actions{margin-top:18px}
main .hero-copy .hero-actions .btn,main .hero-copy .pdm-links.pdm-links button{font-size:clamp(14px,3.8vw,16px);height:47px;padding:0 3px;gap:5px}
.hero .hero-copy{padding-inline:13px;top:clamp(32px,6svh,64px)}
.hero .hero-frame{min-height:570px}
}
@media(max-width:390px){.hero-actions a svg,.hdr .hdr-cta .btn svg{display:none}.hdr .hdr-cta .btn[href="/reserveren"]{padding:0 11px;font-size:14px}}
@media(max-width:350px){.hero .hero-frame{min-height:620px}.hdr .hdr-cta{gap:4px}main .hero-copy .hero-actions .btn{font-size:13px}}
`;document.head.append(skin);
const heroActions=document.querySelector('.hero-actions');
if(heroActions){heroActions.after(bar);
const reserve=heroActions.querySelector('a[href="/reserveren"]');
if(reserve){heroActions.prepend(reserve);reserve.className='btn btn-brick';reserve.innerHTML='<svg aria-hidden="true"><use href="#i-cal"></use></svg>Reserveer je tafel'}
const menu=heroActions.querySelector('a[href="/kaart"]');if(menu)menu.className='btn btn-ghost'}
else{const intro=bar.parentElement.querySelector(':scope > .lede,:scope > p[data-e="t2"],:scope > .meta');if(intro)intro.after(bar)}
const icon=gift=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+(gift?'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C1 8 6 -4 12 8C18 -4 23 8 12 8':'M2 9h20l-3 11H5zM6 9l4-6M18 9l-4-6M10 13v3M14 13v3')+'"/></svg>';
bar.lastChild.innerHTML=icon(true)+'Cadeaubon';
for(const nav of document.querySelectorAll('.hdr .nav,#drawer nav')){
for(const gift of [false,true]){
const a=document.createElement('a');a.textContent=gift?'Cadeaubon':'Bestellen';a.href=gift?'#cadeaubon':'#bestellen';a.className='shopLink';
a.onclick=e=>{e.preventDefault();const burger=document.getElementById('burger');if(burger?.getAttribute('aria-expanded')==='true')burger.click();openShop(gift)};
nav.querySelector('a[href="/contact"],a[href="contact.html"]')?.before(a)
}}
const title=document.querySelector('#broodjes .k-title');
if(title){const b=document.createElement('button');b.type='button';b.className='shopTrigger';b.innerHTML=icon(false)+'Online bestellen';b.onclick=()=>openShop(false);title.after(b)}

const sandwich=`<svg class="bake" viewBox="0 0 240 158" aria-hidden="true">
<defs>
<linearGradient id="crust" x2=".2" y2="1"><stop stop-color="#fff1bc"/><stop offset=".37" stop-color="#efb457"/><stop offset=".78" stop-color="#c47528"/><stop offset="1" stop-color="#8e4119"/></linearGradient>
<linearGradient id="crumb" x2="0" y2="1"><stop stop-color="#fff2b8"/><stop offset="1" stop-color="#dfa55d"/></linearGradient>
<linearGradient id="leaf" x2=".3" y2="1"><stop stop-color="#d4d973"/><stop offset=".6" stop-color="#859339"/><stop offset="1" stop-color="#475726"/></linearGradient>
<linearGradient id="fold" x2=".15" y2="1"><stop stop-color="#ffceae"/><stop offset=".47" stop-color="#dd8060"/><stop offset="1" stop-color="#9d4131"/></linearGradient>
<g id="slice"><ellipse rx="35" ry="12" cy="5" fill="#912c18"/><ellipse rx="35" ry="11" fill="#f06437"/><ellipse rx="29" ry="8" fill="#c73b20" stroke="#ff9e62" stroke-width="2"/><path d="M-14 -6Q0 3 19 -6M-12 5Q0 -2 14 6" fill="none" stroke="#ffa17a" stroke-width="3"/></g>
</defs>
<g transform="rotate(-12 120 80)">
<g style="--lift:12px"><path fill="url(#crust)" d="M17 86Q9 116 38 124Q120 139 201 120Q224 114 222 85Z"/><ellipse cx="120" cy="89" rx="103" ry="22" fill="url(#crumb)"/></g>
<g style="--lift:-7px"><path d="M16 81Q4 90 22 96Q18 110 43 102Q50 118 72 102Q79 94 93 108Q110 120 121 103Q130 94 147 107Q166 117 172 103Q176 93 198 101Q212 108 214 95Q238 88 215 78L133 64Z" fill="url(#leaf)" stroke="#657732" stroke-width="2"/></g>
<g style="--lift:-16px"><path fill="url(#fold)" d="M24 72Q7 98 54 93T114 97Q148 102 161 92T211 91Q226 88 214 71L131 59Z"/><path fill="#ffe187" d="M19 73L79 105L116 85L167 101L223 74L143 53Z"/><path fill="#eca53f" d="M19 73L79 105L116 85L79 100Z"/></g>
<g style="--lift:-24px"><use href="#slice" x="55" y="71"/><use href="#slice" x="122" y="74"/><use href="#slice" x="184" y="69"/></g>
<g style="--lift:-34px"><path fill="url(#leaf)" d="M14 62Q1 75 29 76Q39 65 54 75T85 76Q97 65 109 76T142 75Q151 66 172 74T204 71Q238 79 218 55Z"/>
<path fill="url(#crust)" d="M16 57C30 17 74 25 99 23C125 18 153 22 177 23Q217 25 224 54C229 78 24 83 16 62Z"/>
<path d="M61 29Q81 34 85 60Q77 42 48 34M115 24Q138 36 137 57Q127 35 101 27M165 26Q190 37 187 53Q172 32 150 26" fill="#a8531f"/>
<path d="M50 34Q70 38 78 53M102 27Q122 35 131 51M151 26Q171 34 180 47" fill="none" stroke="#ffe0a0" stroke-width="5" stroke-linecap="round"/>
<path d="M31 52l4 -2m9 10 5 1m36 -28 4 2m4 18 6 -1m10 -10 3 2m40 8 5 -2m-11 -16 4 1m47 9 5 2m-29 12 4 1m-72 3 4 -1" stroke="#ffe9b2" stroke-width="3" stroke-linecap="round"/></g></g></svg>`;
const items=[["Smos kaas · wit",550,0,""],["Smos ham · wit",570,0,""],["Smos kaas + ham · wit",600,0,""],["Smos krab · wit",700,0,""],["Smos préparé · wit",600,0,""],["Smos kip curry · wit",600,0,""],["Smos tonijn · wit",650,0,""],["Martino · wit",600,0,""],["Tonijntino · wit",650,0,""],["Zalm · wit",700,0,"Kruidenkaas en waterkers"],["Smos tonijn pikant · wit",650,0,""],["Brie · wit",700,0,"Honing, noten en rucola"],["Préparé deluxe · wit",750,0,"Zongedroogde tomaat, Parmezaan, truffelmayonaise en rucola"],["Serrano deluxe · wit",750,0,"Zongedroogde tomaat, Parmezaan, truffelmayonaise en rucola"],["Avocado · wit",750,0,"Ei, hummus en rucola"],["Jolientje · wit",750,0,"Gebakken kip, currydressing, ananas, maïs en rucola"],["Melleke · wit",650,0,"Eiersalade met spek en waterkers"],["Gezond · wit",600,0,"Groenten en mayonaise"],["Mara · wit",750,0,"Gebakken kip, wortel, ei en BBQ-saus"],["Mexicano met samuraisaus · wit",700,0,"Warme Mexicano, sla, tomaat, ui en augurk"],["Mexicano met andalousesaus · wit",700,0,"Warme Mexicano, sla, tomaat, ui en augurk"],["Mie · wit",750,0,"Brie, mayo, honing, ei, rucola en pijnboompitten"],["Kiki · wit",850,0,"Truffelmayo, serranoham, ei, Parmezaan en rucola"],["Cruz · wit",900,0,"Mozzarella, rosbief, groene pesto, pijnboompitten, zongedroogde tomaten, Parmezaan en rucola"],["Caprese · wit",700,0,"Mozzarella, groene pesto, tomaat en rucola"],["Hawai · wit",750,0,"Kippenblokjes, ananas, cocktailsaus en rucola"],["Kip Caprese · wit",800,0,"Kippenblokjes, mozzarella, pesto en tomaat"],["Italiaantje · wit",800,0,"Mozzarella, pesto, gandaham en rucola"],["Juliette · wit",850,0,"Brie, zalm, tartaar, gesnipperde ui en rucola"],["Joppientje · wit",850,0,"Kip, Parmezaan, gedroogde uitjes, spek en zoete joppiesaus"],["Smos kaas · grof",550,0,""],["Smos ham · grof",570,0,""],["Smos kaas + ham · grof",600,0,""],["Smos krab · grof",700,0,""],["Smos préparé · grof",600,0,""],["Smos kip curry · grof",600,0,""],["Smos tonijn · grof",650,0,""],["Martino · grof",600,0,""],["Tonijntino · grof",650,0,""],["Zalm · grof",700,0,"Kruidenkaas en waterkers"],["Smos tonijn pikant · grof",650,0,""],["Brie · grof",700,0,"Honing, noten en rucola"],["Préparé deluxe · grof",750,0,"Zongedroogde tomaat, Parmezaan, truffelmayonaise en rucola"],["Serrano deluxe · grof",750,0,"Zongedroogde tomaat, Parmezaan, truffelmayonaise en rucola"],["Avocado · grof",750,0,"Ei, hummus en rucola"],["Jolientje · grof",750,0,"Gebakken kip, currydressing, ananas, maïs en rucola"],["Melleke · grof",650,0,"Eiersalade met spek en waterkers"],["Gezond · grof",600,0,"Groenten en mayonaise"],["Mara · grof",750,0,"Gebakken kip, wortel, ei en BBQ-saus"],["Mexicano met samuraisaus · grof",700,0,"Warme Mexicano, sla, tomaat, ui en augurk"],["Mexicano met andalousesaus · grof",700,0,"Warme Mexicano, sla, tomaat, ui en augurk"],["Mie · grof",750,0,"Brie, mayo, honing, ei, rucola en pijnboompitten"],["Kiki · grof",850,0,"Truffelmayo, serranoham, ei, Parmezaan en rucola"],["Cruz · grof",900,0,"Mozzarella, rosbief, groene pesto, pijnboompitten, zongedroogde tomaten, Parmezaan en rucola"],["Caprese · grof",700,0,"Mozzarella, groene pesto, tomaat en rucola"],["Hawai · grof",750,0,"Kippenblokjes, ananas, cocktailsaus en rucola"],["Kip Caprese · grof",800,0,"Kippenblokjes, mozzarella, pesto en tomaat"],["Italiaantje · grof",800,0,"Mozzarella, pesto, gandaham en rucola"],["Juliette · grof",850,0,"Brie, zalm, tartaar, gesnipperde ui en rucola"],["Joppientje · grof",850,0,"Kip, Parmezaan, gedroogde uitjes, spek en zoete joppiesaus"],["Chocolade ingebakken",180,1,""],["Crème ingebakken",180,1,""],["Ronde rozijnen",180,1,""],["Amandel",180,1,""],["Frangipane",180,1,""],["Droge strik",180,1,""],["Confituur",180,1,""],["Appel",180,1,""],["Krieken",180,1,""],["Croissant",185,1,""],["Crème chocolade",195,1,""],["Crème suiker",195,1,""],["Toep",210,1,"Enkel op zondag"],["Pistolet wit",85,2,""],["Pistolet grof",90,2,""],["Pistolet tijger",90,2,""],["Vloerkes",90,2,""],["Keizer",90,2,""],["Prokorn",95,2,""],["Kruiden",95,2,""],["Vita +",95,2,""],["Peper en zout",100,2,""],["Boterpistolet",100,2,""],["Piot chocolade",100,2,""],["Piot rozijnen",100,2,""],["Wit pannen",310,3,""],["Grof pannen",310,3,""],["Maya",330,3,""],["Volkoren",320,3,""],["Multigranen",340,3,""],["Deens grof",315,3,""],["Deens wit",315,3,""],["Galet",315,3,""],["Boeren wit",315,3,""],["Boeren grof",315,3,""],["Vita + haver",380,3,""],["Vita crunchy",380,3,""],["Fjord",375,3,""],["Polder",330,3,""],["Zwarte woud",330,3,""],["Waldkorn",350,3,""],["Waldkorn deluxe",370,3,""],["Tijger wit",320,3,""],["Tijger grof",320,3,""],["Klein wit",220,4,""],["Klein grof",220,4,""],["Klein tijger wit",230,4,""],["Klein tijger grof",230,4,""],["Klein boeren wit",220,4,""],["Klein boeren grof",220,4,""],["Klein Maya",230,4,""],["Klein multigranen",250,4,""],["Klein Koala",330,4,""],["Klein volkoren",230,4,""],["Groot rozijnen",560,5,"Vrijdag, zaterdag en zondag"],["Klein rozijnen",390,5,"Vrijdag, zaterdag en zondag"],["Appelbrood",390,5,"Vrijdag, zaterdag en zondag"],["Suikerbrood",390,5,"Vrijdag, zaterdag en zondag"],["Stokbrood wit",250,6,""],["Stokbrood multi",250,6,""],["Stokbrood vloergebakken",390,6,""],["Sandwich",90,7,""],["Éclair",310,8,""],["Tompouce",310,8,""],["Boules de Berlin",270,8,""],["Broodpudding",250,8,""],["Rijstspie",310,8,""],["Flanspie",310,8,""],["Brésiliennespie",400,8,""],["Bokkenpoot",360,8,""],["Mattentaart",330,8,""],["Blokje marsepein",470,9,""],["Blokje ganache",470,9,""],["Merengue",470,9,""],["Rond marsepein",470,9,""],["Frambozentaartje",500,9,""],["Fruittaartje",470,9,""],["Curryrol",300,10,""],["Pizzabaguette",400,10,""],["Beker warme dagsoep",350,10,""],["Supplement ansjovis",100,10,"Bij een belegd broodje"],["Worstenbrood",400,11],["Dubbel worstenbrood",450,11],["Appelbol",450,11]];
const euro=c=>(c/100).toLocaleString('nl-BE',{style:'currency',currency:'EUR'});
const d=document.createElement('dialog');d.id='shop';d.setAttribute('aria-label','Bestellen bij Pain du Mie');document.body.append(d);
d.innerHTML=`<header><img src="img/logo-head.webp" alt=""><span id="shopHeading">Bestellen</span><button type="button" aria-label="Sluiten">×</button></header>
<form method="dialog">
<div class="switcher" id="switcher"><button type="button" id="foodTab">${icon(false)}Broodjes</button><button type="button" id="giftTab">${icon(true)}Cadeaubon</button></div>
<section id="foodPane" style="padding-top:16px"><div class="browse"><div class="shopIntro">${sandwich}<strong>Vers uit Bazel.</strong></div><small>Bestel vóór 14 uur voor morgen. Gratis afhalen of levering in Bazel op zondag van 8 tot 10 uur voor € 2,50.</small><style>#shop .payHint{background:#e8eee6;color:#21473a;border:1px solid #c8d6c6;border-radius:14px;padding:12px 14px;display:grid;gap:4px;margin:12px 0;font:500 14px/1.35 var(--sans)}
#shop .payHint strong{font:600 19px/1.2 var(--serif);display:flex;align-items:center;gap:8px}
#shop .payHint strong:before{content:'✓';font:600 15px var(--sans);background:#25493b;color:white;border-radius:100%;width:23px;height:23px;display:grid;place-items:center}
#shop .payHint span{font-size:13px}#shop #payCheck{color:#335143;font:500 14px/1.4 var(--sans);margin-bottom:9px}
#shop #total{font:600 24px/1.25 var(--serif)}
#shop #security{margin:8px 0;max-width:100%}#shop #sendHelp:not([hidden]){display:block;color:#892e1e;padding:12px;background:#ffede0;border-radius:10px}
#shop .summaryBox small{display:block;margin-top:8px;line-height:1.45}#shop{width:min(1080px,96vw);max-width:96vw;max-height:94dvh;padding:0}
#shop #foodPane:not([hidden]){display:grid;grid-template-columns:252px minmax(0,1fr);gap:22px}
#shop .browse,#shop .pick,#shop .giftForm,#shop .summaryBox,#shop #checkout{min-width:0}
#shop .browse .shopIntro{min-height:110px;padding:14px 40% 14px 14px;margin:0}
#shop .browse .shopIntro strong{font-size:25px}
#shop .browse small,#shop #pickup small{display:block;font-size:14px;line-height:1.35;margin-top:8px}
#shop #lostMonday{font-size:14px;border:0}
#shop #products{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
#shop #products .line{display:flex;align-items:center;justify-content:space-between;gap:6px;border:1px solid #e6d9c9;border-radius:16px;background:#fffcf6;padding:12px;min-width:0;animation:none}
#shop #products .line.chosen{border-color:var(--brick);background:#fff5e8}
#shop #products .line>span{font-size:16px}
#shop #products small{font-size:13px;line-height:1.32;margin-top:3px}
#shop #products small:last-child{font-size:15px;font-weight:600}
#shop .shopQty button{width:37px;min-height:40px}
#shop .shopQty b{min-width:22px}
#shop .sNav{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:0 0 12px}
#shop .sNav button{background:#28483d;color:white;border:0;padding:10px 15px;border-radius:20px;font-size:14px}
#shop .sNav button:disabled{background:#ede5da;color:#706257;cursor:default}
#shop #pageCount{font-size:14px;text-align:center}
#shop .browse label,#shop .giftForm label,#shop #checkout label{display:block;margin:10px 0 0}
#shop :is(label input,label textarea,label select){width:100%;display:block;box-sizing:border-box;margin-top:4px}
#shop #giftPane:not([hidden]),#shop #bill:not([hidden]){display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:32px;padding:22px 0;align-items:start}
#shop .gift{display:flex;flex-direction:column;justify-content:center;min-height:235px;overflow-wrap:anywhere;border-radius:19px;margin:0 0 15px}
#shop .giftForm .amounts{margin:8px 0}
#shop .giftForm textarea{height:74px;resize:vertical}
#shop #addGift{margin-top:12px}
#shop #basket{max-height:42dvh;overflow:auto}
#shop #checkout .shopTitle{margin-top:8px!important;font-size:26px}
#shop #checkout p{font-size:15px}
#shop .summaryBox{background:#f5ecdf;border-radius:18px;padding:18px}
#shop #checkout select,#shop #checkout input{padding:9px!important}
#shop .customerFields{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}
#shop .customerFields label:nth-child(2){grid-column:1/-1;grid-row:2}
@media(max-width:980px){#shop #products{grid-template-columns:1fr}#shop .customerFields{display:block}}
@media(max-width:740px){#shop{width:100%;max-width:100%;max-height:96dvh}#shop #foodPane:not([hidden]),#shop #giftPane:not([hidden]),#shop #bill:not([hidden]){display:block;padding-top:10px!important}
#shop .browse .shopIntro{min-height:82px!important}#shop .browse label{margin:5px 0}#shop .browse .choose,#shop .browse input{padding:9px}
#shop .sNav{margin:10px 0}#shop #products .line{padding:10px}#shop .gift{min-height:140px;padding:14px;margin:0 0 8px}#shop .gift strong{font-size:38px}#shop .gift b{font-size:27px}#shop .summaryBox{padding:12px;margin-bottom:12px}#shop .browse #lostMonday{padding:8px!important;margin:6px 0!important}#shop .browse #lostMonday br{display:none}#shop #basket{max-height:none}}</style><style>#shop .line[hidden],#shop [hidden]{display:none!important}#shop .choose{display:block;width:100%;padding:12px;border:1px solid #87988d;border-radius:12px;font:inherit;font-size:16px;background:#fffdf6;color:#173b33}#shop .line span{min-width:0;overflow-wrap:anywhere}#shop .shopQty{flex-shrink:0}#shop .line small{display:block;line-height:1.45}</style><div class="payHint"><strong>Betaal online</strong><span>Bancontact, kaart of Belfius via Mollie</span></div><button hidden type="button" id="lostMonday" style="width:100%;margin:12px 0;padding:14px;background:#22473d;color:#fff9ed;border-radius:14px;line-height:1.55">Verloren Maandag · 11 januari<br>Bestel worstenbrood en appelbollen →</button><small hidden id="lostInfo">Enkel voor maandag 11 januari 2027. Bestel apart vóór 14 uur op zondag 10 januari. We bevestigen het uur nog.</small><label>Assortiment<select id="groupChoice" class="choose"><option value="0">Belegde broodjes</option><option value="1">Koffiekoeken</option><option value="2">Pistolets</option><option value="3">Brood</option><option value="4">Klein brood</option><option value="5">Zoete broden</option><option value="6">Stokbroden</option><option value="7">Sandwiches</option><option value="8">Drooggebak</option><option value="9">Gebak</option><option value="10">Extra’s</option></select></label><div id="breadOptions"><label>Broodsoort<select class="choose" id="breadChoice"><option value="wit">Wit brood</option><option value="grof">Grof brood</option></select></label><small>Broodje van de week · <a href="tel:+32498482256">Bel voor de suggestie en prijs</a></small></div><label>Zoek in deze rubriek<input id="productSearch" type="search" placeholder="Naam of ingrediënt" autocomplete="off"></label></div><div class="pick"><div class="sNav"><button type="button" id="prevSet">‹ Vorige</button><span id="pageCount" aria-live="polite"></span><button type="button" id="nextSet">Volgende ›</button></div><div id="products"></div></div></section>
<section id="giftPane" hidden><div><div class="gift">Pain du Mie · Bazel<strong>Cadeaubon</strong><b id="giftPrice">€ 25,00</b><em id="preview">Voor iemand bijzonder</em></div><div class="payHint"><strong>Betaal online</strong><span>Bancontact, kaart of Belfius via Mollie</span></div><small>Na betaling staat je cadeaubon meteen klaar als pdf met QR-code. Download hem om af te drukken of digitaal door te sturen.</small></div><div class="giftForm"><strong class="shopTitle">Kies je bedrag</strong><div class="amounts">${[15,25,50,100].map(n=>`<button type="button" data-value="${n}">€ ${n}</button>`).join("")}</div>
<label>Of kies zelf een bedrag in euro<input id="valueGift" form="giftOnly" type="number" max="9999" min="1" step="1" value="25" inputmode="numeric"></label>
<label>Voor wie? (optioneel)<input id="recipient" form="giftOnly" maxlength="60"></label><label>Persoonlijke boodschap (optioneel)<textarea id="wish" form="giftOnly" maxlength="240"></textarea></label>
<button type="button" id="addGift">Naar overzicht en betaling</button></div></section>
<div id="bill" class="bill" hidden><div class="summaryBox"><button type="button" class="back" id="backShop">Verder kiezen</button><strong class="shopTitle">Jouw bestelling</strong><div id="basket" aria-live="polite"></div><div id="total" class="line"></div><div class="payHint"><strong>Betaal online</strong><span>Bancontact, kaart of Belfius via Mollie</span></div><small>Controleer je keuze vóór je betaalt. Alleen na een geslaagde betaling is je bestelling definitief. Je krijgt een bestelnummer en een overzicht dat je kunt bewaren.</small>
</div><div id="checkout" hidden><div id="pickup"><small id="rangeNote"></small><label>Gewenste dag · bestel vóór 14 uur voor morgen<select id="day" style="display:block;width:100%;padding:12px;font-size:16px"></select></label><small>Levering enkel op zondag van 8 tot 10 uur in Bazel. Op andere dagen kan je alleen afhalen.</small><label>Hoe ontvang je je bestelling?<select class="choose" id="modeChoice"><option value="">Afhalen in Bazel · gratis</option><option value="delivery">Levering enkel in Bazel · € 2,50</option></select></label><label id="addressBox" hidden>Straat en huisnummer in 9150 Bazel<input id="address" maxlength="164" minlength="3" placeholder="Voorbeeldstraat 12"><small>Levering enkel in 9150 Bazel. We bevestigen het tijdstip na je aanvraag.</small></label><label><span id="hourLabel">Gewenst afhaaluur</span><input type="time" id="hour"></label><small id="pickupPlace">Kruibekestraat 58, 9150 Bazel</small></div>
<strong class="shopTitle" style="margin-top:22px">Je gegevens</strong><div class="customerFields"><label>Je naam<input name="Naam" required maxlength="80" autocomplete="name" pattern=".*\\S.*"></label><label>Je e-mailadres<input type="email" name="email" required autocomplete="email" maxlength="160"></label><label>Telefoon (optioneel)<input type="tel" name="Telefoon" autocomplete="tel" maxlength="28"></label></div>
<p>Je betaalt nu niets.</p>
<small>Vragen? Bel 0498 48 22 56. <a style="text-decoration:underline" href="mailto:paindumie.bazel@gmail.com">Hulp nodig?</a></small>
<div id="security"></div><div role="status" id="payCheck"></div><button type="submit">Betaal online</button><textarea id="copyOrder" readonly hidden aria-label="Kopie van je aanvraag" rows="8"></textarea><small id="sendHelp" hidden></small></div></div><div id="dock" class="dock" hidden><strong id="dockPrice"></strong><button type="button" id="review">Bekijk mandje</button></div></form>`;
const q=id=>d.querySelector('#'+id), f=d.querySelector('form'), counts=items.map(()=>0), gifts=[];
d.querySelector('header button').onclick=()=>d.close();
let lastGift=false;
const savedFood=items.map(()=>0), savedGifts=[],keys=[crypto.randomUUID(),crypto.randomUUID()];
d.setAttribute('aria-labelledby','shopHeading');
let proof='',widget=null,loadingWidget=false;
function verifyBuyer(){
if(widget!==null||loadingWidget)return;
q('payCheck').textContent='Beveiligingscontrole loopt…';
function show(){
loadingWidget=false;
widget=window.turnstile.render(q('security'),{sitekey:'0x4AAAAAAHEYJiaFC4czt9CG',action:'checkout',language:'nl',appearance:'interaction-only',size:'flexible',
callback:t=>{proof=t;q('payCheck').textContent='Controle voltooid';q('sendHelp').hidden=true},
'expired-callback':()=>{proof='';q('payCheck').textContent='Controle wordt vernieuwd…'},
'error-callback':()=>{proof='';q('payCheck').textContent='De controle lukt niet. Vernieuw de pagina of bel 0498 48 22 56.';return true}})}
if(window.turnstile){show();return}
loadingWidget=true;const el=document.createElement('script');el.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';el.onload=show;el.onerror=()=>{loadingWidget=false;q('payCheck').textContent='Controle niet geladen. Controleer je verbinding.'};document.head.append(el)
}
function review(){q('foodPane').hidden=q('giftPane').hidden=q('switcher').hidden=q('dock').hidden=true;q('bill').hidden=false;verifyBuyer();q('shopHeading').textContent=lastGift?'Jouw cadeaubon':'Mijn mandje';d.scrollTop=0;}
q('review').onclick=review;q('backShop').onclick=()=>tab(lastGift);
function tab(g){lastGift=g;q('shopHeading').textContent=g?'Cadeaubon':'Online bestellen';q('switcher').hidden=true;q('bill').hidden=true;q('dock').hidden=q('checkout').hidden;q('giftPane').hidden=!g;q('foodPane').hidden=g;q('giftTab').setAttribute('aria-pressed',String(g));q('foodTab').setAttribute('aria-pressed',String(!g));q('giftTab').classList.toggle('on',g);q('foodTab').classList.toggle('on',!g);d.scrollTop=0}

function openShop(g){if(!q("bill")){location.reload();return}if(submit.disabled)return;
if(lastGift!==g){
if(lastGift){savedGifts.splice(0,savedGifts.length,...gifts);gifts.length=0;counts.splice(0,counts.length,...savedFood)}
else{savedFood.splice(0,savedFood.length,...counts);counts.fill(0);gifts.splice(0,gifts.length,...savedGifts)}
}
requestId=keys[+g];tab(g);render();q('review').textContent=g?'Bekijk bon':'Bekijk mandje';q('backShop').textContent=g?'Nog een bon toevoegen':'Verder kiezen';q('bill').querySelector('.shopTitle').textContent=g?'Overzicht':'Jouw bestelling';
d.showModal();d.scrollTop=0}
bar.firstChild.onclick=()=>openShop(false);bar.lastChild.onclick=()=>openShop(true);
const timeBE=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
const days={}, eventDay='2027-01-11', isSpecial=()=>counts.slice(141).some(Boolean);
function firstOrderDay(stamp){const d=new Date(stamp.slice(0,10)+'T12:00Z');d.setUTCDate(d.getUTCDate()+(Number(stamp.slice(11,13))>=14?2:1));return d.toISOString().slice(0,10)}
if(firstOrderDay(timeBE())<=eventDay){
q('lostMonday').hidden=false;
q('groupChoice').add(new Option('Verloren Maandag · 11 januari','11'),1);
days[eventDay]=['07:00','18:00'];
q('day').add(new Option('Maandag 11 januari 2027',eventDay));
q('lostMonday').onclick=()=>{q('groupChoice').value='11';q('groupChoice').onchange();q('groupChoice').scrollIntoView({block:'center'})};
}
for(let i=1;i<=30;i++){const date=new Date(timeBE().slice(0,10)+'T12:00Z');date.setUTCDate(date.getUTCDate()+i);const iso=date.toISOString().slice(0,10),hours=C.hours[date.getUTCDay()];if(iso<firstOrderDay(timeBE())||!hours||C.reservations.closedDates.includes(iso)||iso+' '+hours[1]<=timeBE())continue;days[iso]=hours;q('day').add(new Option(date.toLocaleDateString('nl-BE',{weekday:'long',day:'numeric',month:'long'})+' · '+hours.join('–'),iso))}
const method=q('modeChoice'),deliveryOption=method.options[1];
function syncDelivery(){
const date=q('day').value,canDeliver=new Date(date+'T12:00Z').getUTCDay()===0;
if(!canDeliver){method.value='';deliveryOption.remove()}else if(!deliveryOption.parentNode)method.add(deliveryOption);
const h=method.value?['08:00','10:00']:days[date],hour=q('hour');
if(h){hour.min=h[0];hour.max=h[1];if(hour.value<h[0]||hour.value>h[1])hour.value=''}
hour.setCustomValidity('');
q('hourLabel').textContent=method.value?'Leveruur · 08.00 tot 10.00 uur':'Gewenst afhaaluur';
}
q('day').onchange=()=>render();
items.forEach(([name,price],i)=>{const row=document.createElement('div');row.className='line';row.style.animationDelay=(i%10*4)+'ms';row.innerHTML='<span>'+name+(items[i][3]?'<small>'+items[i][3]+'</small>':'')+'<small>'+euro(price)+'</small></span><div class="shopQty"><button type="button" aria-label="Minder '+name+'">−</button><b>0</b><button type="button" aria-label="Meer '+name+'">+</button></div>';row.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{if(j&&counts.some(Boolean)&&isSpecial()!==(i>=141)){alert('Bestel de producten voor Verloren Maandag apart. Rond eerst je huidige bestelling af of maak je mandje leeg.');return}counts[i]=Math.min(99,Math.max(0,counts[i]+(j?1:-1)));row.querySelector('b').textContent=counts[i];render()});q('products').append(row)});
let pageIndex=0;
function filterShop(reset=true){
if(reset!==false)pageIndex=0;
const c=+q('groupChoice').value,fold=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),term=fold(q('productSearch').value.trim());
q('lostInfo').hidden=c!==11;q('breadOptions').hidden=c!==0;
let size=matchMedia('(max-width:980px)').matches?4:6;
let result=[];items.forEach(([name,,cat,desc],i)=>{if(cat===c&&(c||name.endsWith(q('breadChoice').value))&&fold(name+' '+(desc||'')).includes(term))result.push(i)});
let pages=Math.max(1,Math.ceil(result.length/size));pageIndex=Math.min(pages-1,Math.max(0,pageIndex));
let shown=result.slice(pageIndex*size,(pageIndex+1)*size);
items.forEach((_,i)=>q('products').children[i].hidden=!shown.includes(i));
q('pageCount').textContent=result.length?(pageIndex+1)+' / '+pages+' · '+result.length+' opties':'Geen resultaten';
q('prevSet').disabled=!pageIndex;q('nextSet').disabled=pageIndex>=pages-1;
}
q('groupChoice').onchange=()=>{q('productSearch').value='';filterShop()};q('breadChoice').onchange=q('productSearch').oninput=()=>filterShop();
q('prevSet').onclick=()=>{pageIndex--;filterShop(false)};q('nextSet').onclick=()=>{pageIndex++;filterShop(false)};
matchMedia('(max-width:980px)').addEventListener('change',()=>filterShop(false));filterShop();
const shipping=()=>!lastGift&&counts.some(Boolean)&&!!q('modeChoice').value;
q('modeChoice').onchange=()=>render();
const deliveryAddress=()=>q('address').value.trim()+', 9150 Bazel';
q('address').oninput=()=>q('address').setCustomValidity(/^(?!.*\b\d{4}\s+\p{L}.*,)(?=[^,]*\p{L})[^,\r\n]+\s+\d+[\p{L}\d\.\/ -]*, 9150 Bazel$/iu.test(deliveryAddress())?'':'Vul alleen de straat en het huisnummer in Bazel in.');
const prices=[...d.querySelectorAll('[data-value]')];
q('valueGift').oninput=()=>{const v=Number(q('valueGift').value);q('giftPrice').textContent=v>0?euro(v*100):'Kies je bedrag';prices.forEach(b=>b.classList.toggle('on',+b.dataset.value===v))};
prices.forEach(b=>b.onclick=()=>{q('valueGift').value=b.dataset.value;q('valueGift').oninput()});q('valueGift').oninput();
q('recipient').oninput=()=>q('preview').textContent=q('recipient').value?'Voor '+q('recipient').value:'Voor iemand bijzonder';
q('addGift').onclick=()=>{const v=q('valueGift');v.required=true;const ok=v.reportValidity();v.required=false;if(!ok)return;gifts.push({price:Number(v.value)*100,name:q('recipient').value.trim(),wish:q('wish').value.trim()});q('recipient').value=q('wish').value='';q('recipient').oninput();render();review()};
let summary='',payOnline=true;
function instructions(){
const food=counts.some(Boolean),gift=gifts.length>0;
q('checkout').querySelector('p').textContent=payOnline?
(gift?'Download en bewaar je bon na betaling.':'Bewaar je besteloverzicht na betaling. We bevestigen het tijdstip apart.')+' De automatische mail is tijdelijk niet gegarandeerd.':
shipping()?'We bevestigen de levering en betaling na je aanvraag. Je betaalt nu niets.':
(food?'We nemen contact op om je afhaalmoment en betaling te bevestigen.':'We nemen contact op om de betaling van je cadeaubon te regelen.')+' Je betaalt nu niets.'+(gift?' Je ontvangt de cadeaubon na betaling.':'');
f.querySelector('[type=submit]').textContent=payOnline?'Betaal online · '+q('total').textContent.split(' · ').pop()+' via Mollie':shipping()?'Levering aanvragen':food?'Bestelling doorgeven':'Cadeaubon aanvragen';
}
function render(){
const lines=[],n=counts.reduce((a,b)=>a+b,0);let sum=0;
q('basket').replaceChildren();
function line(s,remove){lines.push(s);const row=document.createElement('div');row.className='line';row.style.overflowWrap='anywhere';row.textContent=s;const b=document.createElement('button');b.type='button';b.textContent='×';b.setAttribute('aria-label','Verwijder '+s);b.onclick=()=>{remove();render()};row.append(b);q('basket').append(row)}
counts.forEach((v,i)=>{if(v){sum+=v*items[i][1];line(v+' × '+items[i][0]+' · '+euro(v*items[i][1]),()=>{counts[i]=0;q('products').children[i].querySelector('b').textContent=0})}});
gifts.forEach((g,i)=>{sum+=g.price;line('Cadeaubon '+euro(g.price)+(g.name?' voor '+g.name:'')+(g.wish?' — '+g.wish:''),()=>gifts.splice(i,1))});
const sunday=counts.some((v,i)=>v&&items[i][0]==='Toep'),weekend=counts.some((v,i)=>v&&items[i][2]===5);
const special=isSpecial();q('rangeNote').textContent=special?'Verloren Maandag · 11 januari 2027. We bevestigen je uur nog.':sunday?'Met Toep kan je enkel zondag kiezen.':weekend?'Zoete broden zijn verkrijgbaar op vrijdag, zaterdag en zondag.':'';
for(const o of q('day').options){const day=new Date(o.value+'T12:00Z').getUTCDay();o.disabled=o.hidden=special?o.value!==eventDay:o.value===eventDay?true:sunday?day!==0:weekend&&![0,5,6].includes(day)}
if(!q('day').value||q('day').selectedOptions[0].disabled){q('day').value=[...q('day').options].find(o=>!o.disabled)?.value||'';q('hour').value='';}
syncDelivery();
const ship=shipping();q('addressBox').hidden=!ship;q('address').disabled=!ship;q('address').required=ship;q('pickupPlace').hidden=ship;
if(ship){sum+=250;lines.push('Levering · '+euro(250));const fee=document.createElement('div');fee.className='line';fee.textContent=lines.at(-1);q('basket').append(fee)}
q('total').textContent='Totaal · '+euro(sum);summary=lines.join('\n')+'\n'+q('total').textContent;
instructions();q('pickup').hidden=!n;q('hour').required=q('day').required=!!n;q('checkout').hidden=!sum;
const qty=lastGift?savedFood.reduce((a,b)=>a+b,0):n;bar.firstChild.innerHTML=icon(false)+(qty?'Mandje ('+qty+')':'Bestellen');
bar.firstChild.onclick=()=>{openShop(false);if(qty)review()};
q('dockPrice').textContent=euro(sum);q('dock').hidden=!sum||!q('bill').hidden;
counts.forEach((v,i)=>q('products').children[i].classList.toggle('chosen',!!v));
if(!sum&&!q('bill').hidden)tab(lastGift);
}
render();
const endpoint='https://pain-du-mie-orders.giannismarleotech.workers.dev/';
const submit=f.querySelector('[type=submit]');
let requestId=crypto.randomUUID();
fetch(endpoint,{cache:'no-store'}).then(r=>r.json()).then(data=>{if(typeof data.pay==='boolean'){
payOnline=data.pay;instructions()}}).catch(()=>{});
f.onsubmit=async e=>{
if(counts[140]&&!counts.slice(0,60).some(Boolean)){e.preventDefault();alert('Kies ook een belegd broodje bij het supplement ansjovis.');return}
if(shipping())q('address').oninput();if(!f.reportValidity()){e.preventDefault();return}
if(!q('pickup').hidden&&q('day').value<firstOrderDay(timeBE())){e.preventDefault();alert('De besteltermijn is verstreken. Kies een latere dag. Voor morgen bestel je vóór 14 uur.');return}
if(q('bill').hidden||!summary||q('checkout').hidden){e.preventDefault();return}e.preventDefault();if(submit.disabled)return;{
if(!proof){verifyBuyer();q('sendHelp').hidden=false;q('sendHelp').textContent='Rond eerst de beveiligingscontrole af.';return}
q('sendHelp').hidden=true;submit.disabled=true;submit.textContent=payOnline?'Betaling voorbereiden…':'Bezig met versturen…';
try{
const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({proof,requestId,name:f.elements.Naam.value.trim(),email:f.elements.email.value.trim(),phone:f.elements.Telefoon.value.trim(),counts,gifts,delivery:shipping()?deliveryAddress():undefined,when:q('pickup').hidden?'':q('day').value+' '+q('hour').value})});
const result=await r.json();if(result.verify)throw Error('verify');
if(result.ref)q('sendHelp').dataset.ref=result.ref;
if(!r.ok||!result.ref)throw Error();
if(result.receipt){location.assign('/betaling#'+result.receipt);return}
if(result.checkout){const dest=new URL(result.checkout);if(dest.protocol!=='https:'||!/(^|\.)mollie\.com$/.test(dest.hostname))throw Error();submit.textContent='Bestelnummer '+result.ref+' · Naar Mollie…';location.assign(dest.href);return}
if(payOnline)throw Error();
const qHour=q('pickup').hidden?'':q('day').value+' '+q('hour').value;q('shopHeading').textContent='Aanvraag ontvangen';f.hidden=true;const p=document.createElement('p');p.className='receipt';p.style.whiteSpace='pre-line';p.textContent='Bedankt! Je aanvraag '+result.ref+' is goed ontvangen. We nemen zelf contact op voor de bevestiging en betaling.'+(result.mailed?' Je ontvangt ook een overzicht per mail.':' Bewaar dit overzicht als referentie.')+'\n\n'+summary+(qHour?(shipping()?'\nLevering aangevraagd voor '+deliveryAddress()+' · ':'\nGewenst afhaalmoment: ')+qHour:'');d.append(p);p.style.padding='22px';d.scrollTop=0;d.addEventListener('close',()=>{p.remove();f.hidden=false;submit.disabled=false;counts.fill(0);gifts.length=0;keys[+lastGift]=crypto.randomUUID();f.reset();filterShop();q('address').setCustomValidity('');syncDelivery();q('products').querySelectorAll('b').forEach(b=>b.textContent='0');tab(lastGift);render()},{once:true});
}catch(err){
proof='';if(widget!==null)window.turnstile.reset(widget);
q('sendHelp').hidden=false;q('sendHelp').textContent=err.message==='verify'?'De beveiligingscontrole is verlopen. Probeer opnieuw.':(q('sendHelp').dataset.ref?'Bestelnummer '+q('sendHelp').dataset.ref+' · ':'')+'Betaling niet bevestigd. Controleer je bank of bel 0498 48 22 56 voor je opnieuw bestelt.';submit.disabled=false;submit.textContent='Opnieuw proberen';
}return;
}
};
f.addEventListener('keydown',e=>{if(e.key==='Enter'&&q('bill').hidden&&e.target.tagName==='INPUT')e.preventDefault()});
if(['#cadeaubon','#bestellen'].includes(location.hash))openShop(location.hash==='#cadeaubon');
})();
;(()=>{
const style=document.createElement('style');
style.textContent=`
@media(max-width:640px){.legal-grid>*{min-width:0}.legal,.k-sec{overflow-wrap:anywhere}.k-title h2{font-size:clamp(25px,8.5vw,39px);max-width:100%}main{overflow-x:clip}}
@media(prefers-reduced-motion:no-preference){.food3.baked{animation:warmPlate 5s ease-in-out infinite alternate}@keyframes warmPlate{from{translate:0 3px}to{translate:0 -4px}}}
.food3{display:block;width:100%;height:auto;pointer-events:none}
#stack .stack-inner:has(canvas){transform:none!important;transition:none!important}
#intro .pk-stage.fresh{animation:none;transform:translateY(8vh);width:min(94vw,64vh,560px);height:auto}
.fresh>:not(canvas){display:none!important}
#shop .shopIntro canvas.food3{position:absolute;right:0;width:40%;top:50%;transform:translateY(-50%);filter:drop-shadow(0 9px 5px #27110570)}
#shop .shopIntro canvas.food3~.bake{display:none}
@media(max-width:600px){#shop .shopIntro:has(canvas){padding-right:44%;min-height:145px}#shop .shopIntro canvas.food3{width:46%;right:-1%}.pdm-snow i:nth-child(n+8){display:none}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;document.head.append(style);
const {cos:C,sin:S,abs:A,pow:P,PI}=Math,tau=2*PI,sg=(v,n)=>Math.sign(v)*P(A(v),n);
function model(box,roll,intro){
const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
if(gl){
var program=gl.createProgram();
function shader(kind,src){const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(program,s)}
shader(gl.VERTEX_SHADER,`
attribute vec3 p,n,c;
attribute float mat;
uniform vec4 view;
varying vec3 N,K,Q;
varying float M;
void main(){
float a=view.x,b=view.y;
mat3 r=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b))*mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a));
vec3 v=r*p;N=r*n;K=c;M=mat;Q=p;
gl_Position=vec4(v.x*view.z,v.y*view.w,-v.z*.36,1.-v.z*.085);
}`);
shader(gl.FRAGMENT_SHADER,`
precision highp float;
varying vec3 N,K,Q;
varying float M;
uniform sampler2D seed;
void main(){
vec2 uv=Q.xz+Q.y*vec2(.45,1.3);
vec3 noise=texture2D(seed,uv*.41).rgb-.5;
float f=texture2D(seed,uv*.041).r-.5;
vec3 normal=normalize(N);
if(normal.z<0.)normal=-normal;
float bread=1.-step(.5,M);
normal=normalize(normal+noise*(.065+bread*.23));
vec3 light=normalize(vec3(-.57,.82,.39));
float sun=max(0.,dot(normal,light));
float gloss=step(1.5,M);
vec3 col=K*(.65+.46*sun+.095*normal.y+(.12+.24*bread)*noise.r+bread*(.28*f+.11*noise.g));
col+=vec3(1.,.92,.76)*(.07+gloss*.79)*pow(max(0.,dot(normal,normalize(light+vec3(0.,0.,1.)))),mix(14.,55.,gloss));
col+=vec3(.98,.77,.45)*pow(1.-abs(normal.z),3.)*(.09+.23*gloss);
gl_FragColor=vec4(col,1.);
}`);
gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
let rnd=78;var rand=function(){rnd=rnd*16807%2147483647;return rnd/2147483647}
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,Uint8Array.from({length:262144},()=>rand()*256));gl.generateMipmap(gl.TEXTURE_2D);
}else{var rand=Math.random}
const verts=[],idx=[];
function grid(w,h,point,m=0){
const start=verts.length/10;
for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
let u=i/w*tau,v=(j/h-.5)*Math.PI;
const [pos,color]=point(u,v),U=point(u+.001,v)[0],V=point(u,v+.001)[0],a=U.map((x,k)=>x-pos[k]),b=V.map((x,k)=>x-pos[k]);
const normal=a.map((_,k)=>a[(k+1)%3]*b[(k+2)%3]-a[(k+2)%3]*b[(k+1)%3]),len=Math.hypot(...normal)||1;
verts.push(...pos,...normal.map(x=>x/len),...color,m);
if(i<w&&j<h){let l=start+j*(w+1)+i;idx.push(l,l+1,l+w+1,l+1,l+w+2,l+w+1)}
}}
const tint=(c,t)=>c.map(x=>x*t);
function oval(x,y,z,w,h,d,c,m=1,e=1,r=0){
grid(w>1?80:24,14,(u,v)=>{let a=w*sg(C(u)*C(v),e),b=d*sg(S(u)*C(v),e);return [[x+a*C(r)-b*S(r),y+h*sg(S(v),e),z+b*C(r)+a*S(r)],c]},m)}
{
for(let side of [-1,1])grid(128,44,(u,v)=>{
let x=sg(S(v),.83)*1.33,r=P(A(C(v)),.56),z=r*.48*C(u),s=S(u);
let cut=Math.exp(-P(8*S(4.55*x+z*2),2))*Math.max(0,s)*Math.max(0,side);
let y=side*.19+r*s*(side*s>0?(side>0?.39:.21):.055)-cut*.057+.012*S(15*x+5*z)*C(13*z);
return [[x,y,z],[.88+.09*cut,.46+.32*cut+.08*s,.14+.32*cut+.045*s].map(b=>b*(.96+.065*C(12*x+18*z)+.035*C(35*x-43*z)))]});
for(let i=0;i<5;i++){
let x=(i-2)*.465;
oval(x,-.097,.058,.32,.052,.435,[.84,.22,.076],2);
oval(x,.029,.035,.347,.061,.458,[.97,.59,.51],1,.54,.24);
oval(x,.102,0,.29,.027,.421,[1,.76,.26],1,.23,-.33)}
for(let i=0;i<7;i++)grid(44,14,(u,v)=>{let r=(v/PI+.5),x=r*C(u),z=r*S(u);return [[(i-3)*.338+.27*x,-.041+.045*r*S(8*u+i)+.032*C(16*x+i)+.025*S(22*z),.27+.29*z],tint([.52,.72,.126],.74+.34*r+.13*C(8*u+i))]});
for(let i=0;i<42;i++){let x=rand()*2.2-1.1,z=rand()*.58-.29;let y=.19+.39*Math.sqrt(Math.max(0,1-P(A(x/1.33),3)-P(z/.48,2)));oval(x,y,z,.027,.012,.014,[1,.84,.56],1,1,rand()*3)}
}
function raster(canvas,verts,idx,roll){
const w=canvas.width=roll?480:960,h=canvas.height=Math.round(w*(roll?.66:.695)),ctx=canvas.getContext('2d'),image=ctx.createImageData(w,h),pixels=image.data,zbuf=new Float32Array(w*h).fill(-10);
const a=roll?-.47:.19,b=roll?.32:.41,points=[];
function rotate(x,y,z){const d=S(a)*x+C(a)*z;return [C(a)*x-S(a)*z,C(b)*y-S(b)*d,S(b)*y+C(b)*d]}
for(let i=0;i<verts.length;i+=10){
const [x,y,z]=rotate(verts[i],verts[i+1],verts[i+2]),[nx,ny,nz]=rotate(verts[i+3],verts[i+4],verts[i+5]),side=nz<0?-1:1;
const light=.65+.46*Math.max(0,side*(-.54*nx+.76*ny+.36*nz))+.09*side*ny;
const shine=(verts[i+9]===2?.86:.07)*P(Math.max(0,side*(-.33*nx+.464*ny+.821*nz)),36)+.09*P(1-A(nz),3);
points.push([w*.5+x*w*(roll?.34:.36)/(1-z*.085),h*.5-y*h*(roll?.52:.47)/(1-z*.085),z,...verts.slice(i+6,i+9).map(v=>(v*light+shine)*255),verts[i+9]===0?.23:.045])
}
for(let t=0;t<idx.length;t+=3){
const l=points[idx[t]],r=points[idx[t+1]],p=points[idx[t+2]],dx=l[0]-p[0],dy=l[1]-p[1],ex=r[0]-p[0],ey=r[1]-p[1],det=dx*ey-dy*ex;
if(A(det)<.00001)continue;
const begin=Math.max(0,Math.floor(Math.min(l[0],r[0],p[0]))),end=Math.min(w,Math.ceil(Math.max(l[0],r[0],p[0]))),bottom=Math.min(h,Math.ceil(Math.max(l[1],r[1],p[1])));
for(let y=Math.max(0,Math.floor(Math.min(l[1],r[1],p[1])));y<bottom;y++)for(let x=begin;x<end;x++){
const u=((x-p[0])*ey-(y-p[1])*ex)/det,v=((y-p[1])*dx-(x-p[0])*dy)/det,d=1-u-v;
if(u<0||v<0||d<0)continue;
const j=y*w+x,z=u*l[2]+v*r[2]+d*p[2];if(z<=zbuf[j])continue;
zbuf[j]=z;const grain=1+(Math.random()-.5+.26*S(x*.24+S(y*.7))*C(y*.52))*l[6];
for(let k=0;k<3;k++)pixels[j*4+k]=(l[3+k]*u+r[3+k]*v+p[3+k]*d)*grain;
pixels[j*4+3]=255
}}
ctx.putImageData(image,0,0)
}

if(!gl){
raster(canvas,verts,idx,roll);canvas.className='food3 baked';canvas.setAttribute('aria-hidden','true');box.prepend(canvas);if(!roll)box.classList.add('fresh');return}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
['p','n','c','mat'].forEach((name,i)=>{const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,i===3?1:3,gl.FLOAT,false,40,i*12)});
const view=gl.getUniformLocation(program,'view'),still=matchMedia('(prefers-reduced-motion: reduce)');
let frame=0,active=false,last=0,x=0,y=0,tx=0,ty=0,time=0;
function draw(t){
if(!active||!box.isConnected||document.hidden){frame=0;return}
frame=still.matches?0:requestAnimationFrame(draw);
const dt=last?Math.min(40,t-last):16;
last=t;
if(!still.matches)time+=dt*.001;
const blend=1-Math.exp(-dt/145);
x+=(tx-x)*blend;y+=(ty-y)*blend;
if(still.matches){x=0;y=0;time=0}
gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const scale=intro&&!still.matches?1-.28*Math.exp(-time*2):1;
gl.uniform4f(view,(roll?-.38:.18)+.17*S(time*.75)+x+(intro&&!still.matches?1.1*Math.exp(-time*1.6):0),(roll?.33:.39)+y+.055*S(time*.97),scale*(roll?.68:.72),scale*(roll?1.03:.94));
gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
}
function resume(){if(!frame&&active&&!document.hidden)frame=requestAnimationFrame(draw)}
const size=()=>{let w=Math.min(650,Math.ceil(box.clientWidth*.46*Math.min(2.5,devicePixelRatio+.5)));if(!w)return;canvas.width=w;canvas.height=Math.round(w*(roll?.66:.695));gl.viewport(0,0,w,canvas.height);resume()};
canvas.className='food3';canvas.setAttribute('aria-hidden','true');box.prepend(canvas);if(!roll)box.classList.add('fresh');
const resize=new ResizeObserver(size);resize.observe(box);size();
const io=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;resume()});io.observe(box);
document.addEventListener('visibilitychange',resume);still.addEventListener('change',resume);
box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!still.matches){let b=box.getBoundingClientRect();tx=((e.clientX-b.left)/b.width-.5)*.32;ty=((e.clientY-b.top)/b.height-.5)*.15}});
box.addEventListener('pointerleave',()=>{tx=ty=0});
function cleanup(){io.disconnect();resize.disconnect();document.removeEventListener('visibilitychange',resume);still.removeEventListener('change',resume);active=false;box.classList.remove('fresh');canvas.remove()}
canvas.addEventListener('webglcontextlost',cleanup);
if(intro)setTimeout(()=>{cleanup();gl.getExtension('WEBGL_lose_context')?.loseContext()},5500)
}
for(const el of document.querySelectorAll('#foodPane .shopIntro')){
const lazy=new IntersectionObserver(([e])=>{if(e.isIntersecting){lazy.disconnect();try{model(el,el.matches('.shopIntro'),el.matches('.pk-stage'))}catch(err){console.warn(err)}}},{rootMargin:'160px'});lazy.observe(el)}
})();
