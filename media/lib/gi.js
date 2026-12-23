/* Louis Hap 119A : éclairage indirect précalculé (lancer de rayons, 6 directions par sonde, maille de 14 cm).
   Deux couches : lumière du jour (ciel et rebonds du soleil) et lampes. Appliqué à l'intérieur de la maison seulement. */
window.lhGi=function(K){
'use strict';
const T3=THREE, N=[36,112,60], ORG=[-8,12,6], ST=14, base=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,'')||'media/lib/';
const U={giJ:{value:null},giL:{value:null},giOn:{value:0},giK:{value:new T3.Vector2(1,1)}}, done=new WeakSet(), me={ready:false};
function vol(img){ const w=N[0]*6,h=N[1],c=document.createElement('canvas'); c.width=img.width;c.height=img.height; const k=c.getContext('2d',{willReadFrequently:true}); k.drawImage(img,0,0); const s=k.getImageData(0,0,c.width,c.height).data, o=new Uint8Array(w*h*N[2]*4);
  for(let z=0;z<N[2];z++){ const r=Math.floor(z/6),q=z%6; for(let y=0;y<h;y++){ const a=((r*h+y)*c.width+q*w)*4; o.set(s.subarray(a,a+w*4),(z*h+y)*w*4); } }
  const t=new T3.DataTexture3D(o,w,h,N[2]); t.format=T3.RGBAFormat; t.type=T3.UnsignedByteType; t.minFilter=t.magFilter=T3.LinearFilter; t.unpackAlignment=1; t.needsUpdate=true; return t; }
function load(n,key){ return new Promise((ok,no)=>{ const i=new Image(); i.onload=()=>{ try{ U[key].value=vol(i); ok(); }catch(e){ no(e); } }; i.onerror=no; i.src=base+'gi-'+n+'.png?v=1'; }); }
Promise.all([load('jour','giJ'),load('lampes','giL')]).then(()=>{ me.ready=true; me.all(); K.redraw(); }).catch(()=>{});
const FR='uniform highp sampler3D giJ; uniform highp sampler3D giL; uniform float giOn; uniform vec2 giK; varying vec3 vGi;\n'+
'vec3 giC(highp sampler3D t,vec3 g,float d){ vec3 v=texture(t,vec3((clamp(g.x,.5,'+(N[0]-.5)+')+d*'+N[0]+'.)/'+(N[0]*6)+'.,g.y/'+N[1]+'.,g.z/'+N[2]+'.)).rgb; return v*v; }\n'+
'vec3 giS(highp sampler3D t,vec3 g,vec3 n){ vec3 q=n*n; return giC(t,g,n.x>0.?0.:1.)*q.x+giC(t,g,n.y>0.?2.:3.)*q.y+giC(t,g,n.z>0.?4.:5.)*q.z; }\n'+
'float giM(vec3 p){ float a=step(18.,p.y)*step(-14.,p.x)*step(p.x,490.)*step(p.y,1234.+p.x*.731)*step(2.,p.z)*step(p.z,860.); a*=1.-step(262.,p.x)*step(600.,p.y)*step(p.y,1030.); a*=1.-step(p.y,548.)*step(560.,p.z); return a; }\n';
const FB='\nif(giOn>.5){ vec3 gW=inverseTransformDirection(geometry.normal,viewMatrix), gN=vec3(gW.x,-gW.z,gW.y), gP=vec3(vGi.x,-vGi.z,vGi.y)*100.+gN*11.; float gm=giM(gP); if(gm>.5){ vec3 gg=(gP-vec3('+ORG.map(q=>q.toFixed(1)).join(',')+'))/'+ST+'.+.5; vec3 e=giS(giJ,gg,gN)*giK.x+giS(giL,gg,gN)*2.*giK.y; iblIrradiance=PI*e; irradiance=vec3(0.);\n'+
' #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n vec3 gr=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix); vec3 gR=vec3(gr.x,-gr.z,gr.y); vec3 rs=giS(giJ,gg,gR)*giK.x+giS(giL,gg,gR)*2.*giK.y; radiance=mix(rs,radiance*min(1.,dot(rs,vec3(.35))/.7*1.4),.45*(1.-material.specularRoughness)); \n #endif\n } }\n';
/* branche l'éclairage sur une matière standard ; sans effet tant que giOn vaut 0 */
me.mat=m=>{ (Array.isArray(m)?m:[m]).forEach(q=>{ if(!q||!q.isMeshStandardMaterial||done.has(q)||(q.transparent&&q.opacity<.5)) return; done.add(q); q.onBeforeCompile=s=>{ Object.assign(s.uniforms,U);
    s.vertexShader='varying vec3 vGi;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvGi=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=FR+s.fragmentShader.replace('#include <lights_fragment_maps>','#include <lights_fragment_maps>'+FB); }; q.customProgramCacheKey=()=>'lhgi1'; q.needsUpdate=true; }); };
me.all=()=>{ if(!me.ready) return; K.root.traverse(o=>{ if(o.isMesh&&o.material) me.mat(o.material); }); };
const old=me.mat; me.mat=m=>{ if(me.ready) old(m); };
me.set=(on,j,l)=>{ U.giOn.value=me.ready?on:0; U.giK.value.set(j*(window.__gk?__gk[0]:7.5),l*(window.__gk?__gk[1]:1.5)); };
return me; };
