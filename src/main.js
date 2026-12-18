import * as T from 'three';
const $=i=>document.getElementById(i),R=Math.random,rnd=(a,b)=>a+R()*(b-a),A=28,L=A-1.2;
const rd=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;
rd.toneMapping=T.ACESFilmicToneMapping;rd.toneMappingExposure=1.15;document.body.prepend(rd.domElement);
const sc=new T.Scene();sc.background=new T.Color(0x2a1b14);sc.fog=new T.Fog(0x2a1b14,22,52);
const cam=new T.PerspectiveCamera(48,1,.1,100);
const fit=()=>{rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',fit);fit();
sc.add(new T.HemisphereLight(0xffb27a,0x2b2a4a,1.1));
const sun=new T.DirectionalLight(0xffa860,2.4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;
Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:70});sun.shadow.camera.updateProjectionMatrix();sc.add(sun,sun.target);
const mat=(c,e=0)=>new T.MeshStandardMaterial({color:c,roughness:.7,emissive:e}),bx=(w,h,d)=>new T.BoxGeometry(w,h,d);
// zemin
const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d');
g.fillStyle='#b9824f';g.fillRect(0,0,256,256);
for(let i=0;i<2600;i++){g.fillStyle=`rgba(${R()<.5?'255,220,170':'90,50,20'},${rnd(.03,.1)})`;g.fillRect(R()*256,R()*256,rnd(1,3),rnd(1,3))}
g.strokeStyle='rgba(60,30,10,.25)';g.lineWidth=2;g.strokeRect(0,0,256,256);
const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(12,12);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
const gr=new T.Mesh(new T.PlaneGeometry(2*A+4,2*A+4),new T.MeshStandardMaterial({map:tx,roughness:1}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;sc.add(gr);
const wm=mat(0x3b2a20);
for(const[x,z,w,d]of[[0,-A,2*A+2,1],[0,A,2*A+2,1],[-A,0,1,2*A],[A,0,1,2*A]]){const m=new T.Mesh(bx(w,3,d),wm);m.position.set(x,1.5,z);m.castShadow=m.receiveShadow=true;sc.add(m)}
const OB=[],crate=mat(0x6b4a2b),barrel=mat(0x8a3b2a),band=mat(0x2a2a2a,0x331100);
for(let i=0;i<30;i++){let x,z;do{x=rnd(-A+3,A-3);z=rnd(-A+3,A-3)}while(Math.hypot(x,z)<6);
 let m,r;if(R()<.35){m=new T.Group();const c=new T.Mesh(new T.CylinderGeometry(.7,.7,1.4,14),barrel),b=new T.Mesh(new T.CylinderGeometry(.72,.72,.12,14),band);b.position.y=.2;m.add(c,b);m.position.set(x,.7,z);r=.8}
 else{const s=rnd(1.4,2.6),h=rnd(1,2.6);m=new T.Mesh(bx(s,h,s),crate);m.position.set(x,h/2,z);m.rotation.y=rnd(0,3);r=s*.72}
 m.traverse(o=>o.castShadow=o.receiveShadow=true);sc.add(m);OB.push({x,z,r})}
const push=(p,r)=>{for(const o of OB){const dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz),m=o.r+r;if(d<m&&d>0){p.x+=dx/d*(m-d);p.z+=dz/d*(m-d)}}p.x=Math.max(-L,Math.min(L,p.x));p.z=Math.max(-L,Math.min(L,p.z))};
// oyuncu
const pl=new T.Group(),gun=new T.Group(),tip=new T.Object3D(),gb=new T.Mesh(bx(.12,.16,1),mat(0x1b1b1b));
const body=new T.Mesh(bx(.7,1,.45),mat(0x4b5d3a)),head=new T.Mesh(new T.SphereGeometry(.26,16,12),mat(0xd9b38c)),
 helm=new T.Mesh(new T.SphereGeometry(.29,16,8,0,Math.PI*2,0,Math.PI/2),mat(0x2f3a28)),legs=new T.Mesh(bx(.55,.5,.35),mat(0x33392a));
body.position.y=.95;head.position.y=1.7;helm.position.y=1.74;legs.position.y=.25;gun.position.set(.38,1.05,.3);gb.position.z=.4;
const mfm=new T.Mesh(new T.SphereGeometry(.2,10,8),new T.MeshBasicMaterial({color:0xffd070})),mfl=new T.PointLight(0xffa040,0,10,2);tip.add(mfm,mfl);
gun.add(gb,tip);pl.add(body,head,helm,legs,gun);pl.traverse(o=>o.castShadow=true);sc.add(pl);
const W=[
{n:'PİSTOL',dmg:34,rate:.26,mag:12,rel:1,spr:.025,pel:1,rng:24,len:.6,col:0xffe08a,f:2600,v:.25},
{n:'SMG',dmg:15,rate:.075,mag:35,rel:1.4,spr:.08,pel:1,rng:22,len:.9,col:0xffb347,f:2200,v:.22},
{n:'POMPALI',dmg:17,rate:.85,mag:6,rel:2,spr:.22,pel:9,rng:12,len:1,col:0xff8a3d,f:1400,v:.5},
{n:'TÜFEK',dmg:48,rate:.17,mag:20,rel:1.7,spr:.02,pel:1,rng:30,len:1.4,col:0x9be7ff,f:3000,v:.35}];
const P={pos:pl.position,hp:100,ang:0,w:0,mag:[],rl:0,ft:0,mf:0,shake:0},EN=[],FX=[];
let wave=0,queue=0,spawnT=0,waveT=1,score=0,run=false,time=0,AC,NB,best=0;
try{best=+localStorage.col||0}catch(e){}
const TY=[{hp:60,sp:2.3,s:1,c:0x6f8f4e,pts:10,dm:10},{hp:30,sp:4.2,s:.8,c:0xa8c050,pts:15,dm:7},{hp:240,sp:1.5,s:1.45,c:0x5a3d6a,pts:50,dm:20}];
// ses
function snd(f,d,v){if(!AC)return;const t=AC.currentTime,n=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();n.buffer=NB;fl.type='lowpass';fl.frequency.value=f;
 gn.gain.setValueAtTime(v,t);gn.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(fl);fl.connect(gn);gn.connect(AC.destination);n.start(t,0,d);
 const o=AC.createOscillator(),og=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+d);og.gain.setValueAtTime(v,t);og.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(og);og.connect(AC.destination);o.start(t);o.stop(t+d)}
