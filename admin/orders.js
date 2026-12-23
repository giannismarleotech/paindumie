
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
<p id="deskMode"></p>
<div class="tools"><input type="search" id="deskSearch" placeholder="Naam, nummer of e-mail" aria-label="Zoeken op deze pagina"><select id="deskKind" aria-label="Soort"><option value="">Alle aanvragen</option><option>Broodjes</option><option>Cadeaubon</option></select><select id="deskStage" aria-label="Opvolging"><option value="">Alle statussen</option></select><button id="deskReload">Vernieuwen</button></div>
<div id="deskRows"></div><div class="tools"><button id="deskPrev">Vorige</button><button id="deskNext">Volgende</button></div></div>`;
document.body.append(dialog);
const stages=['Nieuw','Gecontacteerd','Bevestigd','Afgehandeld','Geannuleerd'];
stages.forEach(s=>el('deskStage').add(new Option(s,s)));
let canSend=false,rows=[],offset=0,loading=false;
const msg=s=>el('deskMsg').textContent=s;
function render(){
const list=el('deskRows');list.replaceChildren();
const match=rows.filter(r=>(!el('deskStage').value||el('deskStage').value===r.stage)&&r.category.toLowerCase().includes(el('deskKind').value.toLowerCase())&&(r.contact+r.summary).toLowerCase().includes(el('deskSearch').value.toLowerCase()));
if(!match.length)list.textContent='Geen aanvragen in deze selectie.';
for(const r of match){
const person=JSON.parse(r.contact),card=document.createElement('article');
function add(tag,t,parent=card){const node=document.createElement(tag);node.textContent=t;parent.append(node);return node}
add('strong',r.category+' · '+person.name);add('p',new Date(r.created*1000).toLocaleString('nl-BE',{timeZone:'Europe/Brussels'})+' · '+(r.state==='sent'||r.state==='sending'?'Betaald':r.state==='pending'?'Betaling nog niet bevestigd':'Zonder online betaling'));
add('pre',r.summary);add('small','Klantmail · '+(r.state==='sent'?'Aangeboden aan Brevo':r.mail));
const controls=add('div','');controls.className='tools';
if(canSend&&!r.state&&r.mail==='Niet verstuurd'){
const retry=add('button','Verstuur ontvangstmail',controls);
retry.onclick=async()=>{retry.disabled=true;try{await call('retry',{ref:r.ref});await refresh()}catch(e){msg('Mail niet verstuurd. Controleer Brevo.');retry.disabled=false}}}
const sel=add('select','',controls);sel.setAttribute('aria-label','Opvolging '+r.ref);
stages.forEach(s=>sel.add(new Option(s,s,false,s===r.stage)));
sel.onchange=async()=>{sel.disabled=true;try{await call('stage',{ref:r.ref,stage:sel.value});r.stage=sel.value;render();msg('Status aangepast. Er is geen automatische mail verzonden.')}catch(e){sel.value=r.stage;msg(e.message)}finally{sel.disabled=false}};
const body='Dag '+person.name+',\n\nBedankt voor je aanvraag bij Pain du Mie.\n\n'+r.summary+'\nWe nemen contact op om de verdere afspraken te maken.\n\nGroetjes,\nPain du Mie';
add('a',person.email,controls).href='mailto:'+encodeURIComponent(person.email)+'?subject='+encodeURIComponent('Pain du Mie · '+r.ref)+'&body='+encodeURIComponent(body);
if(person.phone&&person.phone!=='-')add('a',person.phone,controls).href='tel:'+person.phone.replace(/[^0-9+]/g,'');
list.append(card)}
}
async function refresh(){
if(loading)return;loading=true;
try{
if(!sessionStorage.getItem('pdm-desk')){el('deskAuth').hidden=false;el('deskView').hidden=true;return}
const data=await call('list',{offset});if(!dialog.open)return;
canSend=data.active;rows=data.rows;el('deskAuth').hidden=true;el('deskView').hidden=false;
el('deskMode').textContent=(data.pay?'Mollie actief':'Neem zelf contact op voor de betaling')+' · '+(data.active?'Bekijk de mailstatus per aanvraag.':'Automatische mails staan uit. Kies bij handmatig mailen info@paindumie.be als afzender.');
el('deskPrev').disabled=!offset;el('deskNext').disabled=rows.length<100;msg('Pagina '+(offset/100+1)+' · '+rows.filter(r=>r.stage==='Nieuw').length+' nieuw op deze pagina');render()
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
for(const id of ['deskSearch','deskStage','deskKind'])el(id).oninput=render;
async function badge(){
if(document.hidden||!sessionStorage.getItem('pdm-desk'))return;
try{const {count}=await call('count');for(const id of ['openOrders','setupOrders'])el(id).textContent='Bestellingen & cadeaubonnen'+(count?' ('+count+' nieuw)':'')}catch{}}
badge();window.addEventListener('focus',badge);
setInterval(()=>{badge();if(dialog.open&&!document.hidden&&!dialog.querySelector('select:focus')&&sessionStorage.getItem('pdm-desk'))refresh()},30000)
})();