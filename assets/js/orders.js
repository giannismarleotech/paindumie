;(()=>{const C=window.PDM,bar=document.querySelector('.pdm-links');if(!C||!bar)return;
const old=document.getElementById('shop');if(old){old.close();old.remove()}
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
<p>Je aanvraag komt rechtstreeks bij Pain du Mie terecht. We nemen zelf contact op voor de bevestiging en betaling. Je betaalt nu niets. Een aanvraag is geen geldige cadeaubon.</p>
<small>Vragen? Bel 0498 48 22 56. <a style="text-decoration:underline" href="mailto:paindumie.bazel@gmail.com">Hulp nodig?</a></small>
<button type="submit">Aanvraag versturen</button><textarea id="copyOrder" readonly hidden aria-label="Kopie van je aanvraag" rows="8"></textarea><small id="sendHelp" hidden></small></form>`;
const q=id=>d.querySelector('#'+id), f=d.querySelector('form'), counts=items.map(()=>0), gifts=[];
d.querySelector('header button').onclick=()=>d.close();
function tab(g){q('giftPane').hidden=!g;q('foodPane').hidden=g;q('giftTab').classList.toggle('on',g);q('foodTab').classList.toggle('on',!g);d.scrollTop=0}
q('giftTab').onclick=()=>tab(true);q('foodTab').onclick=()=>tab(false);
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
let requestId=crypto.randomUUID();
fetch(endpoint,{cache:'no-store'}).then(r=>r.json()).then(data=>{if(data.active){
submit.textContent=data.pay?'Betalen met Mollie':'Aanvraag versturen';q('checkout').querySelector('p').textContent='We nemen contact op om je aanvraag en betaling te bespreken. Je betaalt nu niets. Dit is geen betaalbewijs of geldige bon.';if(data.pay)q('checkout').querySelector('p').textContent='Na betaling ontvang je een e-mail met het overzicht en eventuele cadeaubonnen. Pain du Mie bevestigt je afhaaluur apart.';q('checkout').querySelector(':scope > small').firstChild.textContent='Vragen? Bel 0498 48 22 56. '}}).catch(()=>{});
f.onsubmit=async e=>{
if(!q('pickup').hidden&&q('day').value+' '+q('hour').value<=timeBE()){e.preventDefault();q('hour').setCustomValidity('Kies een toekomstig tijdstip.');q('hour').reportValidity();return}
if(!summary||q('checkout').hidden){e.preventDefault();return}e.preventDefault();if(submit.disabled)return;{
q('sendHelp').hidden=true;submit.disabled=true;submit.textContent='Bezig met versturen…';
try{
const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({requestId,name:f.elements.Naam.value.trim(),email:f.elements.email.value.trim(),phone:f.elements.Telefoon.value.trim(),counts,gifts,when:q('pickup').hidden?'':q('day').value+' '+q('hour').value})});
const result=await r.json();if(!r.ok||!result.ref)throw Error();
if(result.checkout){const dest=new URL(result.checkout);if(dest.protocol!=='https:'||!/(^|\.)mollie\.com$/.test(dest.hostname))throw Error();location.assign(dest.href);return}
const qHour=q('pickup').hidden?'':q('day').value+' '+q('hour').value;f.replaceChildren();const p=document.createElement('p');p.style.whiteSpace='pre-line';p.textContent='Bedankt! Je aanvraag '+result.ref+' staat bij Pain du Mie in het dashboard. We nemen zelf contact op voor de bevestiging en betaling.'+(result.mailed?' Je ontvangt ook een overzicht per mail.':' Bewaar dit overzicht als referentie.')+'\n\n'+summary+(qHour?'\nGewenst afhaalmoment: '+qHour:'');f.append(p);bar.firstChild.textContent='Nieuwe bestelling';bar.firstChild.onclick=bar.lastChild.onclick=()=>location.reload();
}catch{
q('sendHelp').hidden=false;q('sendHelp').textContent='We konden je aanvraag niet bevestigen. Controleer je gegevens of bel 0498 48 22 56. Probeer opnieuw met dezelfde gegevens.';submit.disabled=false;submit.textContent='Opnieuw proberen';
}return;
}
};
if(['#cadeaubon','#bestellen'].includes(location.hash))openShop(location.hash==='#cadeaubon');
})();
