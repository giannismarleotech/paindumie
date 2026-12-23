/* Pain du Mie · gedeelde scripts */
(function(){
const C = window.PDM;
const $ = (s,c=document)=>c.querySelector(s), $$ = (s,c=document)=>[...c.querySelectorAll(s)];
const DAYS = ["Zondag","Maandag","Dinsdag","Woensdag","Donderdag","Vrijdag","Zaterdag"];
const MONTHS = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
const toMin = t=>{const [h,m]=t.split(":").map(Number);return h*60+m;};
const fmt = m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
C.util = {$,$$,DAYS,MONTHS,toMin,fmt,reduced,
  iso:d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"),
  esc:s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))
};

/* Formulier versturen. Probeert eerst Netlify Forms, dan FormSubmit. Geeft true/false terug. */
async function post(url, opts){
  const ctrl = new AbortController(); const t = setTimeout(()=>ctrl.abort(), 8000);
  try{ return await fetch(url, Object.assign({method:"POST", signal:ctrl.signal}, opts)); }
  finally{ clearTimeout(t); }
}
/* bewaart de aanvraag in de Google Sheet, zodat ze ook in het dashboard verschijnt */
C.bewaar = async function(soort, velden){
  if(!C.boekingenApi) return false;
  try{
    const ctrl = new AbortController(); const t = setTimeout(()=>ctrl.abort(), 25000);
    // mode "no-cors": de aanvraag komt gewoon aan bij Google, maar de browser hoeft het
    // antwoord niet te lezen. Google stuurt dat namelijk via een omweg die browsers weigeren.
    await fetch(C.boekingenApi, {
      method: "POST",
      mode: "no-cors",
      headers: {"Content-Type": "text/plain;charset=utf-8"},
      body: JSON.stringify(Object.assign({actie:"nieuw", soort:soort}, velden)),
      signal: ctrl.signal
    });
    clearTimeout(t);
    return true;
  }catch(e){ return false; }
};

