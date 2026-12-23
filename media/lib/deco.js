/* Louis Hap 119A : mobilier et décoration détaillés du mode « Rendu réaliste ». Unités : cm. x = largeur, y = profondeur depuis la façade, z = hauteur. */
window.lhDeco=function(K){
'use strict';
const T3=THREE,{g0,g1,g2,Z1,Z2,RM,M,C3,rbox,obY,rmTex,grainT}=K;
/* ---------- matières ---------- */
const cv=(w,h,fn,wc,hc,srgb)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.anisotropy=K.anis;if(srgb!==false)t.encoding=T3.sRGBEncoding;if(wc){t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(1/wc,1/hc);}return t;};
let sd=11; const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
const fold=cv(512,512,(k,w,h)=>{k.fillStyle='#808080';k.fillRect(0,0,w,h);k.filter='blur(7px)';for(let i=0;i<150;i++){const x=rn()*w,y=rn()*h,a=rn()*6.3,l=40+rn()*130,v=rn()>.5?255:0;k.strokeStyle='rgba('+v+','+v+','+v+',.16)';k.lineWidth=5+rn()*16;for(const ox of[-w,0,w])for(const oy of[-h,0,h]){k.beginPath();k.moveTo(x+ox,y+oy);k.quadraticCurveTo(x+ox+Math.cos(a)*l*.5+rn()*4,y+oy+Math.sin(a)*l*.5+14,x+ox+Math.cos(a)*l,y+oy+Math.sin(a)*l);k.stroke();}}},150,150,false);
const weave=cv(128,128,(k,w,h)=>{for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){const v=112+((x/4+y/4)%2)*28+rn()*22|0;k.fillStyle='rgb('+v+','+v+','+v+')';k.fillRect(x,y,4,4);}},9,9,false);
const zel=cv(512,512,(k,w,h)=>{k.fillStyle='#cfc6b4';k.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=(rn()-.5)*26;k.fillStyle='rgb('+(232+v*.7|0)+','+(223+v*.8|0)+','+(203+v|0)+')';k.fillRect(i*64+1.5,j*64+1.5,61,61);}},80,80);
const zelB=cv(256,256,(k,w,h)=>{k.fillStyle='#303030';k.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const v=150+rn()*80|0;k.fillStyle='rgb('+v+','+v+','+v+')';k.fillRect(i*32+1,j*32+1,30,30);}},80,80,false);
const fab=(c,b,s)=>{const m=M(c,{roughness:1});m.bumpMap=b||weave;m.bumpScale=s||.0025;return m;};
const wood=(c,r)=>{const m=M(0xffffff,{roughness:r||.42});m.map=rmTex('oak-d',170,true);m.color.copy(C3(c));if(!K.SMALL){m.normalMap=rmTex('oak-n',170);m.normalScale.set(.35,.35);}return m;};
const mN=wood(0x8a5a3a), mNd=wood(0x5f3c28), mBr=M(0xc9a055,{metalness:.95,roughness:.3}), mBk=M(0x17191a,{metalness:.5,roughness:.42}), mInox=M(0xb9bcbd,{metalness:.9,roughness:.3}),
 mShade=M(0xf3e3c2,{roughness:.9,emissive:0xffc98a,side:T3.DoubleSide}), mBulb=M(0xffffff,{emissive:0xffd9a4}), mLin=fab(0xe9dfcb,fold,.02), mSheet=fab(0xf3eee3,fold,.03), mDuv=fab(0xe7dcc8,fold,.06), mCur=fab(0xd9cbb0,weave,.002),
 mCer=M(0xfbfaf6,{roughness:.12}), mZel=M(0xffffff,{roughness:.16}), mBlk=M(0x0b0c0d,{roughness:.08}), mPap=M(0xf2ece0,{roughness:.9}), mGr=M(0x4f6b3b,{roughness:.8}), mTer=M(0xa55f3c,{roughness:.9}), mMir=M(0xcfd6d6,{metalness:1,roughness:.13}), mBord=fab(0x5a2328), mNuit=fab(0x26344e), mVert=fab(0x26463a), mOcre=fab(0x97703a), mTab=fab(0x6f4a2c), mGrey=M(0x3b3c3d,{roughness:.5});
mShade.emissiveIntensity=.55; mBulb.emissiveIntensity=2.2; mCur.side=T3.DoubleSide; mZel.map=zel; mZel.bumpMap=zelB; mZel.bumpScale=.004;
/* ---------- assemblage : un maillage par matière et par groupe ---------- */
const mOpal=M(0xffffff,{roughness:.5,emissive:0xffe6c4}); mOpal.emissiveIntensity=.8;
const lamps=[]; RM.lamps=lamps;
function set(key,g,zb,x,y,a){ const gr=new T3.Group(), by=new Map(); gr.position.set(x||0,zb,-(y||0)); gr.rotation.y=a||0;
  const put=(geo,m,mx,flat)=>{ let q=geo.index?geo.toNonIndexed():geo; if(mx)q.applyMatrix4(mx); if(!by.has(m))by.set(m,[]); by.get(m).push(q); return o; };
  const mat=(px,py,pz,rx,ry,rz)=>new T3.Matrix4().compose(new T3.Vector3(px,py,pz),new T3.Quaternion().setFromEuler(new T3.Euler(rx||0,ry||0,rz||0)),new T3.Vector3(1,1,1));
  const uvb=(geo)=>{const p=geo.attributes.position,n=geo.attributes.normal,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));let a,b;if(ay>=ax&&ay>=az){a=p.getX(i);b=p.getZ(i);}else if(ax>az){a=p.getZ(i);b=p.getY(i);}else{a=p.getX(i);b=p.getY(i);}u[i*2]=a;u[i*2+1]=b;}geo.setAttribute('uv',new T3.BufferAttribute(u,2));return geo;};
  const o={gr,
    /* parallélépipède : x0,y0 → x1,y1, hauteurs z0 → z1 ; v = fil du bois vertical par défaut */
    b(x0,y0,x1,y1,z0,z1,m){const q=uvb(new T3.BoxGeometry(x1-x0,z1-z0,y1-y0).toNonIndexed());const p=q.attributes.uv;if(x1-x0>z1-z0&&(m===mN||m===mNd))for(let i=0;i<p.count;i++){const t=p.getX(i);p.setXY(i,p.getY(i),t);}return put(q,m,mat((x0+x1)/2,(z0+z1)/2,-(y0+y1)/2));},
    /* coussin aux arêtes rondes, centré ; rx, ry, rz en radians */
    r(cx,cy,z0,w,d,h,rad,m,rx,ry,rz){return put(uvb(rbox(w,h,d,rad).toNonIndexed()),m,mat(cx,z0,-cy,rx,ry,rz));},
    c(cx,cy,z0,z1,r0,r1,m,seg){const q=new T3.CylinderGeometry(r1===undefined?r0:r1,r0,z1-z0,seg||20);return put(q,m,mat(cx,(z0+z1)/2,-cy));},
    /* tige entre deux points */
    t(a,b,r,m,seg){const A=new T3.Vector3(a[0],a[2],-a[1]),B=new T3.Vector3(b[0],b[2],-b[1]),d=B.clone().sub(A),L=d.length(),q=new T3.CylinderGeometry(r,r,L,seg||8);q.applyMatrix4(new T3.Matrix4().makeRotationFromQuaternion(new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0,1,0),d.normalize())));return put(q,m,mat((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2));},
    s(cx,cy,cz,rx,ry,rz,m,seg){const q=new T3.SphereGeometry(1,seg||18,12);q.scale(rx,rz,ry);return put(q,m,mat(cx,cz,-cy));},
    l(pts,m,cx,cy,z0,seg){const q=new T3.LatheGeometry(pts.map(p=>new T3.Vector2(p[0],p[1])),seg||24);return put(q,m,mat(cx,z0,-cy));},
    g(geo,m,px,py,pz,rx,ry,rz){return put(geo,m,mat(px,pz,-py,rx,ry,rz));},
    end(){ by.forEach((L,m)=>{ let n=0; L.forEach(q=>{n+=q.attributes.position.count;}); const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2); let k=0; L.forEach(q=>{P.set(q.attributes.position.array,k*3);N.set(q.attributes.normal.array,k*3);if(q.attributes.uv)U.set(q.attributes.uv.array,k*2);k+=q.attributes.position.count;q.dispose();});
        const G=new T3.BufferGeometry();G.setAttribute('position',new T3.BufferAttribute(P,3));G.setAttribute('normal',new T3.BufferAttribute(N,3));G.setAttribute('uv',new T3.BufferAttribute(U,2)); const e=new T3.Mesh(G,m); e.castShadow=m!==mShade&&m!==mBulb&&m!==mOpal; e.receiveShadow=true; e.raycast=()=>{}; e.userData.rmm=1; gr.add(e); });
      gr.visible=false; g.add(gr); RM.mob.push({gr,d:{k:key}}); return gr; }};
  return o; }
