// Ouverture immersive de l'accueil : vues aériennes peintes (même style que les scènes) animées au défilement
// (naissance · prophétie · Hégire · Médine · décès), puis menu. Grand écran seulement ; sautée si l'adresse vise un chapitre (#ch-N).
(function(){
const HOST=window.OUV_HOST;
const skip=()=>{if(HOST)HOST.done()};
if(/^#ch-\d+/.test(location.hash)||innerWidth<900)return skip();
// vues : [image, début, fin, zoom départ, zoom fin, décalage x départ %, x fin %, y départ %, y fin %]
const V=[['i1_arabie',0,.11,1.0,1.18,0,0,0,-2],['i2_makka',.08,.27,1.22,1.04,-2,2,1,-1],['i3_hira',.25,.43,1.04,1.2,2,-2,-1,1],
 ['i4_thawr',.41,.52,1.18,1.04,0,-3,0,1],['i5_route',.50,.67,1.05,1.22,-3,3,1,-1],['i6_madina',.65,.83,1.22,1.05,2,-2,-1,1],
 ['i7_crepuscule',.81,.95,1.04,1.16,0,2,0,-1],['i8_ciel',.93,1,1.0,1.1,0,0,0,0]];
const CAP=[[.09,.25,'570','ev_birth','ouv_c_birth'],[.27,.41,'610','ev_nubuwwa','ouv_c_nub'],[.45,.65,'622','ev_hijra','ouv_c_hijra'],
 [.68,.81,'622 – 632','madinah','ouv_c_madina'],[.83,.94,'632','ev_death','ouv_c_death']];
const ss=t=>t<=0?0:t>=1?1:t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;

// ---------- page ----------
const css=`#ouv{position:relative;height:820vh;background:#120c07}
#ouv .stk{position:sticky;top:0;height:100vh;overflow:hidden;color:#f6ead0}
#ouv .pi{position:absolute;inset:-2%;background:#120c07 center/cover no-repeat;opacity:0;will-change:transform,opacity}
#ouv .vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(18,10,4,.62) 100%)}
#ouv .ttl{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;text-shadow:0 2px 18px rgba(0,0,0,.7)}
#ouv .ttl .kufi{font-family:"Katibeh","Amiri",serif;font-size:clamp(30px,4vw,54px);color:#e9c46a}
#ouv h2,#ouv h3,#ouv p{color:#fff4d8}
#ouv .ttl h2{color:#fff4d8;font:700 clamp(40px,5.6vw,84px)/1.05 "Almendra",Georgia,serif;margin:.15em 0 .3em}
#ouv .ttl p{font:italic 22px "Alegreya",Georgia,serif;opacity:.9;margin:0}
#ouv .ttl .ar{display:block;margin-top:46px;font-size:30px;animation:ouvb 1.8s ease-in-out infinite}
@keyframes ouvb{50%{transform:translateY(10px);opacity:.5}}
#ouv .shade{position:absolute;left:0;right:0;bottom:0;height:55vh;pointer-events:none;background:linear-gradient(transparent,rgba(16,9,3,.72));opacity:0}
#ouv .cap{position:absolute;inset-inline-start:7vw;bottom:13vh;max-width:min(620px,44vw);pointer-events:none;text-shadow:0 2px 16px rgba(0,0,0,.8);opacity:0;transform:translateY(16px)}
#ouv .cap .y{font:600 15px "Alegreya",serif;letter-spacing:.32em;color:#e9c46a}
#ouv .cap h3{font:700 clamp(44px,5vw,76px)/1 "Almendra",Georgia,serif;margin:.12em 0 .22em}
#ouv .cap p{font:22px/1.5 "Alegreya",Georgia,serif;margin:0}
#ouv .end{position:absolute;left:0;right:0;bottom:9vh;text-align:center;font:italic 24px "Alegreya",serif;opacity:0;pointer-events:none;text-shadow:0 2px 14px rgba(0,0,0,.8)}
#ouv .lab{position:absolute;pointer-events:none;font:600 16px "Alegreya",serif;color:#fff4d8;text-shadow:0 1px 8px #000;transform:translate(-50%,-150%);white-space:nowrap;opacity:0}
#ouv .skip{position:absolute;top:18px;inset-inline-end:18px;height:40px;padding:0 18px;border-radius:20px;border:1px solid rgba(246,234,208,.6);background:rgba(20,12,6,.45);color:#f6ead0;font:500 15px "Alegreya",serif;cursor:pointer}
#ouv .skip:hover{background:rgba(20,12,6,.75)}
#ouv .bar{position:absolute;left:0;bottom:0;height:3px;background:#e9c46a;width:0}
#ouv .fade{position:absolute;inset:0;background:#f7f4ea;opacity:0;pointer-events:none}
html[dir=rtl] #ouv .bar{left:auto;right:0}
html[dir=rtl] #ouv h3,html[dir=rtl] #ouv .ttl h2{font-family:"Katibeh","Amiri",serif;font-weight:400}
@media (prefers-reduced-motion:reduce){#ouv .ttl .ar{animation:none}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const sec=document.createElement('section');sec.id='ouv';sec.setAttribute('aria-label',T('ouv_sub'));
sec.innerHTML=`<div class="stk">${V.map(v=>`<div class="pi" data-i="${v[0]}"></div>`).join('')}<div class="vig"></div>
<div class="ttl"><div class="kufi">السيرة النبوية</div><h2>${String(T('title')).replace('ﷺ','<span style="font-family:Amiri,serif">ﷺ</span>')}</h2><p>${T('ouv_sub')}</p><span class="ar" aria-hidden="true">↓</span></div>
<div class="shade"></div><div class="cap"><div class="y"></div><h3></h3><p></p></div><div class="end">${T('ouv_end')} ↓</div>
<button class="skip" type="button">${T('ouv_skip')}</button><div class="bar"></div><div class="fade"></div></div>`;
let wrap=null;
if(HOST){wrap=document.createElement('div');wrap.id='ouvwrap';wrap.style.cssText='position:fixed;inset:0;z-index:30;overflow-y:auto;overflow-x:hidden;transition:opacity .9s';wrap.appendChild(sec);document.body.appendChild(wrap);sec.querySelector('.fade').style.background='#0d0a06'}
else document.body.insertBefore(sec,document.body.firstChild);
let fin=false;function finish(){if(fin)return;fin=true;wrap.style.opacity=0;wrap.style.pointerEvents='none';HOST.done();setTimeout(()=>{on=false;wrap.remove()},950)}
const $=s=>sec.querySelector(s),ttl=$('.ttl'),cap=$('.cap'),endEl=$('.end'),bar=$('.bar'),fade=$('.fade'),shade=$('.shade');
const PI=[...sec.querySelectorAll('.pi')];
const toEnd=()=>HOST?finish():scrollTo({top:sec.offsetTop+sec.offsetHeight-2,behavior:'smooth'});
$('.skip').onclick=toEnd;
const prog=()=>{const r=sec.getBoundingClientRect();return Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)))};

// légendes (même sans 3D)
let capI=-1;
function texts(p){
 ttl.style.opacity=1-ss(p/.06);ttl.style.transform=`translateY(${-p*900}px)`;
 let o=0,k=-1;CAP.forEach((c,i)=>{const a=ss((p-c[0])/.025)*(1-ss((p-c[1]+.025)/.025));if(a>o){o=a;k=i}});
 if(k>=0&&k!==capI){capI=k;const c=CAP[k];cap.querySelector('.y').textContent=c[2];cap.querySelector('h3').textContent=T(c[3]);
  cap.querySelector('p').innerHTML=String(T(c[4])).replace(/[&<>]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[m]))}
 cap.style.opacity=o;cap.style.transform=`translateY(${(1-o)*16}px)`;
 endEl.style.opacity=ss((p-.945)/.02)*(1-ss((p-.985)/.01));shade.style.opacity=Math.max(o,endEl.style.opacity);bar.style.width=(p*100)+'%';fade.style.opacity=ss((p-.982)/.018)}

// ---------- vues peintes ----------
// chargement progressif : les deux premières tout de suite, les autres ensuite
PI.forEach((el,k)=>{const go=()=>{const im=new Image();im.onload=()=>{el.style.backgroundImage=`url(${im.src})`;if(k===0&&window.SIRA_READY)SIRA_READY()};im.src='img/intro/'+el.dataset.i+'.webp'};k<2?go():setTimeout(go,300+k*150)});
function draw(p){V.forEach((v,k)=>{const el=PI[k],F=.035;
  const o=k===0?1-ss((p-v[2]+F)/F):k===V.length-1?ss((p-v[1])/F):ss((p-v[1])/F)*(1-ss((p-v[2]+F)/F));
  el.style.opacity=o;if(o<=0)return;const t=Math.max(0,Math.min(1,(p-v[1])/(v[2]-v[1])));
  el.style.transform=`translate(${mix(v[5],v[6],t)}%,${mix(v[7],v[8],t)}%) scale(${mix(v[3],v[4],t)})`})}

// ---------- boucle ----------
let cur=prog(),on=false,raf=0,lt=0;texts(cur);draw(cur);
function tick(time){raf=0;if(!on)return;const t=prog(),dt=Math.min(500,lt?time-lt:16);lt=time;cur+=(t-cur)*(1-Math.exp(-dt/220));if(Math.abs(t-cur)<.0004)cur=t;texts(cur);draw(cur);if(HOST&&cur>.993)finish();raf=requestAnimationFrame(tick)}
new IntersectionObserver(es=>{on=es[0].isIntersecting;lt=0;if(on&&!raf)raf=requestAnimationFrame(tick)}).observe(sec);
})();