C.send = async function(data, formName){
  // 1) Netlify Forms
  if(C.netlifyForms && formName && location.protocol.startsWith("http")){
    try{
      const body = new URLSearchParams({"form-name":formName});
      Object.entries(data).forEach(([k,v])=>{ if(!k.startsWith("_")) body.append(k, v); });
      const r = await post(location.pathname, {headers:{"Content-Type":"application/x-www-form-urlencoded"}, body:body.toString()});
      if(r.ok) return true;
    }catch(e){ /* val terug op FormSubmit */ }
  }
  // 2) FormSubmit
  if(!C.formEndpoint) return false;
  try{
    const r = await post(C.formEndpoint,{headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)});
    if(!r.ok) return false;
    const j = await r.json().catch(()=>({}));
    return j.success===true || j.success==="true";
  }catch(e){ return false; }
};
C.mailto = (subject, body)=>`mailto:${C.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/* links */
$$("[data-link]").forEach(a=>{
  const url = C.links[a.dataset.link];
  if(url) a.href = url; else a.remove();
});
$$("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());

/* telefoon en e-mail overal gelijk houden met de instellingen */
$$('a[href^="tel:"]').forEach(a=>{
  a.href = "tel:" + C.phone;
  if(a.textContent.replace(/\D/g,"").length >= 8) a.textContent = C.phoneLabel;
});
$$('a[href^="mailto:"]').forEach(a=>{
  a.href = "mailto:" + C.email;
  if(a.textContent.indexOf("@") > -1) a.textContent = C.email;
});
$$("[data-phone]").forEach(e=>e.textContent = C.phoneLabel);
$$("[data-mail]").forEach(e=>e.textContent = C.email);

/* header */
const hdr = $("#hdr"), mCta = $("#mCta"); let lastY = scrollY;
const resSec = $("#reserveren");
function onScroll(){
  const y = scrollY;
  hdr.classList.toggle("solid", y > 40);
  const hide = y > 500 && y > lastY && !document.body.classList.contains("menu-open");
  hdr.classList.toggle("hide", hide);
  document.body.classList.toggle("hdr-shown", y > 40 && !hide);
  if(mCta){
    /* de knop verdwijnt bij het reservatieblok en bij de footer, zodat ze niets bedekt */
    let over = false;
    [resSec, document.querySelector(".ftr")].forEach(el=>{
      if(!el) return; const r = el.getBoundingClientRect();
      if(r.top < innerHeight - 40 && r.bottom > 0) over = true;
    });
    /* omhoog scrollen? dan even wegschuiven, zodat je alles kan aantikken */
    const omhoog = y < lastY - 4;
    mCta.classList.toggle("show", y > innerHeight*.7 && !over && !omhoog);
  }
  lastY = y;
}
addEventListener("scroll", onScroll, {passive:true}); onScroll();

const burger = $("#burger"), drawer = $("#drawer");
function setMenu(open){
  document.body.classList.toggle("menu-open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open?"Menu sluiten":"Menu openen");
  drawer.setAttribute("aria-hidden", !open);
  document.documentElement.style.overflow = open ? "hidden" : "";
  if(open) hdr.classList.remove("hide");
}
burger?.addEventListener("click", ()=>setMenu(!document.body.classList.contains("menu-open")));
$$("#drawer a").forEach(a=>a.addEventListener("click", ()=>setMenu(false)));
addEventListener("keydown", e=>{ if(e.key==="Escape" && document.body.classList.contains("menu-open")){ setMenu(false); burger.focus(); } });

/* openingsuren + status */
(function(){
  const now = new Date(), d = now.getDay(), nowM = now.getHours()*60+now.getMinutes();
  const order = [1,2,3,4,5,6,0];
  $$("[data-hours]").forEach(dl=>{
    dl.innerHTML = order.map(i=>{
      const h = C.hours[i], cls = (i===d?"is-today ":"")+(h?"":"closed-d");
      return `<dt class="${cls}">${DAYS[i]}</dt><dd class="${cls}">${h?h[0]+" – "+h[1]:"gesloten"}</dd>`;
    }).join("");
  });
  let text = "", open = false; const h = C.hours[d];
  if(h && nowM>=toMin(h[0]) && nowM<toMin(h[1])){ open = true; text = `Nu open, tot ${h[1]}`; }
  else for(let k=0;k<8;k++){
    const dd=(d+k)%7, hh=C.hours[dd];
    if(!hh || (k===0 && nowM>=toMin(hh[0]))) continue;
    text = `Gesloten, we openen ${k===0?"vandaag":k===1?"morgen":DAYS[dd].toLowerCase()} om ${hh[0]}`; break;
  }
  $$("[data-status-text]").forEach(e=>e.textContent=text);
  $$("[data-status-dot]").forEach(e=>e.classList.toggle("closed",!open));
})();

/* reveal */
const rv = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); rv.unobserve(e.target);} }), {threshold:.15});
$$(".reveal,.special").forEach(el=>rv.observe(el));

/* ticker */
const tk = $("#ticker");
if(tk){ const w = tk.dataset.words.split("|"); tk.innerHTML = [...w,...w].map(x=>`<span>${x}</span>`).join(""); }

/* 1 stuk / 2 stuks toggle */
$$("[data-qty]").forEach(group=>{
  const btns = $$("button",group), pill = $(".pill",group);
  const scope = document.getElementById(group.dataset.qty) || document;
  function place(b){ pill.style.width = b.offsetWidth+"px"; pill.style.transform = `translateX(${b.offsetLeft-4}px)`; }
  btns.forEach(b=>b.addEventListener("click",()=>{
    btns.forEach(x=>x.setAttribute("aria-pressed", x===b)); place(b);
    const two = b.dataset.v==="2";
    $$("[data-p1]",scope).forEach(el=>{
      const val = two && el.dataset.p2 ? el.dataset.p2 : el.dataset.p1;
      const lbl = el.parentElement.querySelector("small");
      if(lbl) lbl.textContent = two ? (el.dataset.p2 ? "2 stuks" : "enkel per stuk") : "1 stuk";
      if(el.textContent!==val){ el.textContent = val; el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
    });
  }));
  const init = ()=>place(btns.find(b=>b.getAttribute("aria-pressed")==="true"));
  addEventListener("resize", init); document.fonts?.ready.then(init); init();
});

/* dag-tijdlijn */
(function(){
  const moments = $$(".moment"); if(!moments.length) return;
  const figs = $$("#stage figure"), clock = $("#clockTime"), arc = $("#arcDone"), sun = $("#sun");
  const L = arc.getTotalLength(); arc.style.strokeDasharray = L; arc.style.strokeDashoffset = L;
  const s0 = toMin("07:00"), s1 = toMin("18:00"); let cur = 0, shown = s0, raf;
  const setArc = m=>{ const p=Math.min(1,Math.max(0,(m-s0)/(s1-s0))); arc.style.strokeDashoffset=L*(1-p); const pt=arc.getPointAtLength(L*p); sun.setAttribute("cx",pt.x); sun.setAttribute("cy",pt.y); };
  function to(target){
    cancelAnimationFrame(raf); const from=shown, t0=performance.now(), dur=reduced?1:900;
    const step=t=>{ const k=Math.min(1,(t-t0)/dur), e=1-Math.pow(1-k,3); shown=Math.round(from+(target-from)*e); clock.textContent=fmt(shown); setArc(shown); if(k<1) raf=requestAnimationFrame(step); };
    raf=requestAnimationFrame(step);
  }
  setArc(s0);
  const io = new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting) return; const i=moments.indexOf(e.target); if(i===cur) return; cur=i;
    moments.forEach((m,j)=>m.classList.toggle("on",j===i)); figs.forEach((f,j)=>f.classList.toggle("on",j===i));
    to(toMin(e.target.dataset.time));
  }), {rootMargin:"-48% 0px -48% 0px"});
  moments.forEach(m=>io.observe(m));
})();

/* Google Maps pas laden na klik (privacy) */
$$("[data-map]").forEach(box=>{
  $("button",box).addEventListener("click",()=>{
    box.innerHTML = `<iframe title="Kaart: Pain du Mie, Kruibekestraat 58, Bazel" src="https://www.google.com/maps?q=Kruibekestraat+58,+9150+Bazel&z=16&output=embed" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  });
});