// efekt
const sg=bx(.09,.09,.09),sm={},tg=bx(.05,.05,1),tm=new T.MeshBasicMaterial({color:0xffe9a8});
function spark(x,y,z,n,c,s=4){const m0=sm[c]||(sm[c]=new T.MeshBasicMaterial({color:c}));for(let i=0;i<n;i++){const m=new T.Mesh(sg,m0),l=rnd(.25,.55);m.position.set(x,y,z);sc.add(m);FX.push({m,life:l,max:l,v:new T.Vector3(rnd(-1,1)*s,rnd(1,4),rnd(-1,1)*s)})}}
function tracer(o,dx,dz,len){const m=new T.Mesh(tg,tm);m.position.set(o.x+dx*len/2,o.y,o.z+dz*len/2);m.rotation.y=Math.atan2(dx,dz);m.scale.set(1,1,len);sc.add(m);FX.push({m,life:.07,max:.07,t:1,len})}
function fx(dt){for(let i=FX.length-1;i>=0;i--){const p=FX[i];p.life-=dt;if(p.life<=0){sc.remove(p.m);FX.splice(i,1);continue}const k=p.life/p.max;
 if(p.t)p.m.scale.set(k,k,p.len);else{p.m.position.addScaledVector(p.v,dt);p.v.y-=9*dt;if(p.m.position.y<.05){p.m.position.y=.05;p.v.set(0,0,0)}p.m.scale.setScalar(k)}}}
// atış
const mz=new T.Vector3();
function rayC(ox,oz,dx,dz,cx,cz,r){const fx_=cx-ox,fz=cz-oz,t=fx_*dx+fz*dz;if(t<0)return null;const d2=fx_*fx_+fz*fz-t*t;if(d2>r*r)return null;return Math.max(0,t-Math.sqrt(r*r-d2))}
function shoot(){const w=W[P.w];tip.getWorldPosition(mz);let base=P.ang;
 if(ai.on){let bd=.2,ba=null;for(const e of EN){const a=Math.atan2(e.p.x-P.pos.x,e.p.z-P.pos.z),d=Math.atan2(Math.sin(a-base),Math.cos(a-base));if(Math.abs(d)<bd){bd=Math.abs(d);ba=d}}if(ba!==null)base+=ba*.7}
 for(let i=0;i<w.pel;i++){const a=base+rnd(-w.spr,w.spr),dx=Math.sin(a),dz=Math.cos(a);let best=w.rng,hit=null,t;
  for(const o of OB)if((t=rayC(mz.x,mz.z,dx,dz,o.x,o.z,o.r))!==null&&t<best){best=t;hit=null}
  for(const e of EN)if((t=rayC(mz.x,mz.z,dx,dz,e.p.x,e.p.z,e.r))!==null&&t<best){best=t;hit=e}
  tracer(mz,dx,dz,best);if(hit)hurt(hit,w.dmg,dx,dz);else if(best<w.rng)spark(mz.x+dx*best,1,mz.z+dz*best,4,0xffd27a,3)}
 P.mf=.05;P.shake=Math.max(P.shake,w.pel>1?.5:.15);snd(w.f,.14+w.v*.3,w.v);navigator.vibrate&&navigator.vibrate(8)}