const lampe=(g,zb,x,y,h,p)=>lamps.push([x,y,zb+h,p||1]);
/* ---------- objets types ---------- */
/* façade de meuble à cadre : posée dans le plan local x (largeur) / z (hauteur), devant en y décroissant */
function porte(o,x0,x1,z0,z1,y,m,poignee,hz){ const e=6.5; o.b(x0,y-2,x1,y,z0,z1,m); const f=[[x0,x0+e,z0,z1],[x1-e,x1,z0,z1],[x0+e,x1-e,z0,z0+e],[x0+e,x1-e,z1-e,z1]]; f.forEach(q=>o.b(q[0],y-3.2,q[1],y-2,q[2],q[3],m));
  if(poignee!==undefined){ if(hz) {const c=(x0+x1)/2,z=z1-3.3;o.b(c-8,y-6,c+8,y-5,z-.6,z+.6,mBr);[-6.5,6.5].forEach(d=>o.b(c+d-.5,y-5.2,c+d+.5,y-3,z-.5,z+.5,mBr));}
    else {const x=poignee<0?x0+3.2:x1-3.2,z=(z0+z1)/2+(z1<100?14:(z0>120?-22:0));o.b(x-.6,y-6,x+.6,y-5,z-8,z+8,mBr);[-6.5,6.5].forEach(d=>o.b(x-.5,y-5.2,x+.5,y-3,z+d-.5,z+d+.5,mBr));}} }
/* garde-robe : largeur w, profondeur d, hauteur h, n portes ; dos à y=0 local, façade vers -y */
function garde(key,g,zb,x,y,a,w,d,h,n){ const o=set(key,g,zb,x,y,a); for(let i=0;i<n;i++) porte(o,i*w/n+.3,(i+1)*w/n-.3,9,h-7,0,K.mDoor,i%2?-1:1); o.b(-1.2,-4.5,w+1.2,1,h-6,h,K.mDoor); o.b(-2.2,-5.6,w+2.2,1,h,h+2.2,K.mDoor); o.b(-.4,-2.6,w+.4,0,0,8.6,K.mDoor); return o.end(); }
function lampeT(o,g,zb,ox,oy,x,y,h,p){ o.l([[0,0],[8,0],[8,1.2],[3,2.4],[1.6,5],[3.6,9],[4.6,13],[3.2,17],[1.1,20],[1,24],[0,24]],mBr,x,y,h); o.g(new T3.CylinderGeometry(8.5,14,18,28,1,true),mShade,x,y,h+32); o.s(x,y,h+30,2.6,2.6,3.4,mBulb,10); lampe(g,zb,ox,oy,h+31,p||.8); }
function chevet(key,g,zb,x0,y0,dir,lum){ const o=set(key,g,zb,0,0,0),x1=x0+40,y1=y0+36; o.b(x0,y0,x1,y1,42,45,mNd); o.b(x0+1.5,y0+1.5,x1-1.5,y1-1.5,24,42,mN); [[x0+2,y0+2],[x1-5,y0+2],[x0+2,y1-5],[x1-5,y1-5]].forEach(p=>o.b(p[0],p[1],p[0]+3,p[1]+3,0,24,mNd)); o.b(x0+2,y0+2,x1-2,y1-2,9,10.5,mNd);
  if(dir==='x-'){o.b(x0+.2,y0+4,x0+1.5,y1-4,26.5,39.5,mNd);o.s(x0-.8,(y0+y1)/2,33,1.3,1.3,1.3,mBr,10);}else if(dir==='y-'){o.b(x0+4,y0+.2,x1-4,y0+1.5,26.5,39.5,mNd);o.s((x0+x1)/2,y0-.8,33,1.3,1.3,1.3,mBr,10);}else{o.b(x0+4,y1-1.5,x1-4,y1-.2,26.5,39.5,mNd);o.s((x0+x1)/2,y1+.8,33,1.3,1.3,1.3,mBr,10);}
  if(lum!==false) lampeT(o,g,zb,x0+20,y0+20,x0+20,y0+20,45,.7); o.b(x0+4,y0+4,x0+17,y0+12,45,47.2,mBord); o.b(x0+5,y0+4.5,x0+16,y0+11.5,47.2,49,mPap); return o.end(); }
