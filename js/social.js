/* Enlaces de redes sociales (Facebook / TikTok): validación, botones y pie de página */
function socialUrl(v,kind){
 v=String(v||'').trim();if(!v)return '';
 if(!/^https?:\/\//i.test(v))v='https://'+v;
 let u;try{u=new URL(v)}catch{return ''}
 if(u.protocol!=='https:'&&u.protocol!=='http:')return '';
 const h=u.hostname.toLowerCase(),ok={facebook:['facebook.com','fb.com','fb.watch'],tiktok:['tiktok.com']}[kind]||[];
 return ok.some(d=>h===d||h.endsWith('.'+d))?u.href:'';
}
function socialLinksHtml(o){
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 o=o||{};const fb=socialUrl(o.facebook,'facebook'),tk=socialUrl(o.tiktok,'tiktok');
 return (fb?`<a class="social-link" href="${esc(fb)}" target="_blank" rel="noopener noreferrer">Facebook</a>`:'')+(tk?`<a class="social-link" href="${esc(tk)}" target="_blank" rel="noopener noreferrer">TikTok</a>`:'');
}
(function(){
 const el=document.getElementById('footerSocial');if(!el)return;
 let s={};try{s=JSON.parse(localStorage.getItem('bn_settings'))||{}}catch{}
 const html=socialLinksHtml(s);el.innerHTML=html?'<span class="social-label">Síguenos:</span>'+html:'';
})();

/* ===== Números de contacto y referencia (se editan en Administración > Ajustes) ===== */
const contactEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const contactDigits=n=>String(n||'').replace(/\D/g,'');
function contactValid(n){const d=contactDigits(n);return d.length>=6&&d.length<=15&&/^[+()\d][\d\s()+-]*$/.test(String(n).trim())}
function contactTel(n){return (String(n).trim().startsWith('+')?'+':'')+contactDigits(n)}
/* Sin código de país y de 8 dígitos o menos se asume Bolivia (591) */
function contactWa(n){let d=contactDigits(n);if(!String(n).trim().startsWith('+')&&d.length<=8)d='591'+d;return 'https://wa.me/'+d}
function contactSettings(){try{return JSON.parse(localStorage.getItem('bn_settings'))||{}}catch{return {}}}
function contactList(){const s=contactSettings();return (Array.isArray(s.contacts)?s.contacts:[]).filter(c=>c&&contactValid(c.number))}
function contactText(){return contactList().map(c=>c.number+(c.label?' ('+c.label+')':'')).join(' · ')}
function refText(){return String(contactSettings().reference||'').trim()}
(function(){
 const sec=document.getElementById('contacto');if(!sec)return;
 const list=contactList(),ref=refText();
 if(!list.length&&!ref){sec.classList.add('hidden');return}
 document.getElementById('contactList').innerHTML=list.map(c=>`<div class="contact-item"><span class="contact-label">${contactEsc(c.label||'Teléfono')}</span><a class="contact-num" href="tel:${contactEsc(contactTel(c.number))}">${contactEsc(c.number)}</a>${c.wa?`<a class="social-link" href="${contactEsc(contactWa(c.number))}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`:''}</div>`).join('');
 document.getElementById('contactRef').innerHTML=ref?`<b>Referencia:</b> ${contactEsc(ref)}`:'';
 sec.classList.remove('hidden');
})();
