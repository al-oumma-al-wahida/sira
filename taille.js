// Taille du texte : A− / A+ (5 niveaux, mémorisé dans localStorage sira_tz)
(function(){const L=[1,1.15,1.3,1.5,1.75];let i=Math.max(0,L.indexOf(+localStorage.getItem('sira_tz')||1));
function ap(){document.documentElement.style.setProperty('--tz',L[i]);localStorage.setItem('sira_tz',L[i]);
 document.querySelectorAll('.tz button').forEach(b=>b.disabled=b.dataset.d==='-1'?i===0:i===L.length-1);
 window.dispatchEvent(new Event('resize'));}
function init(){const T=window.T||(k=>k);document.querySelectorAll('.tz').forEach(s=>{s.innerHTML=`<button type="button" class="pill" data-d="-1" aria-label="${T('text_smaller')}" title="${T('text_smaller')}">A−</button><button type="button" class="pill" data-d="1" aria-label="${T('text_larger')}" title="${T('text_larger')}">A+</button>`;
 s.querySelectorAll('button').forEach(b=>b.onclick=()=>{i=Math.max(0,Math.min(L.length-1,i+ +b.dataset.d));ap()})});ap();}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();})();