function chaise(key,g,zb,x,y,a,m){ const o=set(key,g,zb,x,y,a); o.r(0,0,42,46,45,8,4,m); o.b(-21,-20,21,20,38,42,mNd); [[-20,-19],[17,-19]].forEach(p=>o.b(p[0],p[1],p[0]+3.4,p[1]+3.4,0,39,mNd)); [[-18.5,18],[18.5,18]].forEach(p=>o.t([p[0],p[1],40],[p[0]*1.02,p[1]+5,0],1.8,mNd)); o.r(0,20,48,44,6,40,2.9,m,.16); [[-19,19],[19,19]].forEach(p=>o.t([p[0],p[1]-1,38],[p[0],p[1]+3,52],1.7,mNd)); return o.end(); }
/* lampe de banquier et sous-main sur un plateau à hauteur zp */
function posteT(o,g,zb,x,y,zp,wx,wy){ o.c(x,y,zp,zp+1.6,8,8,mBr); o.c(x,y,zp+1.6,zp+30,.8,.8,mBr,10); o.g(new T3.CylinderGeometry(5.2,5.2,24,20,1,true,-Math.PI/2,Math.PI),mVerre,x,y,zp+29,0,0,Math.PI/2); o.t([x-9,y,zp+29],[x+9,y,zp+29],1.4,mBulb); lampe(g,zb,wx,wy,zp+26,.6); }
const mVerre=M(0x174a34,{roughness:.15,emissive:0x010502,side:T3.DoubleSide});
function cadre(key,g,zb,x,y,a,z,w,h,i){ const o=set(key,g,zb,x,y,a),e=3; o.b(-w/2,-2.2,w/2,0,z,z+h,mNd); [[-w/2-e,-w/2,z-e,z+h+e],[w/2,w/2+e,z-e,z+h+e],[-w/2,w/2,z-e,z],[-w/2,w/2,z+h,z+h+e]].forEach(q=>o.b(q[0],-3.6,q[1],0,q[2],q[3],i%2?mBr:mNd)); o.b(-w/2,-2.6,w/2,-2.2,z,z+h,mPap); const gr=o.end();
  const pw=w-(w>60?14:10),ph=h-(w>60?14:10),m=new T3.Mesh(new T3.PlaneGeometry(pw,ph),toile(i,pw/ph)); m.position.set(0,z+h/2,2.75); m.raycast=()=>{}; m.userData.rmm=1; m.receiveShadow=true; gr.add(m); return gr; }
/* tableaux : compositions originales, paysages et aplats peints au canevas */
const PAL=[['#d9cdb4','#a7b0a0','#5f7565','#2d4a3e','#b8863b'],['#e6dcc6','#c9a878','#8c5a3a','#4a2a22','#20342b'],['#cdd3d4','#8fa2ad','#4c6478','#26344e','#c9a055'],['#e9dfcb','#c7b48f','#7d8a6a','#55664f','#8f5f36'],['#d8c4a0','#a8693f','#5a2328','#2b1518','#c9a055']];
function toile(i,r){ const m=M(0xffffff,{roughness:.8}), h=360,w=Math.round(h*r); m.map=cv(w,h,(k)=>{ const p=PAL[i%PAL.length]; sd=101+i*977; const gr=k.createLinearGradient(0,0,0,h); gr.addColorStop(0,p[0]); gr.addColorStop(.6,p[1]); gr.addColorStop(1,p[2]); k.fillStyle=gr; k.fillRect(0,0,w,h);
    if(i%3===2){ k.fillStyle=p[2]; k.beginPath(); k.arc(w*.38,h*.42,h*.24,0,6.3); k.fill(); k.globalAlpha=.85; k.fillStyle=p[4]; k.beginPath(); k.arc(w*.6,h*.55,h*.17,0,6.3); k.fill(); k.fillStyle=p[3]; k.fillRect(w*.16,h*.68,w*.62,h*.07); k.globalAlpha=1; }
    else { k.fillStyle=p[4]; k.globalAlpha=.8; k.beginPath(); k.arc(w*(.3+rn()*.4),h*.3,h*.06,0,6.3); k.fill(); k.globalAlpha=1; for(let j=0;j<4;j++){ k.fillStyle=p[Math.min(4,1+j)===4?3:1+j]; k.globalAlpha=.9; k.beginPath(); let y=h*(.46+j*.13); k.moveTo(0,h); k.lineTo(0,y); for(let x=0;x<=w;x+=w/9){ y+=(rn()-.5)*h*.09; k.lineTo(x,y); } k.lineTo(w,h); k.fill(); } k.globalAlpha=1; }
    for(let j=0;j<1500;j++){ k.fillStyle='rgba('+(rn()>.5?'255,250,235':'30,25,20')+','+rn()*.06+')'; k.fillRect(rn()*w,rn()*h,4+rn()*26,1+rn()*2.5); } }); return m; }
function tapis(key,g,zb,x0,y0,x1,y1,z,c1,c2,c3){ const w=x1-x0,d=y1-y0,m=M(0xffffff,{roughness:1}); m.bumpMap=weave; m.bumpScale=.003; const s=3; m.map=cv(Math.round(w*s),Math.round(d*s),(k,W,H)=>{ k.scale(s,s); k.fillStyle=c1; k.fillRect(0,0,w,d); k.strokeStyle=c2; k.lineWidth=7; k.strokeRect(9,9,w-18,d-18); k.strokeStyle=c3; k.lineWidth=1.2; k.strokeRect(4,4,w-8,d-8); k.strokeRect(15,15,w-30,d-30); k.strokeRect(19,19,w-38,d-38); k.fillStyle=c3; for(let x=9;x<w;x+=11)[9,d-9].forEach(y=>k.fillRect(x-1.6,y-1.6,3.2,3.2)); for(let y=9;y<d;y+=11)[9,w-9].forEach(x=>k.fillRect(x-1.6,y-1.6,3.2,3.2));
      k.save(); k.beginPath(); k.rect(22,22,w-44,d-44); k.clip(); for(let i=-1;i*26<w+d;i++)for(let j=-1;j*26<d+26;j++){ const x=22+i*26+(j%2?13:0),y=22+j*26; k.strokeStyle=c2; k.lineWidth=1.1; k.beginPath(); k.moveTo(x,y-11); k.lineTo(x+11,y); k.lineTo(x,y+11); k.lineTo(x-11,y); k.closePath(); k.stroke(); k.fillStyle=c3; k.globalAlpha=.75; k.beginPath(); k.arc(x,y,2.1,0,6.3); k.fill(); k.globalAlpha=1; } k.restore();
      for(let i=0;i<w*d/6;i++){ k.fillStyle='rgba('+(rn()>.5?'255,240,220':'10,5,5')+','+rn()*.08+')'; k.fillRect(rn()*w,rn()*d,1.4,.6); } });
  const gr=new T3.Group(),q=new T3.Mesh(new T3.BoxGeometry(w,1.1,d),m); q.position.set((x0+x1)/2,zb+z+.55,-(y0+y1)/2); q.receiveShadow=true; q.castShadow=false; q.raycast=()=>{}; q.userData.rmm=1; gr.add(q); gr.visible=false; g.add(gr); RM.mob.push({gr,d:{k:key}}); }
