
;(()=>{
const base='https://pain-du-mie-orders.giannismarleotech.workers.dev/desk/';
const el=id=>document.getElementById(id);
const call=async(action,body={})=>{
const r=await fetch(base+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:sessionStorage.getItem('pdm-desk'),...body})});
if(r.status===401){sessionStorage.removeItem('pdm-desk');throw Error('Meld je opnieuw aan met je dashboardgegevens.')}
if(!r.ok)throw Error(r.status===429?'Te veel pogingen. Probeer over een minuut opnieuw.':'Controleer je verbinding en probeer opnieuw.');
return r.json()};
const dialog=document.createElement('dialog');dialog.id='orderDesk';
dialog.innerHTML=`<style>
#orderDesk{width:min(920px,96vw);height:min(88dvh,900px);margin:auto;border:0;border-radius:20px;background:#faf5ec;padding:20px;color:#33251c;font:16px/1.45 system-ui;overflow:auto}
#orderDesk::backdrop{background:#21150fb8}#orderDesk h2{margin:0 0 10px;font:600 30px Georgia}#orderDesk p{margin:7px 0}
#orderDesk .tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}
#orderDesk :is(select,input,button,a){background:white;border:1px solid #d5c6b6;border-radius:10px;font:inherit;padding:9px;color:inherit;max-width:100%;box-sizing:border-box}
#orderDesk :is(button,a){cursor:pointer;text-decoration:none}
#orderDesk button:hover,#orderDesk a:hover{background:#884125;color:white}
#orderDesk article{padding:16px;background:white;margin:14px 0;border-radius:14px;overflow-wrap:anywhere;border-left:4px solid #b67139}
#orderDesk pre{font:inherit;white-space:pre-wrap;margin:8px 0}
#orderDesk small{color:#655548}#orderDesk [hidden]{display:none!important}
#openOrders{display:inline-flex!important}#setupOrders{margin:8px 0 18px}
@media(max-width:850px){#app .bar{flex-wrap:wrap;height:auto}#orderDesk{padding:12px}}
</style>
<button type="button" style="float:right" id="deskClose">Sluiten</button>
<h2>Bestellingen & cadeaubonnen</h2>
<p id="deskMsg" role="status"></p>
<form id="deskAuth" hidden><p>Gebruik je gewone dashboardlogin om de aanvragen te bekijken.</p>
<div class="tools"><input type="email" placeholder="E-mailadres" aria-label="E-mailadres dashboard" required autocomplete="username"><input type="password" placeholder="Wachtwoord" aria-label="Wachtwoord dashboard" required autocomplete="current-password"><button>Aanmelden</button></div></form>
<div id="deskView" hidden>
<details id="voucherTools" style="border:1px solid #d5c6b6;background:#fff;padding:14px;border-radius:16px"><summary style="cursor:pointer;font-weight:600">Cadeaubon scannen of code invoeren</summary>
<p>Scan de QR-code of vul de code op de bon in. De volledige waarde wordt in één keer gebruikt.</p>
<div class="tools"><button id="startScan">Camera openen</button><input id="voucherInput" aria-label="Boncode" autocomplete="off" placeholder="PDM-…" maxlength="48"><button id="checkVoucher">Controleer code</button></div>
<video id="voucherCam" style="width:100%;max-height:300px" playsinline muted hidden></video>
<p id="voucherMsg" role="status"></p><button id="useVoucher" hidden>Volledig inwisselen</button></details>
<p id="deskMode"></p>
<div class="tools"><input type="search" id="deskSearch" placeholder="Naam, nummer of e-mail" aria-label="Zoeken op deze pagina"><select id="deskKind" aria-label="Soort"><option value="">Alle aanvragen</option><option>Afhaling</option><option>Levering</option><option>Broodjes</option><option>Cadeaubon</option></select><select id="deskPayment" aria-label="Betaalstatus"><option value="work">Te verwerken</option><option value="">Alle betalingen</option><option value="paid">Betaald via Mollie</option><option value="wait">In afwachting</option><option value="failed">Niet voltooid</option><option value="manual">Zonder Mollie</option></select><select id="deskStage" aria-label="Opvolging"><option value="">Alle statussen</option></select><button id="deskReload">Vernieuwen</button></div>
<div id="deskRows"></div><div class="tools"><button id="deskPrev">Vorige</button><button id="deskNext">Volgende</button></div></div>`;
document.body.append(dialog);
const stages=['Nieuw','Gecontacteerd','Bevestigd','Afgehandeld','Geannuleerd'];
stages.forEach(s=>el('deskStage').add(new Option(s,s)));
let canSend=false,rows=[],offset=0,loading=false;
const msg=s=>el('deskMsg').textContent=s;
let stream,scanTimer,checked='',scanId=0;
const say=t=>el('voucherMsg').textContent=t;
const input=el('voucherInput'),cam=el('voucherCam'),use=el('useVoucher');
const money=n=>(n/100).toLocaleString('nl-BE',{style:'currency',currency:'EUR'});
function stop(){scanId++;clearTimeout(scanTimer);stream?.getTracks().forEach(t=>t.stop());stream=null;cam.srcObject=null;cam.hidden=true;el('startScan').textContent='Camera openen'}
dialog.addEventListener('close',()=>{stop();input.value='';use.hidden=true;checked='';say('')});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
el('voucherTools').ontoggle=()=>{if(!el('voucherTools').open)stop()};
input.oninput=()=>{checked='';use.hidden=true;say('')};
async function check(){
stop();input.oninput();const code=input.value.trim();if(!code){say('Vul de code op de cadeaubon in.');return}
try{const v=await call('check',{code});if(input.value.trim()!==code)return;
if(v.invalid){say('Onbekende boncode. Controleer de code.');return}
if(v.used){say('Al gebruikt op '+new Date(v.used*1000).toLocaleString('nl-BE',{timeZone:'Europe/Brussels'}));return}
checked=code;say('Geldige bon · '+money(v.cents));use.textContent=money(v.cents)+' volledig inwisselen';use.hidden=false
}catch(e){say(e.message)}}
input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();check()}};
el('checkVoucher').onclick=check;
use.onclick=async()=>{if(!checked||checked!==input.value.trim()||!confirm(use.textContent+'? Dit kan maar één keer.'))return;
use.disabled=true;const code=checked;try{const r=await call('redeem',{code});use.hidden=true;checked='';say(r.done?'Ingewisseld · '+money(r.cents):'Niet ingewisseld. Controleer de status opnieuw.');refresh()}catch(e){say(e.message)}finally{use.disabled=false}};
el('startScan').onclick=async()=>{
if(stream){stop();return}stop();input.oninput();const id=scanId;
try{
if(!window.jsQR){await new Promise((ok,fail)=>{const s=document.createElement('script');s.src='jsQR.js';s.onload=ok;s.onerror=fail;document.head.append(s)})}
if(id!==scanId)return;
const live=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
if(id!==scanId){live.getTracks().forEach(t=>t.stop());return}
stream=live;cam.srcObject=live;cam.hidden=false;el('startScan').textContent='Camera sluiten';await cam.play();say('Houd de QR-code voor de camera.');
const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
function frame(){if(id!==scanId)return;
if(cam.videoWidth&&cam.readyState>=2){c.width=Math.min(800,cam.videoWidth);c.height=Math.round(cam.videoHeight*c.width/cam.videoWidth);ctx.drawImage(cam,0,0,c.width,c.height);const qr=window.jsQR(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height);if(qr){input.value=qr.data.slice(0,48);check();return}}
scanTimer=setTimeout(frame,180)}frame()
}catch{stop();say('Camera niet beschikbaar. Geef toestemming of typ de code over.')}};
function render(){
const list=el('deskRows');list.replaceChildren();
const payment=r=>['sent','sending','paid_mail_failed'].includes(r.state)?'paid':r.state==='pending'?'wait':r.state?'failed':'manual';
const match=rows.filter(r=>(el('deskPayment').value==='work'?(['paid','manual'].includes(payment(r))&&!['Geannuleerd','Afgehandeld'].includes(r.stage)):(!el('deskPayment').value||payment(r)===el('deskPayment').value))&&(!el('deskStage').value||el('deskStage').value===r.stage)&&r.category.toLowerCase().includes(el('deskKind').value.toLowerCase())&&(r.ref+' '+(r.payment||'')+' '+r.contact+r.summary).toLowerCase().includes(el('deskSearch').value.toLowerCase()));
if(!match.length)list.textContent='Geen aanvragen in deze selectie.';
for(const r of match){
const person=JSON.parse(r.contact),card=document.createElement('article');
function add(tag,t,parent=card){const node=document.createElement(tag);node.textContent=t;parent.append(node);return node}
const paid=payment(r)==='paid';
add('strong',r.ref+' · '+r.category);
const status=add('p',({paid:'Betaald via Mollie',wait:'Wacht op betaling · nog niet klaarmaken',failed:'Betaling niet voltooid · niet klaarmaken',manual:'Zonder online betaling'})[payment(r)]+(r.cents?' · '+money(r.cents):''));
status.style.cssText='font-weight:700;color:'+(paid?'#20533d':'#874126');
add('p',person.name+' · '+new Date(r.created*1000).toLocaleString('nl-BE',{timeZone:'Europe/Brussels'}));
if(r.payment)add('small','Mollie · '+r.payment);
add('pre',r.summary.startsWith(r.ref+'\n')?r.summary.slice(r.ref.length+1):r.summary);add('small','Mail · '+(r.state==='sending'?'Wordt verwerkt':r.mail));
const controls=add('div','');controls.className='tools';
if(canSend&&r.stage!=='Geannuleerd'&&!r.state&&r.mail==='Niet verstuurd'){
const retry=add('button','Verstuur ontvangstmail',controls);
retry.onclick=async()=>{retry.disabled=true;try{await call('retry',{ref:r.ref});await refresh()}catch(e){msg('Mail niet verstuurd. Controleer Brevo.');retry.disabled=false}}}
const sel=add('select','',controls);sel.setAttribute('aria-label','Opvolging '+r.ref);
stages.forEach(s=>sel.add(new Option(s,s,false,s===r.stage)));
sel.onchange=async()=>{sel.disabled=true;try{await call('stage',{ref:r.ref,stage:sel.value});r.stage=sel.value;render();msg('Status aangepast. Er is geen automatische mail verzonden.')}catch(e){sel.value=r.stage;msg(e.message)}finally{sel.disabled=false}};
const body='Dag '+person.name+',\n\nBedankt voor je aanvraag bij Pain du Mie.\n\n'+r.summary+'\nWe nemen contact op om de verdere afspraken te maken.\n\nGroetjes,\nPain du Mie';
add('a',person.email,controls).href='mailto:'+encodeURIComponent(person.email)+'?subject='+encodeURIComponent('Pain du Mie · '+r.ref)+'&body='+encodeURIComponent(body);
if(person.phone&&person.phone!=='-')add('a',person.phone,controls).href='tel:'+person.phone.replace(/[^0-9+]/g,'');
if(person.gifts?.length&&r.stage!=='Geannuleerd'){
person.gifts.forEach((g,i)=>{
const spent=(r.spent||'').split(',').includes(String(i)),issued=(r.issued||'').split(',').includes(String(i));
if(spent){add('p','Bon '+(i+1)+' · '+money(g.price)+' · Ingewisseld');return}
if(r.state&&(!paid||!issued)){add('p',paid?'Bon in verwerking':payment(r)==='wait'?'Bon wacht op betaling.':'Geen bon uitgegeven.');return}
const label='Bon '+(i+1)+' · '+money(g.price);
const b=add('button',issued?label+' · Download PDF':label+' · Betaling bevestigen en bon maken',controls);
if(issued&&!r.state)add('small','Betaling handmatig bevestigd · Bon actief');
b.onclick=async()=>{if(!issued&&!confirm('Heb je '+money(g.price)+' ontvangen voor '+r.ref+'? Alleen bevestigen na betaling. De bon wordt meteen geldig.'))return;
b.disabled=true;try{const result=await call('issue',{ref:r.ref,idx:i,paid:!issued});
const url=URL.createObjectURL(new Blob([Uint8Array.from(atob(result.pdf),x=>x.charCodeAt(0))],{type:'application/pdf'}));
const a=document.createElement('a');a.href=url;a.download='Pain-du-Mie-'+r.ref+'-'+(i+1)+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);await refresh();msg('PDF gedownload. Stuur deze bon naar '+person.email+'.')
}catch(e){msg('Bon niet beschikbaar. Vernieuw de lijst en controleer de status.')}finally{b.disabled=false}}
})}
list.append(card)}
}
async function refresh(){
if(loading)return;loading=true;
try{
if(!sessionStorage.getItem('pdm-desk')){el('deskAuth').hidden=false;el('deskView').hidden=true;return}
const data=await call('list',{offset});if(!dialog.open)return;
canSend=data.active;rows=data.rows;el('deskAuth').hidden=true;el('deskView').hidden=false;
el('deskMode').textContent=(data.pay?'Mollie actief · Te verwerken toont betaalde bestellingen en eerdere handmatige aanvragen':'Neem zelf contact op voor de betaling')+' · '+(data.active?'Controleer de mailstatus per bestelling. Neem zelf contact op als de mail ontbreekt.':'Automatische mails staan uit. Kies bij handmatig mailen info@paindumie.be als afzender.');
el('deskPrev').disabled=!offset;el('deskNext').disabled=rows.length<100;msg('Pagina '+(offset/100+1)+' · '+rows.filter(r=>r.stage==='Nieuw'&&(!r.state||['sent','sending','paid_mail_failed'].includes(r.state))).length+' nieuw op deze pagina');render()
}catch(e){msg(e.message);if(!sessionStorage.getItem('pdm-desk')){el('deskAuth').hidden=false;el('deskView').hidden=true}}finally{loading=false}}
async function login(email,password){
const d=await call('login',{email:email.trim().toLowerCase(),password});sessionStorage.setItem('pdm-desk',d.key);badge();if(dialog.open)refresh()}
el('deskAuth').onsubmit=async e=>{e.preventDefault();const f=e.target;try{await login(f.elements[0].value,f.elements[1].value)}catch(err){msg(err.message)}finally{f.reset()}};
el('loginForm').addEventListener('submit',()=>login(el('gMail').value,el('gPass').value).catch(()=>{}));
el('logoutBtn').addEventListener('click',()=>{call('logout').catch(()=>{});sessionStorage.removeItem('pdm-desk');dialog.close()});
for(const [id,target] of [['openOrders','boekBtn'],['setupOrders','setupForm']]){
const btn=document.createElement('button');btn.id=id;btn.className='btn primary';btn.type='button';btn.textContent='Bestellingen & cadeaubonnen';btn.onclick=()=>{dialog.showModal();offset=0;refresh()};
if(id==='openOrders')el(target).before(btn);else el(target).prepend(btn)}
el('deskClose').onclick=()=>dialog.close();dialog.onclose=()=>{rows=[];el('deskRows').replaceChildren();el('deskView').hidden=true;el('deskAuth').reset();msg('')};
el('deskReload').onclick=refresh;el('deskPrev').onclick=()=>{offset=Math.max(0,offset-100);refresh()};el('deskNext').onclick=()=>{offset+=100;refresh()};
for(const id of ['deskSearch','deskStage','deskKind','deskPayment'])el(id).oninput=render;
async function badge(){
if(document.hidden||!sessionStorage.getItem('pdm-desk'))return;
try{const {count}=await call('count');for(const id of ['openOrders','setupOrders'])el(id).textContent='Bestellingen & cadeaubonnen'+(count?' ('+count+' nieuw)':'')}catch{}}
badge();window.addEventListener('focus',badge);
setInterval(()=>{badge();if(dialog.open&&!document.hidden&&!dialog.querySelector('select:focus')&&sessionStorage.getItem('pdm-desk'))refresh()},30000)
})();