// Contatti codificati: nel codice della pagina non compaiono in chiaro,
// cosi i raccoglitori automatici di spam non li trovano. Vengono
// ricostruiti solo al momento del clic sui pulsanti di contatto.
const EMAIL = atob("TWFyY29mYXp6aW5pQG1lLmNvbQ==");
const WA = atob("MzQ3NTc5MjkxNg=="); // WhatsApp / telefono (senza prefisso)

function openContact(kind, text){
  if(kind === 'email'){
    location.href = 'mailto:' + EMAIL + (text ? '?subject=' + encodeURIComponent(text) : '');
  } else if(kind === 'tel'){
    location.href = 'tel:+39' + WA;
  } else {
    window.open('https://wa.me/39' + WA + (text ? '?text=' + encodeURIComponent(text) : ''), '_blank');
  }
}

function togglePayPalQR(){
  const show = document.getElementById('payment').value === 'PayPal';
  document.getElementById('paypal-qr-box').style.display = show ? 'block' : 'none';
}


const products=[{name:"Confezione da 6 uova",price:3},{name:"Confezione da 10 uova",price:5},{name:"Confezione da 12 uova",price:6},{name:"Trinciapollo Gazzella T01 — TOMACH Premana",price:45},{name:"Box regalo di Natale — trinciapollo + 12 uova",price:50}];let cart=[0,0,0,0,0];
const euro=n=>n.toFixed(2).replace('.',',')+' €';
const total=()=>cart.reduce((t,q,i)=>t+(q||0)*((products[i]||{}).price||0),0);
function update(){document.getElementById('count').textContent=cart.reduce((a,b)=>a+(b||0),0)}
function add(i){cart[i]=(cart[i]||0)+1;update()}
function openCart(){document.getElementById('cartModal').classList.add('open');render();togglePayPalQR()}
function closeCart(){document.getElementById('cartModal').classList.remove('open');if(!cart.some(q=>q>0)){const res=document.getElementById('result');if(res){res.innerHTML='';res.style.display='none'}}}
function render(){let rows=cart.map((q,i)=>q?`<div class="line"><span>${products[i].name}</span><span class="qty"><button onclick="change(${i},-1)">−</button> ${q} <button onclick="change(${i},1)">+</button></span></div>`:'').join('');const empty=!cart.some(q=>q>0);document.getElementById('items').innerHTML=rows||'<div class="empty">Il carrello è vuoto. <a href="negozio.html">Vai al negozio</a> e aggiungi una confezione.</div>';document.getElementById('total').innerHTML=total()?`<span>Totale</span><span>${euro(total())}</span>`:'';const show=empty?'none':'';const of=document.getElementById('orderForm');if(of)of.style.display=show;document.querySelectorAll('.checkout').forEach(b=>b.style.display=show);const cn=document.getElementById('checkoutNote');if(cn)cn.style.display=show;if(empty){const pq=document.getElementById('paypal-qr-box');if(pq)pq.style.display='none';const res=document.getElementById('result');if(res){res.innerHTML='';res.style.display='none'}}else{const res=document.getElementById('result');if(res)res.style.display='';togglePayPalQR()}}
function change(i,n){cart[i]=Math.max(0,cart[i]+n);update();render()}
function escHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function sendOrder(){
  const v=id=>document.getElementById(id).value.trim();
  const box=document.getElementById('result');
  let lines=cart.map((q,i)=>q?`- ${q} x ${products[i].name} (${euro(q*products[i].price)})`:null).filter(Boolean);
  if(!lines.length){box.innerHTML='<p class="note">Aggiungi almeno una confezione al carrello.</p>';return}
  if(!v('name')||!v('phone')||!v('address')||!v('city')){box.innerHTML='<p class="note">Compila nome, telefono, indirizzo e comune per poter inviare l’ordine.</p>';return}
  const pp=v('payment')==='PayPal';
  const body=`Nuovo ordine dal sito Fazzini Pollami\n\n${lines.join('\n')}\n\nTotale: ${euro(total())}\nPagamento: ${pp?'PayPal (QR code personale)':'Alla consegna'}\n\nNome: ${v('name')}\nTelefono: ${v('phone')}\nIndirizzo: ${v('address')}, ${v('city')}\nNote: ${v('extra')||'nessuna'}`;
  const subject='Nuovo ordine - '+v('name');
  const mailto='mailto:'+EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);

  // Apertura automatica del programma di posta
  const a=document.createElement('a');
  a.href=mailto;
  a.style.display='none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);

  let msg='';
  if(pp){
    msg+='<p class="note"><strong>Hai scelto PayPal.</strong> Scansiona il QR code qui sopra con l’app PayPal o con la fotocamera del telefono per completare il pagamento.</p>';
  }
  msg+='<p class="note">Si è aperta la tua app di posta con l’ordine pronto: premi Invia. Se non si apre nulla, copia il testo qui sotto e invialo a <strong>'+EMAIL+'</strong>.</p>';
  msg+='<textarea id="orderText" style="width:100%;min-height:150px;padding:10px" readonly>'+escHtml(body)+'</textarea>';
  msg+='<p><button class="add" id="copyBtn" onclick="copyOrder()">Copia il testo dell’ordine</button></p>';
  box.innerHTML=msg;
}