/* rideau : nappe ondulée de (x0,y0) à (x1,y1) */
function rideau(o,x0,y0,x1,y1,z0,z1,m,am,per){ const L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,n=Math.ceil(L/1.1),nz=7,P=[],U=[],I=[]; per=per||8.5; am=am||3.4; for(let j=0;j<=nz;j++)for(let i=0;i<=n;i++){ const s=L*i/n,v=j/nz,f=1-.35*v,a=am*f*(Math.sin(s*6.283/per)+.3*Math.sin(s*2.1+j*.25)); P.push(x0+ux*s-uy*a,z0+(z1-z0)*v,-(y0+uy*s+ux*a)); U.push(s*1.6,(z1-z0)*v); } for(let j=0;j<nz;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;I.push(a,b,d,a,d,c);} const q=new T3.BufferGeometry(); q.setAttribute('position',new T3.Float32BufferAttribute(P,3)); q.setAttribute('uv',new T3.Float32BufferAttribute(U,2)); q.setIndex(I); q.computeVertexNormals(); return o.g(q,m||mCur,0,0,0); }
/* store romain : plis empilés */
function store(o,x0,x1,y,z1,h,dir){ const n=4; for(let i=0;i<n;i++) o.r((x0+x1)/2,y+dir*(2.2+i*.5),z1-h+i*(h-9)/n,x1-x0,3+i*.7,(h-9)/n+3.4,1.3,mCur); o.b(x0,y,x1,y+dir*5,z1-9,z1,mCur); }
/* moulures d'un pan de mur parallèle à y (face à x, sens sx) */
function moulures(key,g,zb,x,sx,list,z0,z1,m){ const o=set(key,g,zb,0,0,0),e=2.6; list.forEach(q=>{ const a=q[0],b=q[1],xa=Math.min(x,x+sx*1.6),xb=Math.max(x,x+sx*1.6); o.b(xa,a,xb,a+e,z0,z1,m); o.b(xa,b-e,xb,b,z0,z1,m); o.b(xa,a+e,xb,b-e,z0,z0+e,m); o.b(xa,a+e,xb,b-e,z1-e,z1,m); }); return o.end(); }
/* corniche le long d'une suite de segments, côté intérieur à gauche du sens A→B */
function corniche(key,g,zb,z,segs){ const o=set(key,g,zb,0,0,0),sh=new T3.Shape([[0,0],[0,-7],[1.2,-7],[2.2,-5],[5,-2.2],[7,-1.2],[7,0]].map(p=>new T3.Vector2(p[0],p[1]))); segs.forEach(q=>{ const dx=q[2]-q[0],dy=q[3]-q[1],L=Math.hypot(dx,dy),geo=new T3.ExtrudeGeometry(sh,{depth:L,bevelEnabled:false}); /* profil x → intérieur, profondeur → sens A→B */ const n=[-dy/L,dx/L],mx=new T3.Matrix4().makeBasis(new T3.Vector3(n[0],0,-n[1]),new T3.Vector3(0,1,0),new T3.Vector3(dx/L,0,-dy/L)); mx.setPosition(q[0],z,-q[1]); geo.applyMatrix4(mx); o.g(geo,K.mWhite,0,0,0); }); return o.end(); }

/* ================= REZ ================= */
tapis('rug',g0,0,222,188,466,500,.3,'#5b2325','#8c4a34','#d7b978');
(function(){ /* rideaux du séjour, tringles laiton */
  const o=set('rid0',g0,0,0,0,0); rideau(o,248,572,284,572,1.5,250); rideau(o,440,572,470,572,1.5,250); o.t([240,572,252],[474,572,252],1.3,mBr); [240,474].forEach(x=>o.s(x,572,252,2.6,2.6,2.6,mBr,12));
  rideau(o,166,31,196,31,1.5,250); rideau(o,434,31,462,31,1.5,250); o.t([164,31,252],[470,31,252],1.3,mBr); o.s(164,31,252,2.6,2.6,2.6,mBr,12); o.end(); })();
moulures('mou0',g0,0,.9,1,[[172,244],[258,422],[436,502]],22,246,K.mAccV);
corniche('cor0',g0,0,259.6,[[476,20,476,583],[144,515,0,515],[0,515,0,159],[160,20,476,20]]);
(function(){ /* deux fauteuils club et un guéridon devant la baie de façade */
  const club=(x,y,a)=>{const o=set('pouf',g0,0,x,y,a),m=mVert; o.r(0,-2,14,54,58,18,6,m); o.r(0,-6,31,52,54,13,6,m); [-1,1].forEach(s=>o.r(s*33,-1,12,14,70,44,6.5,m)); o.r(0,30,14,78,16,62,7,m,.1); o.r(0,20,42,48,12,32,5.5,m,.16); [[-30,-28],[30,-28],[-30,28],[30,28]].forEach(p=>o.c(p[0],p[1],0,14,1.6,2.4,mNd,10)); o.r(4,8,44,38,11,34,5,mOcre,.32,0,.05); o.end();};
  club(236,112,Math.PI/2); club(404,112,-Math.PI/2);
  const o=set('pouf',g0,0,320,104,0); o.c(0,0,52,54.5,24,24,mN,36); o.c(0,0,2,52,2,2,mBr,14); o.c(0,0,0,2,15,15,mBr,30); o.b(-13,-9,9,7,54.5,57,mNuit); o.b(-11,-8,8,6,57,59.6,mTer); o.l([[0,0],[4.6,0],[5.4,8],[3,14],[3.4,16],[2.9,16],[2.4,14],[4.6,8],[0,1]],mCer,10,10,54.5); [[0,0],[4,3],[-4,2],[2,-4],[-3,-3]].forEach((p,i)=>{o.t([10,10,68],[10+p[0]*1.6,10+p[1]*1.6,86+i*2],.25,mGr,5);o.s(10+p[0]*1.6,10+p[1]*1.6,87+i*2,2.6,2.6,2.2,mPap,8);}); o.end(); })();
(function(){ /* lampadaire laiton, plaid, coussins, plateau de la table basse */
  const o=set('lmp',g0,0,455,315,0); o.c(0,0,0,2.2,14,14,mBr,32); o.c(0,0,2,146,1.1,1.1,mBr,12); o.g(new T3.CylinderGeometry(15,23,28,32,1,true),mShade,0,0,156); o.s(0,0,152,3,3,4,mBulb,10); lampe(g0,0,455,315,152,1.3); o.end();
  if(K.SMALL) return; const q=set('dec0',g0,0,0,0,0); [[288,452,mOcre,-.25,.2],[402,452,mBord,.2,-.25]].forEach(p=>q.r(p[0],p[1],44,44,13,40,6,p[2],.38,p[3])); [[288,242,mBord,.2,Math.PI+.2],[402,242,mOcre,-.2,Math.PI-.2]].forEach(p=>q.r(p[0],p[1],44,44,13,40,6,p[2],.38,p[4])); q.end(); })();