function hurt(e,d,dx,dz){e.hp-=d;e.fl=.08;e.p.x+=dx*.12;e.p.z+=dz*.12;spark(e.p.x,1.2,e.p.z,4,0x8a1c14,3);
 if(e.hp<=0){score+=e.pts;spark(e.p.x,1,e.p.z,16,e.col,5);spark(e.p.x,1,e.p.z,8,0x8a1c14,4);sc.remove(e.m);e.m.traverse(o=>o.geometry&&o.geometry.dispose());e.bm.dispose();EN.splice(EN.indexOf(e),1);snd(500,.12,.15)}}
function reload(){const w=W[P.w];if(P.rl<=0&&P.mag[P.w]<w.mag){P.rl=w.rel;snd(700,.05,.2)}}
function swap(){P.w=(P.w+1)%W.length;P.rl=0;gb.scale.z=W[P.w].len;gb.position.z=W[P.w].len*.4;snd(900,.04,.2)}
// düşman
function spawn(){const r=R(),ty=TY[wave>=3&&r<.15?2:wave>=2&&r<.4?1:0],a=rnd(0,6.28),d=rnd(18,24),m=new T.Group(),bm=mat(ty.c),eye=new T.MeshBasicMaterial({color:0xff3b1a});
 const b=new T.Mesh(bx(.7,1,.4),bm),h=new T.Mesh(bx(.45,.45,.45),bm),l=new T.Mesh(bx(.55,.5,.35),mat(0x2e2a22)),a1=new T.Mesh(bx(.16,.16,.7),bm),a2=a1.clone(),e1=new T.Mesh(bx(.09,.07,.05),eye),e2=e1.clone();
 b.position.y=.95;h.position.y=1.7;l.position.y=.25;a1.position.set(-.42,1.25,.35);a2.position.set(.42,1.25,.35);e1.position.set(-.11,1.74,.23);e2.position.set(.11,1.74,.23);
 m.add(b,h,l,a1,a2,e1,e2);m.scale.setScalar(ty.s);m.traverse(o=>o.castShadow=true);m.position.set(P.pos.x+Math.sin(a)*d,0,P.pos.z+Math.cos(a)*d);push(m.position,0);sc.add(m);
 EN.push({m,p:m.position,hp:ty.hp*(1+wave*.08),sp:ty.sp*(1+wave*.02),r:.5*ty.s+.1,dm:ty.dm,t:0,fl:0,bm,pts:ty.pts,col:ty.c,ph:rnd(0,6)})}
function hurtP(n){P.hp-=n;P.shake=.5;$('dmg').style.opacity=1;setTimeout(()=>$('dmg').style.opacity=0,120);navigator.vibrate&&navigator.vibrate(30);if(P.hp<=0)end()}
function banner(t){const b=$('bn');b.textContent=t;b.classList.remove('s');void b.offsetWidth;b.classList.add('s')}
function end(){run=false;if(score>best){best=score;try{localStorage.col=best}catch(e){}}$('res').textContent=`Skor ${score} · Dalga ${wave} · En iyi ${best}`;$('over').classList.remove('hide')}
function reset(){for(const e of EN)sc.remove(e.m);EN.length=0;P.hp=100;P.pos.set(0,0,0);P.mag=W.map(w=>w.mag);P.w=0;P.rl=0;wave=0;queue=0;waveT=.8;score=0;gb.scale.z=W[0].len;gb.position.z=W[0].len*.4;run=true}
// girdi
const mv={x:0,y:0},ai={x:0,y:0,m:0,on:false,a:0},keys={},ms={on:false,x:0,z:0,down:false};
function stick(el,cb){const k=el.firstElementChild;let id=null,cx=0,cy=0;
 const f=e=>{if(e.pointerId!==id)return;const rr=el.clientWidth/2;let dx=e.clientX-cx,dy=e.clientY-cy;const m=Math.hypot(dx,dy)||1,s=Math.min(m,rr);dx=dx/m*s;dy=dy/m*s;k.style.transform=`translate(${dx}px,${dy}px)`;cb(dx/rr,dy/rr,true)};
 el.onpointerdown=e=>{id=e.pointerId;el.setPointerCapture(id);const r=el.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;f(e)};el.onpointermove=f;
 el.onpointerup=el.onpointercancel=e=>{if(e.pointerId!==id)return;id=null;k.style.transform='';cb(0,0,false)}}