/* ---------- 3D: hero-diepte, kantelende kaarten en de schotelstapel ---------- */
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;

/* hero: beeld schuift mee met het scrollen */
const heroFrame = $(".hero-frame"), heroImg = $(".hero-frame>img");
if(heroImg && !reduced){
  let t=false;
  addEventListener("scroll",()=>{ if(t) return; t=true; requestAnimationFrame(()=>{
    const y=scrollY; if(y<1200) heroImg.style.setProperty("--sy", (y*.18)+"px"); t=false; }); },{passive:true});
}

/* hero: tekst, beeld en zegel bewegen elk anders met de cursor mee */
if(heroFrame && fine && !reduced){
  let raf;
  heroFrame.addEventListener("pointermove", e=>{
    const r = heroFrame.getBoundingClientRect();
    const px = (e.clientX - r.left)/r.width - .5, py = (e.clientY - r.top)/r.height - .5;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(()=>{
      heroImg.style.setProperty("--sx", (-px*26)+"px");
      const copy = $(".hero-copy"), seal = $(".seal");
      if(copy) copy.style.setProperty("--cx", (px*14)+"px");
      if(seal){ seal.style.setProperty("--zx", (-px*34)+"px"); seal.style.setProperty("--zy", (-py*22)+"px"); }
    });
  });
  heroFrame.addEventListener("pointerleave", ()=>{
    heroImg.style.setProperty("--sx","0px");
    [".hero-copy",".seal"].forEach(s=>{ const el=$(s); if(el){ el.style.setProperty("--cx","0px"); el.style.setProperty("--zx","0px"); el.style.setProperty("--zy","0px"); } });
  });
}

/* kaarten kantelen in 3D onder de cursor */
if(fine && !reduced) $$(".special").forEach(card=>{
  card.insertAdjacentHTML("beforeend", '<span class="shine" aria-hidden="true"></span>');
  let raf;
  card.addEventListener("pointermove", e=>{
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left)/r.width, py = (e.clientY - r.top)/r.height;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(()=>{
      card.classList.add("tilt-on");
      card.style.setProperty("--ty", ((px-.5)*13).toFixed(2));
      card.style.setProperty("--tx", ((.5-py)*10).toFixed(2));
      card.style.setProperty("--mx", (px*100).toFixed(1)+"%");
      card.style.setProperty("--my", (py*100).toFixed(1)+"%");
    });
  });
  card.addEventListener("pointerleave", ()=>{
    cancelAnimationFrame(raf);
    card.classList.remove("tilt-on");
    card.style.setProperty("--tx",0); card.style.setProperty("--ty",0);
  });
});

/* schotelstapel: schuift open tijdens het scrollen, kantelt met de cursor */
const stack = $("#stack");
if(stack){
  const inner = $(".stack-inner", stack);
  if(!reduced && fine){
    let t=false;
    const fan = ()=>{
      const r = stack.getBoundingClientRect(), h = innerHeight;
      const p = Math.min(1, Math.max(0, (h*.92 - r.top) / (h*.62)));
      stack.style.setProperty("--sp", p.toFixed(3));
    };
    addEventListener("scroll",()=>{ if(t) return; t=true; requestAnimationFrame(()=>{ fan(); t=false; }); },{passive:true});
    addEventListener("resize", fan); fan();
  } else stack.style.setProperty("--sp", 1);   // op gsm staan de schoteltjes meteen open
  if(fine && !reduced){
    let raf;
    stack.addEventListener("pointermove", e=>{
      const r = stack.getBoundingClientRect();
      const px = (e.clientX - r.left)/r.width - .5, py = (e.clientY - r.top)/r.height - .5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(()=>{
        inner.style.transition = "none";
        inner.style.setProperty("--ry", (-12 + px*26).toFixed(2));
        inner.style.setProperty("--rx", (5 - py*16).toFixed(2));
      });
    });
    stack.addEventListener("pointerleave", ()=>{
      inner.style.transition = "";
      inner.style.setProperty("--ry", -12); inner.style.setProperty("--rx", 5);
    });
  }
}