cadre('tab0',g0,0,475.6,345,-Math.PI/2,112,128,86,0); cadre('tab1',g0,0,475.6,176,-Math.PI/2,120,48,64,2);
(function(){ /* sas : banc coffre, patères laiton, miroir, paillasson */
  const o=set('banc',g0,0,0,0,0); o.b(4,28,40,135,42,46,mN); o.b(4,28,8,135,0,42,mNd); o.b(4,28,40,32,0,42,mNd); o.b(4,131,40,135,0,42,mNd); o.b(8,32,40,131,14,16,mNd); [[14,46],[14,74],[14,104]].forEach((p,i)=>{o.r(24,p[1]-4,16,27,9.5,9,3.5,i%2?mTab:mGrey);o.r(24,p[1]+7,16,27,9.5,9,3.5,i%2?mTab:mGrey);}); o.r(22,81,46,32,100,6,2.8,mVert); o.b(.6,28,3,135,146,162,mN); for(let i=0;i<8;i++){const y=35+i*13;o.t([3,y,154],[9,y,154],.8,mBr);o.s(9.5,y,155,1.7,1.7,1.7,mBr,10);} o.b(78,60,132,110,.3,1.6,mGrey); o.end(); })();
/* ---- cuisine : repère local le long du mur oblique (s = 0 à 372, k = distance au mur) ---- */
(function(){ const th=Math.atan2(.590,.807), o=set('cui',g0,0,45,obY(45),th), C=K.mCab;   /* local : y négatif = vers la pièce */
  const F=[[1,46,1],[47,92,-1],[93,130,1],[130.5,167,-1],[168,203,1],[204,264,0],[265,316,2],[317,371,2]];
  F.forEach(f=>{ if(f[2]===2){[[10,34],[35,60],[61,87]].forEach(z=>porte(o,f[0],f[1],z[0],z[1],-62,C,1,true));} else porte(o,f[0],f[1],10,87,-62,C,f[2]||1,f[2]===0); });
  o.b(0,-62.6,372,-62,0,9,mBk);
  o.b(0,-66,372,-62,88,92,K.mTop);
  o.b(0,-1.2,372,-.1,92,146,mZel);
  /* évier encastré, mitigeur col de cygne */
  o.b(95,-51,165,-13,92.2,93.4,mInox); o.b(98,-48,142,-16,93.4,93.7,mGrey); for(let i=0;i<5;i++)o.b(145,-46+i*7,162,-44+i*7,93.4,93.9,mInox);
  o.c(120,-9,92,97,2.4,2.1,mBr,18); o.c(120,-9,97,122,1.2,1.2,mBr,14); o.g(new T3.TorusGeometry(8,1.15,10,24,Math.PI),mBr,120,-17,122,0,Math.PI/2,0); o.c(120,-25,114,122,1.15,1.15,mBr,12); o.t([122,-9,96],[128,-9,99],.7,mBr);
  /* taque : quatre foyers */
  o.b(236,-52,315,-12,93.5,93.9,mBlk); [[256,-23,8],[295,-23,10],[256,-42,10],[295,-42,7]].forEach(q=>o.g(new T3.TorusGeometry(q[2],.18,4,36),mGrey,q[0],q[1],93.95,Math.PI/2));
  /* meubles hauts, étagère en noyer, hotte habillée */
  [[1,46,1],[47,92,-1],[326,371,1]].forEach(f=>{o.b(f[0],-33,f[1],0,148,226,C);porte(o,f[0],f[1],148,226,-33,C,f[2]);}); o.b(-.5,-38,93,0,226,229,C); o.b(325,-38,372,0,226,229,C);
  [150,186].forEach(z=>{o.b(97,-25,229,0,z,z+3.2,mN);[108,218].forEach(x=>{o.b(x-.6,-23,x+.6,0,z-1.6,z,mBr);o.b(x-.6,-1.2,x+.6,0,z-12,z,mBr);});});
  o.b(233,-38,318,0,160,172,mN); o.b(233,-37,318,0,158.6,160,mInox); o.b(240,-34,311,0,172,259,C);
  /* vaisselle, bocaux, planche, bouilloire, aromates */
  for(let i=0;i<6;i++)o.c(116,-13,153.2+i*1.3,154.2+i*1.3,9,11.5,i%2?mCer:mPap,26); for(let i=0;i<4;i++)o.l([[0,0],[4,0],[7.5,5],[7,5],[3.6,1],[0,1]],mCer,142,-13,153.2+i*2.2); [160,169,178,187].forEach((x,i)=>{o.c(x,-12,153.2,163,3.4,3.8,i%2?mVert:mCer,18);}); [203,216].forEach(x=>o.l([[0,0],[4.6,0],[5,1],[5,12],[3.6,14],[3.6,16],[0,16]],K.mGlass,x,-12,153.2)); [203,216].forEach((x,i)=>o.c(x,-12,153.8,162,4.3,4.3,i?mTer:mPap,16));
  [[112,3.6,20],[122,4.2,24],[134,3.4,18]].forEach(q=>o.b(q[0],-19,q[0]+q[1],-3,189.2,189.2+q[2],[mBord,mNuit,mOcre][q[0]%3])); o.c(170,-12,189.2,199,6,7,mTer,20); for(let i=0;i<26;i++){const a=i*2.4,r=3+rn()*8;o.s(170+Math.cos(a)*r,-12+Math.sin(a)*r*.7,199+rn()*13,2.6,2.6,1.5,mGr,7);} o.c(204,-12,189.2,207,5,3.4,mCer,20);
  o.b(16,-7,46,-3.4,92,132,mN); o.c(66,-20,92,111,8.4,7,mInox,24); o.g(new T3.TorusGeometry(7,1,8,18,Math.PI),mBk,66,-20,109); o.t([73,-20,104],[80,-20,109],1.2,mInox); o.c(341,-18,92,104,6,7,mCer,22); [[338,-17,.12],[343,-20,-.1],[341,-15,.02],[345,-16,-.2]].forEach(q=>o.t([q[0],q[1],100],[q[0]+q[2]*30,q[1],122],.7,mN));
  o.end(); lamps.push([45+250*.807,obY(45+250*.807)-30,150,.7],[45+60*.807,obY(45+60*.807)-30,144,.5],[45+160*.807,obY(45+160*.807)-30,146,.6]);
  /* colonnes : fours à droite, garde-manger à gauche (façades vers la pièce, x = 62) */
  const q=set('col',g0,0,62,1062,Math.PI/2); /* local x = de y 1062 vers 1183 */
  porte(q,1,60,10,148,0,C,1); porte(q,1,60,149,222,0,C,1); porte(q,61,120,10,84,0,C,1,true); q.b(61,-2.4,120,0,85,145,mBlk); q.b(66,-6.5,115,-5.3,136,137.4,mInox); [68,113].forEach(x=>q.b(x-.6,-5.6,x+.6,-2,136,137.4,mInox)); q.b(66,-2.9,115,-2.3,92,130,mGrey); q.b(61,-2.4,120,0,147,186,mBlk); q.b(66,-6.5,115,-5.3,180,181.4,mInox); porte(q,61,120,188,222,0,C,1,true); q.b(0,-.6,121,0,0,9,mBk); q.end();
  const f=set('fri',g0,0,424,1515,-Math.PI/2); [[1,62],[67,126]].forEach(z=>{porte(f,z[0],z[1],10,82,0,C,1);porte(f,z[0],z[1],83,207,0,C,1);}); f.b(0,-.6,127,0,0,9,mBk); f.end();
  /* table : coupe, chemin ; tableau et miroir */
  const t=set('dec1',g0,K.hT||0,328,1198,0); t.l([[0,0],[6,0],[4,2],[4,4],[15,10],[16,12],[14.6,11.6],[3,5.4],[0,5]],mCer,0,0,76,36); [[0,0],[6,3],[-6,2],[1,-6],[-3,6]].forEach((p,i)=>t.s(p[0],p[1],85.4,3.9,3.9,3.7,i%2?mOcre:mTer,14)); t.end();
  cadre('tab2',g0,0,482.4,1262,-Math.PI/2,112,84,108,4); })();