stick($('L'),(x,y)=>{mv.x=x;mv.y=y});stick($('R'),(x,y,on)=>{ai.m=Math.hypot(x,y);ai.on=on&&ai.m>.15;ai.a=Math.atan2(x,y)});
$('sw').onpointerdown=swap;$('rl').onpointerdown=reload;
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code==='KeyR')reload();if(e.code==='KeyQ')swap()});addEventListener('keyup',e=>keys[e.code]=0);
const ray=new T.Raycaster(),pn=new T.Plane(new T.Vector3(0,1,0),0),hv=new T.Vector3();
rd.domElement.onpointermove=e=>{if(e.pointerType!=='mouse')return;ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:-(e.clientY/innerHeight)*2+1},cam);if(ray.ray.intersectPlane(pn,hv)){ms.on=true;ms.x=hv.x;ms.z=hv.z}};
rd.domElement.onpointerdown=e=>{if(e.pointerType==='mouse')ms.down=true};addEventListener('pointerup',()=>ms.down=false);
$('go').onclick=()=>{AC=new(window.AudioContext||window.webkitAudioContext)();NB=AC.createBuffer(1,AC.sampleRate*.6,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;$('menu').classList.add('hide');reset()};
$('again').onclick=()=>{$('over').classList.add('hide');reset()};
// döngü
function update(dt){time+=dt;const w=W[P.w];
 let mx=mv.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),mz_=mv.y+(keys.KeyS?1:0)-(keys.KeyW?1:0);const ml=Math.hypot(mx,mz_);if(ml>1){mx/=ml;mz_/=ml}
 P.pos.x+=mx*5.2*dt;P.pos.z+=mz_*5.2*dt;push(P.pos,.45);
 if(ai.on)P.ang=ai.a;else if(ms.on)P.ang=Math.atan2(ms.x-P.pos.x,ms.z-P.pos.z);else if(ml>.1)P.ang=Math.atan2(mx,mz_);
 pl.rotation.y=P.ang;legs.rotation.y=ml>.1?Math.sin(time*14)*.25:0;
 P.ft-=dt;if(P.rl>0){P.rl-=dt;if(P.rl<=0)P.mag[P.w]=w.mag}
 else if((ai.on&&ai.m>.35||ms.down||keys.Space)&&P.ft<=0){if(P.mag[P.w]>0){P.mag[P.w]--;P.ft=w.rate;shoot()}else reload()}
 P.mf-=dt;mfm.visible=P.mf>0;mfl.intensity=P.mf>0?40:0;
 if(queue>0){if((spawnT-=dt)<=0&&EN.length<24){spawn();queue--;spawnT=Math.max(.35,1-wave*.06)}}
 else if(!EN.length&&(waveT-=dt)<=0){wave++;queue=4+wave*3;waveT=2.5;P.hp=Math.min(100,P.hp+25);banner('DALGA '+wave)}
 for(const e of EN){const dx=P.pos.x-e.p.x,dz=P.pos.z-e.p.z,d=Math.hypot(dx,dz)||1;e.m.rotation.y=Math.atan2(dx,dz);
  if(d>1)e.p.x+=dx/d*e.sp*dt,e.p.z+=dz/d*e.sp*dt;
  for(const o of EN)if(o!==e){const ox=e.p.x-o.p.x,oz=e.p.z-o.p.z,od=Math.hypot(ox,oz),mn=e.r+o.r;if(od<mn&&od>0){e.p.x+=ox/od*(mn-od)*.5;e.p.z+=oz/od*(mn-od)*.5}}
  push(e.p,e.r);e.p.y=Math.abs(Math.sin(time*e.sp*3+e.ph))*.12;e.t-=dt;if(d<1.1&&e.t<=0){e.t=.7;hurtP(e.dm)}
  e.fl-=dt;e.bm.emissive.setHex(e.fl>0?0xff2200:0)}
 $('hp').firstChild.style.width=Math.max(0,P.hp)+'%';$('wave').textContent='DALGA '+wave;$('score').textContent=score;$('wn').textContent=w.n;
 $('am').textContent=P.rl>0?'YENİLENİYOR':P.mag[P.w]+'/'+w.mag}
const ct=new T.Vector3();let last=performance.now();
rd.setAnimationLoop(t=>{const dt=Math.min((t-last)/1000,.05);last=t;if(run)update(dt);fx(dt);
 const ax=ai.on?Math.sin(ai.a)*2.5:0,az=ai.on?Math.cos(ai.a)*2.5:0;ct.x+=(P.pos.x+ax-ct.x)*(1-Math.exp(-7*dt));ct.z+=(P.pos.z+az-ct.z)*(1-Math.exp(-7*dt));
 const h=innerWidth<innerHeight?20:14,s=P.shake*.35;P.shake=Math.max(0,P.shake-dt*2.5);
 cam.position.set(ct.x+rnd(-s,s),h,ct.z+h*.62+rnd(-s,s));cam.lookAt(ct.x,0,ct.z-1);
 sun.position.set(P.pos.x-10,18,P.pos.z+8);sun.target.position.copy(P.pos);rd.render(sc,cam)});
    
