// Page « Bienvenue / À propos » : s'ouvre au premier passage de chaque mois, et par tout bouton [data-guide].
// Commun au site du Coran et au site de la sîra. Données : window.GUIDE_DATA (guide-data.js). Langue = <html lang>.
(()=>{
const D=window.GUIDE_DATA||{},S=D.site,K=S+'_guide_mois';
const lang=()=>{const l=(document.documentElement.lang||'fr').slice(0,2);return D.t[l]?l:(D.t.en?'en':'fr')};
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=`#gd{position:fixed;inset:0;z-index:2147483200;background:rgba(10,6,2,.72);display:flex;align-items:center;justify-content:center;padding:3vh 3vw}
#gd .gb{background:#f4e8cc linear-gradient(#f7eed8,#efdfbb);color:#2b1d0e;max-width:780px;width:100%;max-height:94vh;overflow:auto;border-radius:14px;box-shadow:0 12px 60px rgba(0,0,0,.6);border:1px solid #b88a3e;padding:2.2em 2.6em 1.6em;font-size:17px;line-height:1.6}
#gd h2{margin:0 0 .4em;font-size:1.7em;color:${D.col||'#6b4410'};text-align:center}
#gd .ld{text-align:center;font-style:italic;margin:0 0 1em}
#gd h3{margin:1.1em 0 .35em;font-size:1.15em;color:${D.col||'#6b4410'};border-bottom:1px solid rgba(138,90,20,.35);padding-bottom:.15em}
#gd ul{margin:.2em 0;padding-inline-start:1.3em}#gd li{margin:.25em 0}#gd p{margin:.35em 0}
#gd .hd{font-size:.95em;background:rgba(138,90,20,.09);border-inline-start:3px solid ${D.col||'#8a5a14'};padding:.4em .8em;border-radius:4px}
#gd .lk{display:flex;flex-wrap:wrap;gap:.5em;margin:.5em 0}
#gd .lk a,#gd .lk button,#gd .go{font:inherit;font-size:.92em;border-radius:20px;padding:.35em 1em;border:1px solid ${D.col||'#8a5a14'};background:transparent;color:${D.col||'#6b4410'};cursor:pointer;text-decoration:none}
#gd .lk span{font-size:.92em;padding:.35em 1em;border:1px dashed rgba(138,90,20,.5);border-radius:20px;opacity:.75}
#gd .go{display:block;margin:1.3em auto 0;background:${D.col||'#8a5a14'};color:#fff8e8;font-size:1.05em;padding:.5em 2.2em}
#gd .x{position:sticky;top:0;float:right;border:0;background:none;font-size:1.6em;line-height:1;color:#6b4410;cursor:pointer;margin:-.6em -.9em 0 0}
[dir=rtl] #gd .x{float:left;margin:-.6em 0 0 -.9em}
[lang=ar] #gd .gb{font-size:21px;line-height:1.9}
[dir=rtl] #gd .ld{font-style:normal}`;
function open(){
  close();const t=D.t[lang()],c=t.site,u=t.ui;
  if(!document.getElementById('gdcss')){const st=document.createElement('style');st.id='gdcss';st.textContent=css;document.head.appendChild(st)}
  let h=`<div class="gb" role="dialog" aria-modal="true" aria-labelledby="gdt"><button class="x" type="button" aria-label="${E(u[1])}">×</button><h2 id="gdt">${E(c[0])}</h2><p class="ld">${E(c[1])}</p>`;
  for(const [hh,li] of c.slice(2))h+=`<h3>${E(hh)}</h3><ul>${li.map(x=>`<li>${E(x)}</li>`).join('')}</ul>`;
  for(const b of [t.niyya,t.share])h+=`<h3>${E(b[0])}</h3><p>${E(b[1])}</p><p class="hd">${E(b[2])}</p>`;
  h+=`<h3>${E(u[4])}</h3><div class="lk"><button type="button" class="cp">${E(u[2])}</button>`;
  for(const l of D.links){const s=l.k==='app'?t.app[0]:l.k==='app2'?t.app[1]:u[5];h+=l.url?`<a href="${E(l.url)}" target="_blank" rel="noopener">${E(s)}</a>`:`<span>${E(s)}</span>`}
  h+=`</div><button type="button" class="go">${E(u[1])}</button></div>`;
  const w=document.createElement('div');w.id='gd';w.innerHTML=h;document.body.appendChild(w);
  const done=()=>{close();try{localStorage.setItem(K,mois())}catch(e){}};
  w.querySelector('.x').onclick=w.querySelector('.go').onclick=done;
  w.addEventListener('click',e=>{if(e.target===w)done()});
  w.querySelector('.cp').onclick=e=>{const b=e.currentTarget,ok=()=>{b.textContent=u[3];setTimeout(()=>b.textContent=u[2],2500)};
    try{navigator.clipboard.writeText(D.url).then(ok,()=>{prompt('',D.url)})}catch(_){prompt('',D.url)}};
  document.addEventListener('keydown',esc);w.querySelector('.go').focus({preventScroll:true});w.querySelector('.gb').scrollTop=0;
  function esc(e){if(e.key==='Escape'){document.removeEventListener('keydown',esc);done()}}
}
function close(){const w=document.getElementById('gd');if(w)w.remove()}
const mois=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)};
function label(){const t=D.t[lang()];document.querySelectorAll('[data-guide]').forEach(b=>{b.title=t.ui[0];const s=b.querySelector('span');if(s)s.textContent=t.ui[0];else if(!b.dataset.icon)b.textContent=t.ui[0]})}
window.GUIDE={open,label};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-guide]');if(b){e.preventDefault();open()}});
function start(){label();new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  let m=null;try{m=localStorage.getItem(K)}catch(e){}
  if(m!==mois()&&!/[?&]noguide/.test(location.search))setTimeout(open,D.delay||1200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
