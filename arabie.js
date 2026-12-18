// Grande carte en relief de l'Arabie au VIIe siècle (péninsule + Shâm + Palestine + Irak + Égypte)
// three r128. Relief réel (tuiles d'altitude), eaux anciennes (mer Morte, fond du Golfe, marais d'Irak), horizon plat.
// Contrôles : glisser = tourner ; clic droit / Maj+glisser / 2 doigts = déplacer ; molette / pincer = zoom.
(function(){
const LON0=30,LON1=60,LAT0=11,LAT1=38,CS=Math.cos(24.5*Math.PI/180),WU=(LON1-LON0)*CS,HU=LAT1-LAT0,EXA=22/111000;
const X=lo=>(lo-45)*CS,Z=la=>(24.5-la);
let HM=null,HW=0,HH=0;
function hgt(lo,la){if(!HM)return 0;const fx=(lo-LON0)/(LON1-LON0)*(HW-1),fy=(LAT1-la)/(LAT1-LAT0)*(HH-1);
 const x=Math.max(0,Math.min(HW-1,Math.round(fx))),y=Math.max(0,Math.min(HH-1,Math.round(fy))),i=(y*HW+x)*4;return HM[i+2]>128?0:(HM[i]*256+HM[i+1])*EXA}
function lerpPath(P,t){let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot((P[i][0]-P[i-1][0])*CS,P[i][1]-P[i-1][1]));
 const d=t*L[L.length-1];let i=1;while(i<L.length-1&&L[i]<d)i++;const u=(d-L[i-1])/((L[i]-L[i-1])||1);
 return [P[i-1][0]+(P[i][0]-P[i-1][0])*u,P[i-1][1]+(P[i][1]-P[i-1][1])*u,Math.atan2(-(P[i][0]-P[i-1][0])*CS,-(P[i][1]-P[i-1][1]))]}
// petits modèles (exagérés pour être visibles à l'échelle d'un pays)
function camelGeo(T){const g=[],m=(w,h,d,x,y,z)=>{const b=new T.BoxGeometry(w,h,d);b.translate(x,y,z);g.push(b)};
 m(.5,.35,1.1,0,1.0,0);m(.35,.3,.4,0,1.3,-.05);m(.18,.6,.2,0,1.3,.6);m(.22,.2,.4,0,1.65,.75);
 [[.17,.4],[-.17,.4],[.17,-.4],[-.17,-.4]].forEach(([x,z])=>m(.12,.85,.12,x,.42,z));
 m(.3,.45,.3,0,1.55,-.05);m(.22,.2,.22,0,1.86,-.05);return merge(T,g)}
function tentGeo(T){const g=[];const b=new T.CylinderGeometry(0.0,1.3,.9,4,1);b.rotateY(Math.PI/4);b.scale(1.6,1,1);b.translate(0,.45,0);g.push(b);return merge(T,g)}
function sheepGeo(T){const g=[];const b=new T.SphereGeometry(.35,6,4);b.scale(1,.75,1.4);b.translate(0,.45,0);g.push(b);const h=new T.SphereGeometry(.16,5,4);h.translate(0,.55,.55);g.push(h);return merge(T,g)}
function merge(T,gs){let n=0;gs.forEach(g=>{g=g.index?g.toNonIndexed():g;n+=g.attributes.position.count});const pos=new Float32Array(n*3);let o=0;
 gs.forEach(g=>{g=g.index?g.toNonIndexed():g;pos.set(g.attributes.position.array,o);o+=g.attributes.position.array.length});
 const r=new T.BufferGeometry();r.setAttribute('position',new T.BufferAttribute(pos,3));r.computeVertexNormals();return r}

window.ARABIE=async function(el,opt){
 opt=opt||{};const T=THREE,L=opt.lang||'fr',RTL=['ar','ur','fa'].includes(L),N=(window.NOMS16||{})[L]||(window.NOMS16||{}).fr||[];
 el.innerHTML='';el.classList.add('arb');const W=()=>el.clientWidth,H=()=>el.clientHeight;
 const im=new Image();im.src=opt.hm||'arabie-haut.png';await im.decode();const cv=document.createElement('canvas');cv.width=HW=im.width;cv.height=HH=im.height;
 const cx=cv.getContext('2d');cx.drawImage(im,0,0);HM=cx.getImageData(0,0,HW,HH).data;
 const ren=new T.WebGLRenderer({antialias:true});ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.setSize(W(),H());el.appendChild(ren.domElement);
 const lab=document.createElement('div');lab.className='arb-lab';el.appendChild(lab);
 const s=new T.Scene();const sky=new T.Color(0xf3e6cc);s.background=sky;s.fog=new T.Fog(sky,6,26);
 const geo=new T.PlaneGeometry(WU,HU,HW-1,HH-1);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setY(i,HM[i*4+2]>128?-0.003:(HM[i*4]*256+HM[i*4+1])*EXA);geo.computeVertexNormals();
 const tex=await new T.TextureLoader().loadAsync(opt.tex||'arabie.webp');tex.anisotropy=ren.capabilities.getMaxAnisotropy();
 s.add(new T.Mesh(geo,new T.MeshLambertMaterial({map:tex})));
 s.add(new T.HemisphereLight(0xfff6e8,0x9a8466,.62));const sun=new T.DirectionalLight(0xffe7c2,.72);sun.position.set(-3,4,-2);s.add(sun);
 // routes caravanières (pointillés posés sur le relief)
 const G=window.GEO||{};const lift=.004;
 (G.routes||[]).forEach(([nm,P],ri)=>{const pts=[];for(let i=1;i<P.length;i++){for(let k=0;k<=12;k++){const lo=P[i-1][0]+(P[i][0]-P[i-1][0])*k/12,la=P[i-1][1]+(P[i][1]-P[i-1][1])*k/12;pts.push(new T.Vector3(X(lo),hgt(lo,la)+lift,Z(la)))}}
  const g=new T.BufferGeometry().setFromPoints(pts);const ln=new T.Line(g,new T.LineDashedMaterial({color:(ri>=5)?0x2f6b3a:0x7a3b12,dashSize:.05,gapSize:.035,transparent:true,opacity:.85}));ln.computeLineDistances();s.add(ln)});
 // vie : caravanes sur les routes, campements bédouins, troupeaux
 const SC=.012,mCam=new T.MeshLambertMaterial({color:0x6b4a2b}),mRid=new T.MeshLambertMaterial({color:0x5a3a22}),mTent=new T.MeshLambertMaterial({color:0x2c2420}),mSheep=new T.MeshLambertMaterial({color:0xeee6d6});
 const cg=camelGeo(T),tg=tentGeo(T),sg=sheepGeo(T);const cars=[];
 (G.routes||[]).forEach(([nm,P],ri)=>{const nC=ri>=5?1:2;for(let c=0;c<nC;c++){const grp=new T.Group();const n=4+((ri+c)%3);
  for(let k=0;k<n;k++){const m=new T.Mesh(cg,mCam);m.scale.setScalar(SC);m.position.z=-k*SC*1.7;grp.add(m)}s.add(grp);let len=0;for(let i=1;i<P.length;i++)len+=Math.hypot((P[i][0]-P[i-1][0])*CS,P[i][1]-P[i-1][1]);cars.push({grp,P,len,t:(c*.5+ri*.17)%1,v:.0004/len})}});
 const camps=[[43.9,24.9],[41.2,27.6],[44.8,26.2],[40.8,22.6],[46.1,22.3],[42.4,21.4],[38.9,28.8],[45.2,19.4],[36.9,30.6],[47.6,27.1],[40.1,25.0]];
 const tm=new T.InstancedMesh(tg,mTent,camps.length*5),sm=new T.InstancedMesh(sg,mSheep,camps.length*14),o3=new T.Object3D();
 const rnd=(i)=>{const x=Math.sin(i*12.9898)*43758.5453;return x-Math.floor(x)};let lastF=0;
 function setStatic(f){let ti=0,si=0;const sp=f/.012;camps.forEach(([lo,la],ci)=>{for(let k=0;k<5;k++){const a=lo+(rnd(ci*7+k)-.5)*.1*sp,b=la+(rnd(ci*11+k)-.5)*.07*sp;o3.position.set(X(a),hgt(a,b),Z(b));o3.rotation.set(0,rnd(k+ci)*3,0);o3.scale.setScalar(f*1.3);o3.updateMatrix();tm.setMatrixAt(ti++,o3.matrix)}
  for(let k=0;k<14;k++){const a=lo+.1*sp+(rnd(ci*13+k)-.5)*.12*sp,b=la-.04*sp+(rnd(ci*17+k)-.5)*.08*sp;o3.position.set(X(a),hgt(a,b),Z(b));o3.rotation.set(0,rnd(k*3+ci)*6,0);o3.scale.setScalar(f*.9);o3.updateMatrix();sm.setMatrixAt(si++,o3.matrix)}});tm.instanceMatrix.needsUpdate=sm.instanceMatrix.needsUpdate=true}
 s.add(tm,sm);
 // caméra en orbite (horizon plat)
 const cm=new T.PerspectiveCamera(40,W()/H(),.005,80);const st={tx:X(opt.lon||40.5),tz:Z(opt.lat||24),yaw:0,pit:.42,dist:opt.dist||9};
 function place(){const ty=hgt(st.tx/CS+45,24.5-st.tz);cm.position.set(st.tx+Math.sin(st.yaw)*Math.cos(st.pit)*st.dist,ty+Math.sin(st.pit)*st.dist,st.tz+Math.cos(st.yaw)*Math.cos(st.pit)*st.dist);
  const lo=cm.position.x/CS+45,la=24.5-cm.position.z,gh=hgt(lo,la)+.05;if(cm.position.y<gh)cm.position.y=gh;cm.lookAt(st.tx,ty,st.tz);dirty=true}
 let dirty=true;place();
 const clampT=()=>{st.tx=Math.max(-WU/2,Math.min(WU/2,st.tx));st.tz=Math.max(-HU/2+1,Math.min(HU/2,st.tz))};
 const pan=(dx,dy)=>{const k=st.dist/H()*1.1;const c=Math.cos(st.yaw),sn=Math.sin(st.yaw);st.tx+=(-dx*c-dy*sn)*k;st.tz+=(dx*sn-dy*c)*k;clampT();place()};
 const rot=(dx,dy)=>{st.yaw-=dx*.005;st.pit=Math.max(.08,Math.min(1.45,st.pit+dy*.004));place()};
 const zoom=f=>{st.dist=Math.max(.8,Math.min(24,st.dist*f));place()};
 const dom=ren.domElement;dom.style.touchAction='none';let ptr=new Map(),mode=0,last=null,pd=0;
 dom.addEventListener('contextmenu',e=>e.preventDefault());
 dom.addEventListener('pointerdown',e=>{dom.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);mode=(e.button===2||e.shiftKey)?2:1;last=[e.clientX,e.clientY];
  if(ptr.size===2){const v=[...ptr.values()];pd=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);last=[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2]}stopFly()});
 dom.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptr.size===2){const v=[...ptr.values()],d=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]),c=[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2];if(pd)zoom(pd/d);pd=d;pan(c[0]-last[0],c[1]-last[1]);last=c;return}
  const dx=e.clientX-last[0],dy=e.clientY-last[1];last=[e.clientX,e.clientY];mode===2?pan(dx,dy):rot(dx,dy)});
 const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pd=0;if(ptr.size===1)last=[...ptr.values()][0]};dom.addEventListener('pointerup',up);dom.addEventListener('pointercancel',up);
 dom.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.0012));stopFly()},{passive:false});
 // vol vers un lieu
 let fly=null;function stopFly(){fly=null}
 const api={goTo(lo,la,dist,yaw,pit,now){const b={tx:X(lo),tz:Z(la),dist:dist||st.dist,yaw:yaw==null?st.yaw:yaw,pit:pit==null?st.pit:pit};if(now){Object.assign(st,b);place();return}fly={a:{...st},b,t0:performance.now(),d:1800}},
  view(v,now){const V={south:[45,20.5,11,0,.5],hijaz:[39.6,22.6,4.2,0,.34],sham:[36.2,31.6,5,.2,.4],north:[44,27,12,Math.PI,.5],top:[45,24.5,21,0,1.4]}[v];if(V)api.goTo(V[0],V[1],V[2],V[3],V[4],now)},
  dispose(){run=false;ren.dispose();el.innerHTML=''}};
 // étiquettes : nom ancien en grand, nom actuel en petit, pas de chevauchement
 const labels=N.map(([a,m,lo,la,t])=>{const e=document.createElement('div');e.className='arb-'+'crme'[t];e.innerHTML='<b>'+a+'</b>'+(m?'<i>'+m+'</i>':'');e.style.display='none';lab.appendChild(e);return{e,lo,la,t,a,m,w:0,h:0}});
 function drawLabels(){const w=W(),h=H(),used=[];const v=new T.Vector3();
  labels.slice().sort((p,q)=>q.t-p.t).forEach(o=>{v.set(X(o.lo),hgt(o.lo,o.la)+(o.t?.03:.008),Z(o.la)).project(cm);
   if(v.z>1||Math.abs(v.x)>1.02||Math.abs(v.y)>1.02){o.e.style.display='none';return}
   const d=cm.position.distanceTo(new T.Vector3(X(o.lo),0,Z(o.la)));const k=Math.max(.7,Math.min(1.35,6/d));if(o.t===0&&d>16){o.e.style.display='none';return}
   const x=(v.x+1)/2*w,y=(1-v.y)/2*h;if(!o.w){o.e.style.display='';o.w=o.e.offsetWidth||80;o.h=o.e.offsetHeight||30}
   const bw=o.w*k,bh=o.h*k,by=o.t?y:y-bh/2;
   if(used.some(u=>Math.abs(u[0]-x)<(u[2]+bw)/2+4&&Math.abs(u[1]-by)<(u[3]+bh)/2+2)){o.e.style.display='none';return}
   used.push([x,by,bw,bh]);o.e.style.display='';o.e.style.transform=`translate(${x}px,${y}px) translate(-50%,${o.t?'-50%':'-100%'}) scale(${k})`})}
 let run=true,tl=0;
 function loop(ts){if(!run)return;requestAnimationFrame(loop);
  if(fly){fly.t=Math.min(1,(performance.now()-fly.t0)/fly.d);const u=fly.t<.5?2*fly.t*fly.t:1-Math.pow(-2*fly.t+2,2)/2;['tx','tz','dist','yaw','pit'].forEach(k=>st[k]=fly.a[k]+(fly.b[k]-fly.a[k])*u);place();if(fly.t>=1)fly=null}
  const f=Math.max(.007,st.dist*.0024),vis=st.dist<6.5;tm.visible=sm.visible=vis;cars.forEach(c=>c.grp.visible=vis);if(vis&&Math.abs(f-lastF)>lastF*.08){lastF=f;setStatic(f)}
  cars.forEach(c=>{c.t=(c.t+c.v)%1;c.grp.children.forEach(m=>m.scale.setScalar(f));const n=c.grp.children.length;c.grp.children.forEach((m,k)=>{const q=lerpPath(c.P,(c.t-k*f*.16/(c.len||1)+1)%1);m.position.set(X(q[0]),hgt(q[0],q[1]),Z(q[1]));m.rotation.y=q[2]})});
  ren.render(s,cm);if(dirty||ts-tl>400){drawLabels();dirty=false;tl=ts}}
 requestAnimationFrame(loop);
 new ResizeObserver(()=>{ren.setSize(W(),H());cm.aspect=W()/H();cm.updateProjectionMatrix();dirty=true}).observe(el);
 if(opt.view)api.view(opt.view,true);return api};
})();