/* contactformulier */
const cf = $("#contactForm");
if(cf){
  const v = { cName:x=>x.trim().length>1, cMail:x=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.trim()), cMsg:x=>x.trim().length>4 };
  const check = id=>{ const el=$("#"+id), ok=v[id](el.value); el.parentElement.classList.toggle("bad",!ok); return ok; };
  Object.keys(v).forEach(id=>$("#"+id).addEventListener("blur",()=>check(id)));
  cf.addEventListener("submit", async e=>{
    e.preventDefault();
    const allOk = Object.keys(v).map(check).every(Boolean);
    const ok2 = $("#cOk").checked; $("#cOkErr").classList.toggle("show",!ok2);
    if(!allOk || !ok2){ $(".bad input, .bad textarea",cf)?.focus(); return; }
    if($("#cHp").value) return;
    const btn = $("button[type=submit]",cf); btn.classList.add("busy"); btn.textContent="Bezig met versturen…";
    const data = { _subject:`Contact via website: ${$("#cTopic").value}`, _template:"table", _replyto:$("#cMail").value.trim(), _captcha:"false",
      Onderwerp:$("#cTopic").value, Naam:$("#cName").value.trim(), "E-mail":$("#cMail").value.trim(), Telefoon:$("#cPhone").value.trim()||"-", Bericht:$("#cMsg").value.trim() };
    const [bewaard, gemaild] = await Promise.all([
      C.bewaar("bericht", {
        onderwerp: $("#cTopic").value, naam: $("#cName").value.trim(),
        email: $("#cMail").value.trim(), telefoon: $("#cPhone").value.trim() || "-",
        bericht: $("#cMsg").value.trim()
      }),
      C.send(data, "contact")
    ]);
    const sent = bewaard || gemaild;
    btn.classList.remove("busy"); btn.textContent="Verstuur bericht";
    if(sent){ cf.hidden = true; $("#formSent").classList.add("show"); $("#formSent h3").focus(); }
    else{
      const body = Object.entries(data).filter(([k])=>!k.startsWith("_")).map(([k,x])=>`${k}: ${x}`).join("\n");
      const err = $("#cErr"); err.innerHTML = `Het bericht kon niet automatisch verstuurd worden. <a href="${C.mailto(data._subject,body)}">Open het in je e-mailprogramma</a> of bel ons op <a href="tel:${C.phone}">${C.phoneLabel}</a>.`; err.classList.add("show");
    }
  });
}

/* inhoudstafel legal */
const toc = $$(".toc a");
if(toc.length){
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) toc.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)); }),{rootMargin:"-20% 0px -70% 0px"});
  $$(".prose h2[id]").forEach(h=>io.observe(h));
}
})();

/* ---------- 3D-intro ---------- */
(function(){
  const intro = document.getElementById("intro");
  if(!intro) return;
  const stil = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = (()=>{ try{ return sessionStorage.getItem("pdm-intro") === "1"; }catch(e){ return false; } })();
  const andereStart = location.hash.startsWith("#/") && !location.hash.startsWith("#/home");
  if(seen || stil || andereStart){ intro.remove(); return; }
  try{ sessionStorage.setItem("pdm-intro","1"); }catch(e){}

  document.body.classList.add("intro-running");
  let done = false;
  function finish(fast){
    if(done) return; done = true;
    document.getElementById("introWord")?.classList.add("out");
    intro.classList.add("gone");
    setTimeout(()=>{
      document.body.classList.remove("intro-running");
      intro.remove();
    }, fast ? 400 : 600);
  }
  document.getElementById("introSkip").addEventListener("click", ()=>finish(true));
  intro.addEventListener("click", e=>{ if(e.target.id !== "introSkip") finish(true); });
  addEventListener("keydown", e=>{ if(e.key === "Escape") finish(true); }, {once:true});
  setTimeout(()=>finish(false), 2400);
})();

/* ---------- paginawissel: de schijf komt even voorbij ---------- */
window.PDMfx = (function(){
  const fx = document.getElementById("pagefx");
  const stil = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!fx || stil) return { cover: cb=>cb && cb(), reveal(){} };
  return {
    /* dekt het scherm af, roept dan de wissel op en veegt weer open */
    cover(swap){
      fx.classList.remove("reveal"); fx.classList.add("cover");
      setTimeout(()=>{
        if(swap) swap();
        fx.classList.remove("cover"); fx.classList.add("reveal");
        setTimeout(()=>fx.classList.remove("reveal"), 620);
      }, 450);
    },
    reveal(){ fx.classList.add("reveal"); setTimeout(()=>fx.classList.remove("reveal"), 620); }
  };
})();
/* bij een gewone paginalading veegt de schijf open, behalve als de intro loopt */
if(!document.getElementById("intro") && !document.body.classList.contains("intro-running")) window.PDMfx.reveal();

