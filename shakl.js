// Bouton « تشكيل » (arabe seulement) : affiche ou masque les voyelles du récit. Le Coran (.ar) garde toujours les siennes.
(function(){
const H=/[ً-ْٰ]/g,ORIG=new WeakMap();let on=localStorage.getItem('sira_shakl')==='1',mo=null;
const keep=n=>{for(let e=n.parentElement;e;e=e.parentElement){if(e.classList&&(e.classList.contains('ar')||e.classList.contains('keep-shakl')))return true;if(e.tagName==='SCRIPT'||e.tagName==='STYLE')return true}return false};
function strip(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue;if(!H.test(t)){H.lastIndex=0;continue}H.lastIndex=0;if(keep(n))continue;ORIG.set(n,t);n.nodeValue=t.replace(H,'')}}
function restore(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const o=ORIG.get(n);if(o!==undefined){n.nodeValue=o;ORIG.delete(n)}}}
function apply(){if(document.documentElement.dir!=='rtl'||document.documentElement.lang!=='ar'){if(mo){mo.disconnect();mo=null}return}
 if(on){if(mo){mo.disconnect();mo=null}restore(document.body)}
 else{strip(document.body);if(!mo){mo=new MutationObserver(ms=>{mo.disconnect();for(const m of ms){if(m.type==='characterData'){if(!ORIG.has(m.target))strip(m.target.parentNode||document.body)}else m.addedNodes.forEach(x=>x.nodeType===1?strip(x):x.nodeType===3&&x.parentNode&&strip(x.parentNode))}mo.observe(document.body,{childList:true,subtree:true,characterData:true})});mo.observe(document.body,{childList:true,subtree:true,characterData:true})}}
 document.querySelectorAll('.shaklbtn').forEach(b=>{b.setAttribute('aria-pressed',on?'true':'false');b.style.display=''})}
window.SIRA_SHAKL={toggle(){on=!on;localStorage.setItem('sira_shakl',on?'1':'0');apply()},apply};
document.addEventListener('click',e=>{if(e.target.closest('.shaklbtn'))SIRA_SHAKL.toggle()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(apply,0));else setTimeout(apply,0);
setTimeout(apply,1500);
})();