function orderLines(){
  return cart.map((q,i)=>q?`- ${q} x ${products[i].name} (${euro(q*products[i].price)})`:null).filter(Boolean);
}
function validateOrder(lines){
  const v=id=>document.getElementById(id).value.trim();
  const box=document.getElementById('result');
  if(!lines.length){box.innerHTML='<p class="note">Aggiungi almeno una confezione al carrello.</p>';return null}
  if(!v('name')||!v('phone')||!v('address')||!v('city')){box.innerHTML='<p class="note">Compila nome, telefono, indirizzo e comune per poter inviare l’ordine.</p>';return null}
  return v;
}
function sendOrderWhatsApp(){
  const lines=orderLines();
  const v=validateOrder(lines);
  if(!v) return;
  const pp=v('payment')==='PayPal';
  const body=`Nuovo ordine dal sito Fazzini Pollami\n\n${lines.join('\n')}\n\nTotale: ${euro(total())}\nPagamento: ${pp?'PayPal (QR code personale)':'Alla consegna'}\n\nNome: ${v('name')}\nTelefono: ${v('phone')}\nIndirizzo: ${v('address')}, ${v('city')}\nNote: ${v('extra')||'nessuna'}`;
  window.open('https://wa.me/39'+WA+'?text='+encodeURIComponent(body),'_blank');
  document.getElementById('result').innerHTML='<p class="note">Si è aperta la chat WhatsApp con l’ordine già scritto: premi Invia per completarlo.</p>';
}
function copyOrder(){
  const t=document.getElementById('orderText');
  const btn=document.getElementById('copyBtn');
  const done=()=>{btn.textContent='Testo copiato ✓'};
  if(navigator.clipboard){
    navigator.clipboard.writeText(t.value).then(done).catch(()=>{t.select();document.execCommand('copy');done()});
  }else{t.select();document.execCommand('copy');done()}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart()});

// ===== Animazioni ===== 
document.addEventListener('DOMContentLoaded',()=>{
  const els=document.querySelectorAll('section,.story,.product,.bird,.step');
  // Sicurezza: se il browser non supporta l'animazione, mostra tutto subito
  if(!('IntersectionObserver' in window)) return;
  els.forEach(el=>el.classList.add('reveal'));
  const io=new IntersectionObserver(entries=>{
    entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target)}});
  },{threshold:.05});
  els.forEach(el=>io.observe(el));
  // Sicurezza: dopo 2 secondi tutto è visibile, anche se l'osservatore non si attiva
  setTimeout(()=>els.forEach(el=>el.classList.add('visible')),1200);
});
// piccolo rimbalzo del contatore quando si aggiunge un prodotto
function bumpCounter(){const s=document.querySelector('.cartbtn span');if(!s)return;s.classList.add('bump');setTimeout(()=>s.classList.remove('bump'),250)}

document.addEventListener('click',e=>{if(e.target.classList&&e.target.classList.contains('add'))bumpCounter()});


// ===== Lettore MP3 con playlist =====
// Per aggiungere un brano: copi il file .mp3 nella cartella del sito
// e aggiunga una riga qui sotto. Il primo brano resta quello già caricato.
const PLAYLIST = [
  {src:'radio.mp3', title:'Fazzini Pollami sigla 2026'},
  {src:'sigla-2025.mp3', title:'Sigla 2025'},
  {src:'brano2.mp3', title:'Mezzogiorno a Giabbio'},
  {src:'brano3.mp3', title:'La leggenda dell\'asino sul campanile', featured:true},
];
let trackIndex = 0;
const audio = new Audio();
audio.preload = 'none';
audio.src = PLAYLIST[0].src;