;(()=>{
const C=window.PDM, main=document.querySelector('main');
if(!main||!C||document.getElementById('shop'))return;
const style=document.createElement('style');style.textContent=`
a.pdm-brand{display:inline-flex!important;align-items:center;gap:8px;font:700 21px Arial,sans-serif!important;letter-spacing:-1px!important;text-transform:none!important;color:white!important;background:#100e18;border-radius:12px;padding:8px 14px;transition:transform .35s,box-shadow .35s}
.pdm-brand .gt{color:#ff7378}.pdm-brand svg{width:29px;height:33px;transition:transform .65s}
@media(prefers-reduced-motion:no-preference){.pdm-brand:is(:hover,:focus-visible){transform:translateY(-3px);box-shadow:-5px 5px 20px #ff288444,5px 0 18px #ff872844}.pdm-brand:hover svg{transform:rotate(360deg)}}
.pdm-links{display:flex;justify-content:center;gap:16px;flex-wrap:wrap;padding:16px 0;background:var(--cream);color:var(--brick)}
.pdm-links button,#shop button{cursor:pointer;color:inherit}
.pdm-links button{font:600 16px Arial;border:0;border-bottom:1px solid;background:none;padding:7px 0}
.hero-copy .pdm-links{background:none;color:white;margin-top:8px;padding:6px 0}
#shop{margin:auto;padding:0;width:min(560px,96vw);max-height:92dvh;border:none;border-radius:22px;background:#fcf7f0;color:var(--ink);font:16px/1.45 Arial;text-align:left;overscroll-behavior:contain}
#shop::backdrop{background:#21150fc9}body:has(#shop[open]){overflow:hidden}
#shop *{box-sizing:border-box}#shop [hidden]{display:none!important}
#shop header,#shop .line{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 0;border-bottom:1px solid #dfcfc1}
#shop header{position:sticky;top:0;background:#fcf7f0;z-index:2;padding:12px 20px;font:700 28px var(--serif)}
#shop form{padding:0 20px 24px}#shop button{background:var(--cream);border:0;border-radius:24px;padding:10px 14px;min-height:42px;font:600 16px Arial}
#shop button:hover,#shop button.on,#shop button[type=submit]{background:var(--brick);color:white}
#shop label{display:block;margin:14px 0;font-weight:600}#shop input,#shop textarea{display:block;background:white;padding:11px;width:100%;border:1px solid #cbb8a4;border-radius:10px;color:#31231c;font:16px Arial;margin-top:5px}
#shop .shopQty{display:flex;gap:8px;align-items:center}#shop small{display:block;font-size:14px}
#shop .gift{background:#843d29;color:#fff4dc;border-radius:14px;padding:20px;margin-top:16px;font:italic 600 26px var(--serif);overflow-wrap:anywhere}
#shop p{margin:14px 0;font:inherit;color:inherit}#shop button[type=submit]{width:100%;margin-top:14px}
`;document.head.append(style);
const brand=document.querySelector('footer a[href^="https://marleo.tech"]');
if(brand){brand.classList.add('pdm-brand');brand.setAttribute('aria-label','Website gemaakt door Marleo Tech');brand.innerHTML='<svg viewBox="0 0 28 32" fill="none" aria-hidden="true"><defs><linearGradient id="marleo-gradient-1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a2b"/><stop offset="1" stop-color="#ff2a86"/></linearGradient></defs><path d="M14 1.5 26 8.25v15.5L14 30.5 2 23.75V8.25z" stroke="url(#marleo-gradient-1)" stroke-width="2"/><path d="M11 12l-3 4 3 4M17 12l3 4-3 4M15.5 11l-3 10" stroke="url(#marleo-gradient-1)" stroke-width="1.8" stroke-linecap="round"/></svg><span>marleo<span class="gt">.tech</span></span>'}
const items=[['Smos kaas',550],['Smos ham',570],['Smos kaas en ham',600],['Smos krab',700],['Smos preparé',600],['Smos kip curry',600],['Smos tonijn',650],['Martino',600],['Tonijntino',650],['Zalm, kruidenkaas en waterkers',700]];
const euro=c=>(c/100).toLocaleString('nl-BE',{style:'currency',currency:'EUR'});
const d=document.createElement('dialog');d.id='shop';d.setAttribute('aria-label','Bestellen bij Pain du Mie');document.body.append(d);
d.innerHTML=`<header>Mijn winkelmandje<button type="button" aria-label="Sluiten">×</button></header>
<form method="dialog">
<div class="line"><button type="button" id="foodTab">Broodjes</button><button type="button" id="giftTab">Cadeaubon</button></div>
<section id="foodPane"><p>Kies je broodjes om af te halen in Bazel.</p><div id="products"></div></section>
<section id="giftPane" hidden><div class="gift">Pain du Mie · Cadeaubon<br><span id="preview">Voor iemand bijzonder</span></div>
<label>Bedrag in euro<input id="valueGift" form="giftOnly" type="number" max="9999" min="1" step="1" value="25" inputmode="numeric"></label>
<label>Voor wie? (optioneel)<input id="recipient" form="giftOnly" maxlength="60"></label><label>Persoonlijke boodschap (optioneel)<textarea id="wish" form="giftOnly" maxlength="240"></textarea></label>
<button type="button" id="addGift">Voeg cadeaubon toe</button></section>
<div id="basket" aria-live="polite"></div><div id="total" class="line"></div>
<div id="checkout" hidden><div id="pickup"><label>Gewenste afhaaldag<select id="day" style="display:block;width:100%;padding:12px;font-size:16px"></select></label><label>Gewenst uur<input type="time" id="hour"></label><small>Kruibekestraat 58, 9150 Bazel</small></div>
<label>Je naam<input name="Naam" required maxlength="80" autocomplete="name" pattern=".*\\S.*"></label><label>Je e-mailadres<input type="email" name="email" required autocomplete="email" maxlength="160"></label><label>Telefoon (optioneel)<input type="tel" name="Telefoon" autocomplete="tel" maxlength="28"></label>
<p>Verstuur de ingevulde aanvraag in je mailapp. Je eigen adres staat in cc voor een kopie. Pain du Mie bevestigt apart de beschikbaarheid en betaling. Je betaalt nu niets. Een aanvraag is geen geldige cadeaubon.</p>
<small>Geen mailapp? Bel 0498 48 22 56. <a style="text-decoration:underline" href="mailto:paindumie.bazel@gmail.com">Hulp nodig?</a></small>
<button type="submit">Open aanvraag in mailapp</button><textarea id="copyOrder" readonly hidden aria-label="Kopie van je aanvraag" rows="8"></textarea><small id="sendHelp" hidden>Mail niet geopend? Kopieer het overzicht en mail het naar paindumie.bazel@gmail.com.</small></form>`;
const q=id=>d.querySelector('#'+id), f=d.querySelector('form'), counts=items.map(()=>0), gifts=[];
d.querySelector('header button').onclick=()=>d.close();
function tab(g){q('giftPane').hidden=!g;q('foodPane').hidden=g;q('giftTab').classList.toggle('on',g);q('foodTab').classList.toggle('on',!g);d.scrollTop=0}
q('giftTab').onclick=()=>tab(true);q('foodTab').onclick=()=>tab(false);
const bar=document.createElement('div');bar.className='pdm-links';bar.innerHTML='<button type="button">Bestellen</button><button type="button">Cadeaubon</button>';
const hero=document.querySelector('.hero-tag');if(hero)hero.replaceWith(bar);else if(main.querySelector('h1')) main.querySelector('h1').after(bar);else main.prepend(bar);
function openShop(g){tab(g);d.showModal();d.scrollTop=0}
bar.firstChild.onclick=()=>openShop(false);bar.lastChild.onclick=()=>openShop(true);
const timeBE=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
const days={};
for(let i=0;i<30;i++){const date=new Date(timeBE().slice(0,10)+'T12:00Z');date.setUTCDate(date.getUTCDate()+i);const iso=date.toISOString().slice(0,10),hours=C.hours[date.getUTCDay()];if(!hours||C.reservations.closedDates.includes(iso)||iso+' '+hours[1]<=timeBE())continue;days[iso]=hours;q('day').add(new Option(date.toLocaleDateString('nl-BE',{weekday:'long',day:'numeric',month:'long'})+' · '+hours.join('–'),iso))}
q('day').onchange=()=>{const h=days[q('day').value];if(h){q('hour').min=h[0];q('hour').max=h[1]}q('hour').setCustomValidity('')};q('day').onchange();q('hour').oninput=()=>q('hour').setCustomValidity('');
items.forEach(([name,price],i)=>{const row=document.createElement('div');row.className='line';row.innerHTML='<span>'+name+'<small>'+euro(price)+'</small></span><div class="shopQty"><button type="button" aria-label="Minder '+name+'">−</button><b>0</b><button type="button" aria-label="Meer '+name+'">+</button></div>';row.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{counts[i]=Math.max(0,counts[i]+(j?1:-1));row.querySelector('b').textContent=counts[i];render()});q('products').append(row)});
q('recipient').oninput=()=>q('preview').textContent=q('recipient').value||'Voor iemand bijzonder';
q('addGift').onclick=()=>{const v=q('valueGift');v.required=true;const ok=v.reportValidity();v.required=false;if(!ok)return;gifts.push({price:Number(v.value)*100,name:q('recipient').value.trim(),wish:q('wish').value.trim()});q('recipient').value=q('wish').value='';q('recipient').oninput();render();q('basket').scrollIntoView({block:'nearest'})};
let summary='';
function render(){
const lines=[],n=counts.reduce((a,b)=>a+b,0);let sum=0;
q('basket').replaceChildren();
function line(s,remove){lines.push(s);const row=document.createElement('div');row.className='line';row.style.overflowWrap='anywhere';row.textContent=s;const b=document.createElement('button');b.type='button';b.textContent='×';b.setAttribute('aria-label','Verwijder '+s);b.onclick=()=>{remove();render()};row.append(b);q('basket').append(row)}
counts.forEach((v,i)=>{if(v){sum+=v*items[i][1];line(v+' × '+items[i][0]+' · '+euro(v*items[i][1]),()=>{counts[i]=0;q('products').children[i].querySelector('b').textContent=0})}});
gifts.forEach((g,i)=>{sum+=g.price;line('Cadeaubon '+euro(g.price)+(g.name?' voor '+g.name:'')+(g.wish?' — '+g.wish:''),()=>gifts.splice(i,1))});
q('total').textContent='Totaal · '+euro(sum);summary=lines.join('\n')+'\n'+q('total').textContent;
q('pickup').hidden=!n;q('hour').required=q('day').required=!!n;q('checkout').hidden=!sum;
bar.firstChild.textContent='Bestellen'+(sum?' ('+(n+gifts.length)+')':'');
}
render();
const endpoint='https://pain-du-mie-orders.giannismarleotech.workers.dev/';
const submit=f.querySelector('[type=submit]');
let active=false;
fetch(endpoint,{cache:'no-store'}).then(r=>r.json()).then(data=>{if(data.active){active=true;
const previous=C.send;
C.send=async(data,kind)=>{
if(!['reservatie','contact'].includes(kind))return previous(data,kind);
try{
const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:data.Naam,email:data['E-mail'],phone:data.Telefoon||'',counts:items.map(()=>0),gifts:[],kind,details:data})});
return r.ok;
}catch{return false}
};submit.textContent=data.pay?'Betalen met Mollie':'Aanvraag versturen';q('checkout').querySelector('p').textContent='Je ontvangt je overzicht via Brevo per mail. Pain du Mie bevestigt beschikbaarheid en betaling apart. Dit is geen betaalbewijs of geldige bon.';if(data.pay)q('checkout').querySelector('p').textContent='Na betaling ontvang je een e-mail met het overzicht en eventuele cadeaubonnen. Pain du Mie bevestigt je afhaaluur apart.';q('checkout').querySelector(':scope > small').firstChild.textContent='Vragen? Bel 0498 48 22 56. '}}).catch(()=>{});
f.onsubmit=async e=>{
if(!q('pickup').hidden&&q('day').value+' '+q('hour').value<=timeBE()){e.preventDefault();q('hour').setCustomValidity('Kies een toekomstig tijdstip.');q('hour').reportValidity();return}
if(!summary||q('checkout').hidden){e.preventDefault();return}const ref='PDM-'+crypto.randomUUID().slice(0,8).toUpperCase();
e.preventDefault();const body=ref+'\n'+summary+(q('pickup').hidden?'':'\nAfhalen: '+q('day').value+' '+q('hour').value);
const subject='Pain du Mie · '+(gifts.length?'Cadeaubon'+(q('pickup').hidden?'':' en broodjes'):'Broodjes')+' · '+ref;
const msg=body+'\nNaam: '+f.elements.Naam.value+'\nE-mail: '+f.elements.email.value+'\nTelefoon: '+f.elements.Telefoon.value+'\nGraag de beschikbaarheid en betaling bevestigen.';
q('copyOrder').value=msg;q('copyOrder').hidden=q('sendHelp').hidden=false;
if(active){
q('copyOrder').hidden=q('sendHelp').hidden=true;submit.disabled=true;submit.textContent='Bezig met versturen…';
try{
const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.elements.Naam.value.trim(),email:f.elements.email.value.trim(),phone:f.elements.Telefoon.value.trim(),counts,gifts,when:q('pickup').hidden?'':q('day').value+' '+q('hour').value})});
const result=await r.json();if(!r.ok||!result.ref)throw Error();
if(result.checkout){const dest=new URL(result.checkout);if(dest.protocol!=='https:'||!/(^|\.)mollie\.com$/.test(dest.hostname))throw Error();location.assign(dest.href);return}
f.replaceChildren();const p=document.createElement('p');p.textContent='Bedankt! Je aanvraag '+result.ref+' is verstuurd. Kijk in je mailbox en spamfolder. Pain du Mie bevestigt de beschikbaarheid en betaling apart.';f.append(p);bar.firstChild.textContent='Nieuwe bestelling';bar.firstChild.onclick=bar.lastChild.onclick=()=>location.reload();
}catch{
q('copyOrder').hidden=q('sendHelp').hidden=false;q('sendHelp').textContent='Verzending niet bevestigd. Controleer je mailbox of bel 0498 48 22 56 voor je opnieuw aanvraagt.';submit.disabled=false;submit.textContent='Opnieuw proberen';
}return;
}
location.href='mailto:paindumie.bazel@gmail.com?cc='+encodeURIComponent(f.elements.email.value)+'&subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg);
};
const oid=new URLSearchParams(location.search).get('order');
if(/^[a-f0-9-]{36}$/.test(oid||'')){
const note=document.createElement('p');bar.before(note);note.setAttribute('role','status');note.style.cssText='padding:14px;background:#fff2db;color:#432a21';
note.textContent='We controleren je betaling…';
async function status(n){
try{const result=await (await fetch(endpoint+'?order='+oid)).json();
if(result.state==='sent'){note.textContent='Betaling ontvangen · '+result.ref+'. Controleer je mailbox.';history.replaceState(null,'',location.pathname);return}
if(n<6){setTimeout(()=>status(n+1),2500);return}}catch{}
note.textContent='Betaling nog niet bevestigd. Controleer je bank en mailbox of bel 0498 48 22 56 voor je opnieuw betaalt.'}
status(0)}
if(['#cadeaubon','#bestellen'].includes(location.hash))openShop(location.hash==='#cadeaubon');
})();
;(()=>{
const now=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Brussels'}).format(new Date());
if(now<'2026-12-23'||now>'2027-01-06')return;
const hero=document.querySelector('.hero'),bar=document.querySelector('.pdm-links');
if(!bar)return;
const css=document.createElement('style');css.textContent=`
.pdm-noel{position:relative;text-align:center;background:#173d33;color:#fff4d8;padding:22px 18px;overflow:hidden;border-block:1px solid #c6a567}
.pdm-noel strong{display:block;color:#ffdf9d;font:italic 600 clamp(28px,4vw,48px)/1.1 var(--serif);margin-bottom:7px}
.pdm-noel span{display:block;font:500 15px/1.5 system-ui;max-width:560px;margin:auto}
.pdm-noel::before,.pdm-noel::after{content:'✦';position:absolute;top:17%;left:5%;font-size:52px;color:#edc784;transform:rotate(12deg)}
.pdm-noel::after{left:auto;right:5%;top:38%;font-size:36px}
.pdm-snow{pointer-events:none;position:fixed;inset:0;overflow:hidden;z-index:45}
.pdm-snow i{position:absolute;top:-30px;color:white;text-shadow:0 1px 5px #7f542950;animation:pdm-fall linear infinite}
@keyframes pdm-fall{0%{transform:translate(0,-20px);opacity:0}12%,82%{opacity:.68}100%{transform:translate(40px,110vh) rotate(100deg);opacity:0}}
@media(max-width:740px){.pdm-noel::before,.pdm-noel::after{font-size:14px;left:2%}.pdm-noel::after{left:auto;right:2%}}
@media(prefers-reduced-motion:reduce){.pdm-snow{display:none}}
.hero-copy .pdm-links button:last-child{color:#ffe0a2}.pdm-links button:last-child:before{content:'✦ ';color:#d39c46}
`;document.head.append(css);
const note=document.createElement('aside');note.className='pdm-noel';
note.innerHTML='<strong>'+(now<'2027-01-01'?'Warme feestdagen!':'Gelukkig nieuwjaar!')+'</strong><span>Bedankt om dit jaar bij ons aan tafel te schuiven. We wensen jullie een heerlijk 2027 vol gezellige momenten samen.<br>Veel liefs, Mieke en het team van Pain du Mie</span>';
(hero||bar).after(note);
const snow=document.createElement('div');snow.className='pdm-snow';snow.setAttribute('aria-hidden','true');
for(let i=0;i<22;i++){let flake=document.createElement('i');flake.textContent=i%6?'•':'❄';flake.style.cssText='left:'+(i*37%100)+'%;font-size:'+(9+i%8)+'px;animation-duration:'+(13+i%9)+'s;animation-delay:-'+(i*7%21)+'s';snow.append(flake)}document.body.append(snow);
})();