/* WC du rez */
function cuvette(key,g,zb,x,y,a){ const o=set(key,g,zb,x,y,a); o.b(-20,-12,20,0,0,112,K.mWhite); o.b(-22,-14,22,0,112,114.5,mN); o.b(-12,-12.8,12,-12,94,107,mBr); const B=(w,l,h0,h1,m)=>{const s=new T3.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,l-w/2);s.absarc(0,l-w/2,w/2,Math.PI,0,true);s.lineTo(w/2,0);const q=new T3.ExtrudeGeometry(s,{depth:h1-h0,bevelEnabled:true,bevelSize:1,bevelThickness:1,bevelSegments:3,curveSegments:16});q.rotateX(Math.PI/2);o.g(q,m,0,-12,h1);}; B(26,38,12,24,mCer); B(33,47,24,38,mCer); B(35,48,40,43,mCer); return o.end(); }
function lavabo(o,x,y,z,w,d,m){ o.b(x-w/2,y-d,x+w/2,y,z-26,z-9,m||mN); o.b(x-w/2+.8,y-d-1.2,x+w/2-.8,y-d,z-25,z-10,m||mN); o.s(x,y-d-2.4,z-17,1.4,1.4,1.4,mBr,10); o.b(x-w/2-1,y-d-1.6,x+w/2+1,y,z-9,z-6,K.mTop); o.l([[0,0],[9,0],[15.5,6],[17,12],[16,12],[14.4,6.6],[8,1.4],[0,1.2]],mCer,x,y-d/2,z-6,32); o.c(x,y-4,z-6,z+18,1,1,mBr,12); o.t([x,y-4,z+17],[x,y-15,z+15],.9,mBr); }
function miroir(o,x,y,z,r){ o.g(new T3.TorusGeometry(r,1.1,10,48),mBr,x,y-1.6,z); o.g(new T3.CircleGeometry(r,48),mMir,x,y-1.4,z); }
function douche(o,x,y,zt){ o.t([x,y-4,100],[x,y-4,zt],1,mBr,12); o.t([x,y-4,zt],[x,y-34,zt],1,mBr,12); o.c(x,y-34,zt-2.6,zt-1,11,10.5,mBr,32); o.b(x-9,y-6.5,x+9,y-2.5,98,102,mBr); o.t([x+12,y-3,110],[x+12,y-3,150],.7,mBr); o.t([x+12,y-5,146],[x+12,y-12,150],1.6,mBr); }
function serviette(o,x,y,z,m){ o.t([x-22,y-6,z],[x+22,y-6,z],.8,mBr); o.r(x-6,y-6,z-46,26,5,47,2.2,m); }
cuvette('san',g0,0,37,617,0); (function(){ const o=set('san',g0,0,110,527,Math.PI); lavabo(o,0,0,88,32,22,mN); o.end(); })();
(function(){ const o=set('wc0',g0,0,112,527,Math.PI); miroir(o,0,0,150,20); o.end(); lamps.push([80,575,200,.35]); })();
/* ================= +1 : salles de douche, WC ================= */
cuvette('san',g1,Z1,35,673,Math.PI/2);
(function(){ let o=set('san',g1,Z1,0,503,Math.PI/2); lavabo(o,0,0,90,46,44); miroir(o,0,0,150,27); o.end(); lampe(g1,Z1,14,503,186,.6);
  o=set('sdd1',g1,Z1,80,616,0); douche(o,0,0,206); o.end(); 
  o=set('san',g1,Z1,367,433,Math.PI); lavabo(o,0,0,90,56,30); miroir(o,0,0,150,27); o.end(); lampe(g1,Z1,367,446,186,.6);
  o=set('sdd2',g1,Z1,475,502,-Math.PI/2); douche(o,0,0,206); o.end();
  o=set('san',g1,Z1,0,1102,Math.PI/2); lavabo(o,0,0,90,56,46); miroir(o,0,0,150,27); o.end(); lampe(g1,Z1,14,1102,186,.6);
  o=set('sdd3',g1,Z1,86,981,Math.PI); douche(o,0,0,206); o.end();
  o=set('sdd4',g2,Z2,130,792,Math.PI/2); miroir(o,0,0,150,27); o.l([[0,0],[9,0],[15.5,6],[17,12],[16,12],[14.4,6.6],[8,1.4],[0,1.2]],mCer,0,-28,89,32); o.c(0,-7,89,113,1,1,mBr,12); o.t([0,-7,112],[0,-18,110],.9,mBr); [-66,-22,22].forEach((x,i)=>porte(o,x,x+43,4,84,-55,K.mDoor,i%2?-1:1)); o.end(); lampe(g2,Z2,144,792,186,.6);
  o=set('sdd4',g2,Z2,210,606,Math.PI); douche(o,0,0,192); o.end(); })();