function escT(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function renderPlayer(){
  const p = document.getElementById('mp3panel');
  if(!p) return;
  const cur = PLAYLIST[trackIndex];
  const list = PLAYLIST.map((t,i)=>`<li><button class="${i===trackIndex?'on':''}${t.featured?' feat':''}" onclick="playTrack(${i})">${t.featured?'★ ':''}${i===trackIndex && !audio.paused ? '▶ ' : ''}${escT(t.title)}</button></li>`).join('');
  p.innerHTML = `
    <div class="mp3head"><b>Fazzini Pollami Compilation</b><button class="mp3close" onclick="togglePlayer()" aria-label="Chiudi">×</button></div>
    <div class="mp3now">${cur.featured?'★ In evidenza · ':''}${escT(cur.title)}</div>
    <div class="mp3ctrl">
      <button class="mp3hen" onclick="prevTrack()" aria-label="Brano precedente">🐔</button>
      <button class="mp3play" onclick="togglePlay()" aria-label="Play o pausa">🐥</button>
      <button class="mp3hen mp3fwd" onclick="nextTrack()" aria-label="Brano successivo">🐔</button>
    </div>
    <ol class="mp3list">${list}</ol>`;
  const btn = document.getElementById('radioBtn');
  if(btn) btn.setAttribute('aria-pressed', audio.paused ? 'false' : 'true');
}
function loadTrack(i, play){
  trackIndex = (i + PLAYLIST.length) % PLAYLIST.length;
  audio.src = PLAYLIST[trackIndex].src;
  renderPlayer();
  if(play) audio.play().catch(()=>{});
}
function playTrack(i){ loadTrack(i, true); }
function playFeatured(i){
  const p = document.getElementById('mp3panel');
  if(p && !p.classList.contains('open')) p.classList.add('open');
  playTrack(i);
}
function prevTrack(){ loadTrack(trackIndex - 1, !audio.paused); }
function nextTrack(){ loadTrack(trackIndex + 1, !audio.paused); }
function togglePlay(){
  if(audio.paused){ audio.play().catch(()=>{}); } else { audio.pause(); }
  renderPlayer();
}
function togglePlayer(){
  const p = document.getElementById('mp3panel');
  if(p) p.classList.toggle('open');
}
audio.addEventListener('play', renderPlayer);
audio.addEventListener('pause', renderPlayer);
audio.addEventListener('ended', ()=> nextTrack());

document.addEventListener('DOMContentLoaded', ()=>{
  const p = document.createElement('div');
  p.id = 'mp3panel';
  document.body.appendChild(p);
  renderPlayer();
});

// ===== Installazione come app =====
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{})});
}
let deferredInstall = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstall = e;
  const b = document.getElementById('installBtn');
  if(b) b.hidden = false;
  const h = document.getElementById('installHint');
  if(h) h.hidden = true;
});
document.addEventListener('DOMContentLoaded',()=>{
  setTimeout(()=>{
    const h = document.getElementById('installHint');
    if(h && !deferredInstall && !window.matchMedia('(display-mode: standalone)').matches) h.hidden = false;
  },1500);
});
function installApp(){
  if(!deferredInstall) return;
  deferredInstall.prompt();
  deferredInstall.userChoice.finally(()=>{ deferredInstall = null; const b=document.getElementById('installBtn'); if(b) b.hidden = true; });
}

// ===== Iscrizione sconti e novità =====
function submitSignup(e){
  e.preventDefault();
  const name=document.getElementById('suName').value.trim();
  const email=document.getElementById('suEmail').value.trim();
  const ok=document.getElementById('suConsent').checked;
  const out=document.getElementById('suResult');
  if(!name){out.textContent='Scrivi il tuo nome.';return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){out.textContent='Controlla che l’e-mail sia scritta bene.';return}
  if(!ok){out.textContent='Per iscriverti serve il consenso.';return}
  const subject='Nuova iscrizione sconti e novità';
  const body=`Nuova iscrizione a sconti e novità\n\nNome: ${name}\nE-mail: ${email}\nConsenso: sì`;
  const a=document.createElement('a');
  a.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  a.style.display='none';document.body.appendChild(a);a.click();document.body.removeChild(a);
  out.innerHTML='Grazie, '+escHtml(name)+'! Si è aperta la posta con la tua iscrizione: premi Invia per completarla.';
}