/* ================= CHAMBRES ================= */
/* lit : mêmes emprises que la maquette ; tête capitonnée en canaux, draps froissés, plaid */
function lit(key,g,zb,x0,y0,x1,y1,tete,mt,mp,mc){ const ay=tete[0]==='y',dir=tete[1]==='0'?1:-1,Len=ay?y1-y0:x1-x0,W=ay?x1-x0:y1-y0; /* local : tête à y=0, pied vers -y */
  const px=ay?(x0+x1)/2:(dir>0?x0:x1), py=ay?(dir>0?y0:y1):(y0+y1)/2, a=ay?(dir>0?Math.PI:0):(dir>0?Math.PI/2:-Math.PI/2), o=set(key,g,zb,px,py,a);
  o.r(0,-Len/2,9,W,Len,20,3,mt); [[-W/2+5,-8],[W/2-5,-8],[-W/2+5,-Len+6],[W/2-5,-Len+6]].forEach(p=>o.c(p[0],p[1],0,10,2,3,mNd,10));
  const n=Math.round(W/12),cw=W/n; for(let i=0;i<n;i++)o.r(-W/2+cw*(i+.5),-5,9,cw+.4,10,103,4.6,mt); o.b(-W/2-1,-1.4,W/2+1,0,9,112,mNd);
  const ml=Len-13; o.r(0,-11-ml/2,28,W-3,ml,22,6,mSheet);
  const dl=ml*.70; o.r(0,-Len+dl/2-1.5,43,W+5,dl,10,4.6,mDuv); [-1,1].forEach(s=>o.r(s*(W/2+1.4),-Len+dl/2-2,24,3.4,dl-3,25,1.6,mDuv)); o.r(0,-Len-.2,24,W+1,3.4,25,1.6,mDuv); o.r(0,-Len+dl+2,48.6,W+3.4,24,5.4,2.6,mSheet);
  [-1,1].forEach(s=>{o.r(s*(W/4-.5),-26,47,W/2-9,42,15,7,mSheet,.42);o.r(s*(W/4-1),-37,50,W/2-15,36,14,6.5,mLin,.62);}); o.r(0,-50,52,48,15,30,6.5,mc,.5);
  o.r(3,-Len+30,52.8,W+8,46,2.6,1.2,mp); [-1,1].forEach(s=>o.r(3+s*(W/2+4),-Len+30,28,2.2,45,26,1,mp)); return o.end(); }
lit('bed0',g1,Z1,4,82,145,290,'y0',mNuit,mVert,mOcre); lit('bed1',g1,Z1,334,211,474,412,'y1',mBord,mNuit,mOcre); lit('bed2',g1,Z1,283,1135,483,1295,'x1',mTab,mVert,mBord); lit('bed3',g2,Z2,233,1150,433,1290,'x1',mVert,mBord,mOcre);
/* chevets, coffre au pied du lit de la chambre 03 */
chevet('ngt',g1,Z1,296,372,'y-'); chevet('ngt',g1,Z1,442,1094,'x-'); chevet('ngt',g1,Z1,442,1300,'x-'); chevet('ngt',g2,Z2,392,1111,'x-'); chevet('ngt',g2,Z2,392,1294,'x-');
(function(){ const o=set('ngt',g1,Z1,0,0,0); o.b(8,296,128,332,4,40,mN); o.b(6,294,130,334,40,43,mNd); [[9,297],[122,297],[9,326],[122,326]].forEach(p=>o.b(p[0],p[1],p[0]+5,p[1]+5,0,4,mNd)); [38,98].forEach(x=>o.b(x-1,331,x+1,333,12,38,mBr)); o.r(68,314,43,108,33,5,2.4,mNuit); o.r(38,314,48,42,26,3,1.4,mLin); o.end(); })();
/* bureaux */
function bureau(g,zb,x,y,a,w,d,h,lx,wx,wy){ const o=set('dsk',g,zb,x,y,a); o.b(-w/2,-d,w/2,0,h-3,h,mN); o.b(-w/2+2,-d+2,w/2-2,-1,h-13,h-3,mNd); [-1,1].forEach(s=>{const c=s*w/4;o.b(c-w/4+4,-d+.8,c+w/4-4,-d+2,h-12,h-4.4,mN);o.s(c,-d,h-8,1.3,1.3,1.3,mBr,10);}); [[-w/2+3,-d+3],[w/2-3,-d+3],[-w/2+3,-3],[w/2-3,-3]].forEach(p=>o.c(p[0],p[1],0,h-12,1.3,2.2,mNd,12)); o.r(0,-d+17,h,Math.min(58,w-14),30,.7,.3,mVert); posteT(o,g,zb,lx,-10,h,wx,wy); o.c(-lx*.92,-9,h,h+10,3.8,4.2,mTab,18); [[1,0],[-1,1],[0,-1]].forEach(p=>o.t([-lx*.92+p[0],-9+p[1],h+6],[-lx*.92+p[0]*2.4,-9+p[1]*2,h+19],.35,mNd,6)); o.end(); }
bureau(g1,Z1,190,56,Math.PI,80,56,75,29,161,66); bureau(g1,Z1,332,56,Math.PI,164,44,74,58,274,66); bureau(g2,Z2,327,1064,Math.PI,128,48,75,48,279,1074);
(function(){ const c=155,n=[.590,-.807]; bureau(g1,Z1,c+n[0]*3,obY(c)+n[1]*3,Math.atan2(.590,.807),123,55,75,46,c+46*.807+7,obY(c)+46*.59-10); const at=[c+n[0]*82,obY(c)+n[1]*82]; chaise('chd',g1,Z1,at[0],at[1],Math.PI+.631,mTab); })();
chaise('chd',g1,Z1,190,134,0,mTab); chaise('chd',g1,Z1,330,124,0,mTab); chaise('chd',g2,Z2,318,1126,0,mTab);
/* garde-robes */
garde('gar',g1,Z1,65,340,Math.PI/2,100,61,220,2); garde('gar',g1,Z1,413,208,-Math.PI/2,152,61,220,3); garde('gar',g1,Z1,65,1160,Math.PI/2,62,60,220,1); garde('gar',g2,Z2,137,1048,Math.PI,91,66,150,2);
/* tapis, stores, tableaux, moulures, corniches */
tapis('rug',g1,Z1,150,150,228,318,1,'#26344e','#4c6478','#c9a055'); tapis('rug',g1,Z1,250,140,330,330,1,'#26344e','#4c6478','#c9a055'); tapis('rug1',g1,Z1,196,1118,282,1312,1,'#2a4639','#5f7565','#d7b978'); tapis('rug',g2,Z2,146,1140,230,1300,1,'#26344e','#4c6478','#c9a055');
(function(){ const o=set('sto',g1,Z1,0,0,0); store(o,2,121,54.6,263,44,1); store(o,261,380,54.6,263,44,1); store(o,330,451,1062.4,240,40,1); o.end(); })();
cadre('tab3',g1,Z1,1,238,Math.PI/2,138,54,72,2); cadre('tab4',g1,Z1,475,250,-Math.PI/2,138,70,54,1); cadre('tab5',g1,Z1,482,1215,-Math.PI/2,132,110,74,3); cadre('tab6',g2,Z2,300,1062.4,Math.PI,126,34,46,0); cadre('tab7',g2,Z2,344,1062.4,Math.PI,126,34,46,2);
moulures('mou1',g1,Z1,.9,1,[[62,128],[142,334]],20,254,K.mAccB); moulures('mou2',g1,Z1,475.1,-1,[[214,300],[314,404]],20,254,K.mAccR); moulures('mou3',g1,Z1,482.1,-1,[[1072,1128],[1140,1290],[1302,1358]],20,230,K.mAccV);
corniche('cor1',g1,Z1,269.6,[[232,54,232,445],[0,445,0,54],[0,54,232,54],[476,54,476,427],[244,445,244,54],[244,54,476,54]]);

/* ================= PLAFONNIERS (points lumineux du plan électrique) ================= */
[[g0,0,330,180,259.6,17],[g0,0,330,440,259.6,17],[g1,Z1,118,240,269.6,15],[g1,Z1,360,240,269.6,15],[g1,Z1,300,1230,243.8,17]].forEach(q=>{ const o=set('plaf',q[0],q[1],q[2],q[3],0); o.c(0,0,q[4]-2.2,q[4],q[5]+1.4,q[5]+1.4,mBr,40); o.l([[0,-5.6],[q[5]*.55,-5],[q[5]*.88,-3.2],[q[5],0],[0,0]],mOpal,0,0,q[4]-2,40); o.end(); lampe(q[0],q[1],q[2],q[3],q[4]-13,1.15); });
/* ================= PATIO : arbre en cépée, bacs plantés, table et chaises de bistrot ================= */
(function(){ const o=set('arbre',g0,0,360,970,0), lf=(cx,cy,cz,r,n,sz,m,up)=>{ const P=[],Nn=[],U=[]; for(let i=0;i<n;i++){ const a=rn()*6.283,z=rn()*2-1,q=Math.sqrt(1-z*z),k=r*Math.pow(rn(),.4),c=[cx+Math.cos(a)*q*k,cz+z*k*.82,-(cy+Math.sin(a)*q*k)]; const u=new T3.Vector3(rn()-.5,(rn()-.5)*.7,rn()-.5).normalize(),w=new T3.Vector3(rn()-.5,rn()-.5,rn()-.5).cross(u).normalize(),L=sz*(.7+rn()*.7),W=L*.5; const v=[[-1,0],[0,-1],[1,0],[0,1]].map(t=>[c[0]+u.x*L*t[0]/2+w.x*W*t[1]/2,c[1]+u.y*L*t[0]/2+w.y*W*t[1]/2,c[2]+u.z*L*t[0]/2+w.z*W*t[1]/2]); const nn=new T3.Vector3(c[0]-cx,(c[1]-cz)*1.2+r*.35,c[2]+cy).normalize(); [0,1,2,0,2,3].forEach(t=>{P.push(...v[t]);Nn.push(nn.x,nn.y,nn.z);U.push(0,0);}); } const g=new T3.BufferGeometry(); g.setAttribute('position',new T3.Float32BufferAttribute(P,3)); g.setAttribute('normal',new T3.Float32BufferAttribute(Nn,3)); g.setAttribute('uv',new T3.Float32BufferAttribute(U,2)); o.g(g,m,0,0,0); };
  const l2=K.mLeaf.clone(); l2.color.multiplyScalar(1.45); l2.side=T3.DoubleSide; K.mLeaf.side=T3.DoubleSide; K.mPlant.side=T3.DoubleSide; const k=K.SMALL?.45:1;
  [[-3,0,-24,8],[3,2,18,-16],[0,-3,6,30]].forEach(t=>{o.t([t[0],t[1],30],[t[0]+t[2]*.35,t[1]+t[3]*.35,125],2.6,mNd,8);o.t([t[0]+t[2]*.35,t[1]+t[3]*.35,125],[t[0]+t[2],t[1]+t[3],215],1.9,mNd,8);});
  [[-26,8,215,40],[20,-16,226,42],[4,28,205,38],[0,0,255,42],[-6,-20,190,30]].forEach((b,i)=>{lf(b[0],b[1],b[2],b[3],Math.round(430*k),10,i%2?l2:K.mLeaf);lf(b[0],b[1],b[2],b[3]*.8,Math.round(200*k),10,i%2?K.mLeaf:l2);});
  /* graminées des bacs : brins courbés */
  const br=(x0,y0,x1,y1,z,n,h)=>{ const P=[],Nn=[],U=[]; for(let i=0;i<n;i++){ const x=x0+rn()*(x1-x0),y=y0+rn()*(y1-y0),a=rn()*6.283,H=h*(.6+rn()*.6),b=H*(.2+rn()*.45),w=.75; const pt=[0,.5,1].map(t=>[x+Math.cos(a)*b*t*t,z+H*(t-.18*t*t),-(y+Math.sin(a)*b*t*t)]),sx=-Math.sin(a)*w,sy=Math.cos(a)*w; const q=pt.map((p,j)=>{const f=1-j*.45;return [[p[0]-sx*f,p[1],p[2]+sy*f],[p[0]+sx*f,p[1],p[2]-sy*f]];}); [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0],[1,0],[1,1],[2,1],[1,0],[2,1],[2,0]].forEach(t=>{P.push(...q[t[0]][t[1]]);Nn.push(Math.cos(a)*.3,.9,-Math.sin(a)*.3);U.push(0,0);}); } const g=new T3.BufferGeometry(); g.setAttribute('position',new T3.Float32BufferAttribute(P,3)); g.setAttribute('normal',new T3.Float32BufferAttribute(Nn,3)); g.setAttribute('uv',new T3.Float32BufferAttribute(U,2)); return g; };
  o.g(br(103,-342,133,26,41,Math.round(1700*k),46),K.mPlant,0,0,0); o.g(br(-80,-36,76,38,29,Math.round(1100*k),30),l2,0,0,0); o.b(102,-343,134,27,40,42.5,mNd); o.b(-82,-37,77,39,28,30.5,mNd); o.end();
  const t=set('chp',g0,0,345,720,0); t.c(0,0,70,72,30,30,mNd,40); t.c(0,0,69,70,30.6,30.6,mBk,40); t.c(0,0,4,69,1.8,1.8,mBk,12); t.c(0,0,0,4,19,3,mBk,24); t.c(10,8,72,75,3,3,mTer,14); t.c(-9,-6,72,82,3.2,2.6,mCer,16); t.end();
  [[300,Math.PI/2],[390,-Math.PI/2]].forEach(q=>{ const c=set('chp',g0,3,q[0],720,q[1]); for(let i=0;i<6;i++)c.b(-20,-20+i*6.8,20,-15+i*6.8,43.5,45.5,mN); [76,84].forEach(z=>c.b(-20,20.5,20,22,z-3,z+3,mN)); [[-19,-19,-19,19],[19,-19,19,19]].forEach(p=>{c.t([p[0],p[1],43],[p[2],p[3],0],1,mBk);c.t([p[2],p[3]+1,88],[p[0],p[1],0],1,mBk);}); c.end(); }); })();
};
