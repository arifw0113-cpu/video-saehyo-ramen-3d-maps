import * as THREE from 'three';
import {U,NL} from './bahan.js';
import {buatKota} from './kota.js';
import {buatTempat,buatKereta} from './tempat.js';
import {buatKedai} from './kedai.js';
import {muatOrang,buatOrang} from './orang.js';
import {muat} from './tukang.js';
import * as J from './jalur.js';
const FS=(fs,u)=>new THREE.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vUv;\n'+fs,depthTest:false,depthWrite:false});
export async function buatDunia({url,w=1920,h=1080,avatar,log=()=>{}}){
 for(const[f,u]of[['Anton','Anton'],['Gasoek','Gasoek'],['ZenBlack','ZenBlack']]){const a=new FontFace(f,`url(${url('font/'+u+'.woff2')})`);await a.load();document.fonts.add(a)}
 const R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setSize(w,h,false);R.outputColorSpace=THREE.LinearSRGBColorSpace;R.autoClear=false;R.info.autoReset=false;
 const S=new THREE.Scene();S.matrixAutoUpdate=true;
 const d=await(await fetch(url('kota.json'))).json();log('data');
 const kota=buatKota(d);S.add(kota.G);log('kota '+kota.jumlah);
 const tp=buatTempat(d);S.add(tp.G);log('tempat');
 const [genin,curry]=await Promise.all(['genin','curry'].map(k=>muat(url(`menu/${k}.webp`))));
 const kd=buatKedai({genin,curry});S.add(kd.G);log('kedai');
 const Lm=[...tp.L,...kd.L];
 const suar=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([...J.lokal(.2,3.4,3),...J.lokal(6.6,2.6,2.6)],3)),new THREE.ShaderMaterial({uniforms:{k:{value:0},u:U.uRes},transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending,vertexShader:'uniform vec2 u;void main(){vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(24.*u.y/-m.z,u.y*.022,u.y*.3);}',fragmentShader:'uniform float k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*5.)*.35+exp(-r*r*60.)*2.2;gl_FragColor=vec4(vec3(1.,.50,.20)*a*k*smoothstep(1.,.7,r),1.);}'}));suar.frustumCulled=false;S.add(suar);const kr=buatKereta(Lm);S.add(kr.g);
 const or=buatOrang(await muatOrang(url,avatar));S.add(or.G);log('orang '+or.P.length);
 for(const l of kota.lampu)if(l[3]>.4&&l[3]<=1&&!(Math.abs(l[0]-J.TX)<10&&l[2]>-1525&&l[2]<-1235)&&!(l[0]>1053&&l[0]<1190&&l[2]>-1697&&l[2]<-1540))Lm.push({p:[l[0],l[1],l[2]],c:[1,.62,.30],k:l[3]===1?48:24,r:l[3]===1?36:27});
 // hujan: garis kecil di kotak sekitar kamera
 const NR=5200,rp=new Float32Array(NR*6),ra=new Float32Array(NR*2);{let s=9;const q=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<NR;i++){const x=q(),y=q(),z=q();rp.set([x,y,z,x,y,z],i*6);ra.set([0,1],i*2)}}
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.BufferAttribute(rp,3));rg.setAttribute('aE',new THREE.BufferAttribute(ra,1));
 const hj=new THREE.LineSegments(rg,new THREE.ShaderMaterial({uniforms:{...U,uK:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`attribute float aE;uniform float uW,uK;uniform vec4 uLP[${NL}];uniform vec3 uLC[${NL}];varying vec3 vC;void main(){vec3 B=vec3(30.,15.,30.);vec3 p=position*B;p.y-=uW*8.2;p.x+=uW*.6;p=mod(p-cameraPosition,B)-B*.5+cameraPosition;p.y+=aE*.19;p.x-=aE*.014;vec3 c=vec3(.05,.06,.09);for(int i=0;i<${NL};i++){vec3 d=uLP[i].xyz-p;float r=dot(d,d);c+=uLC[i]*.05/(r+3.)*clamp(1.-r/(uLP[i].w*uLP[i].w),0.,1.);}float dc=length(p-cameraPosition);vC=c*uK*smoothstep(15.,8.,dc)*smoothstep(.5,1.6,dc);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);if(p.y<.0)vC*=0.;}`,fragmentShader:'varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}'}));hj.frustumCulled=false;S.add(hj);
 // target
 const HF=THREE.HalfFloatType,T=(a,b,o={})=>new THREE.WebGLRenderTarget(a,b,{type:HF,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,...o});
 const A=T(w,h,{samples:4,depthBuffer:true});A.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
 const B=T(w,h),Rf=T(w/2|0,h/2|0,{depthBuffer:true}),bl=[];for(let i=0,a=w,b=h;i<6;i++){a=a/2|0;b=b/2|0;bl.push([T(a,b),T(a,b)])}
 U.uRes.value.set(w,h);
 const cam=new THREE.PerspectiveCamera(),cs=new THREE.OrthographicCamera(-1,1,1,-1,0,1),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),qs=new THREE.Scene();qs.add(q);q.frustumCulled=false;
 const mBlur=FS(`uniform sampler2D t,z;uniform mat4 iv,pv;uniform vec2 px;uniform float kuat;void main(){float d=texture2D(z,vUv).x;vec4 p=iv*vec4(vec3(vUv,d)*2.-1.,1.);p/=p.w;vec4 q=pv*p;vec2 v=(vUv-(q.xy/q.w*.5+.5))*kuat;float l=length(v*px);if(q.w<=0.||l<1.2){gl_FragColor=texture2D(t,vUv);return;}v*=min(1.,90./l);float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec3 s=vec3(0.);for(int i=0;i<14;i++)s+=min(texture2D(t,vUv+v*((float(i)+j)/14.-.5)).rgb,vec3(30.));gl_FragColor=vec4(s/14.,1.);}`,{t:{value:null},z:{value:A.depthTexture},iv:{value:new THREE.Matrix4()},pv:{value:new THREE.Matrix4()},px:{value:new THREE.Vector2(w,h)},kuat:{value:.55}});
 const mDn=FS(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++){vec3 a=min(texture2D(t,vUv+(vec2(x,y)-.5)*2.*px).rgb,vec3(24.));float m=max(a.r,max(a.g,a.b));if(th>0.)a*=smoothstep(th*.4,th*2.2,m);c+=a/(1.+m*.12);}gl_FragColor=vec4(c*.25,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:0}});
 const mUp=FS(`uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(t,vUv+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,vUv).rgb+c/16.*k,1.);}`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()},k:{value:1}});
 const mAk=FS(`uniform sampler2D t,b;uniform float uT,awan,asp,kb;uniform vec3 cp;uniform mat4 iv;
 float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float den(vec3 p){vec3 q=p*.0042;float n=n3(q)*.55+n3(q*2.3+4.)*.28+n3(q*5.1)*.13+n3(q*11.)*.06;float y=(p.y-1130.)/230.;return clamp(n-.40-y*y*.40,0.,1.)*4.2;}
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){vec3 c=texture2D(t,vUv).rgb+texture2D(b,vUv).rgb*kb;
  if(awan>0.){vec4 f=iv*vec4(vUv*2.-1.,1.,1.);vec3 d=normalize(f.xyz/f.w-cp);float a=1.,t0=0.,t1=13000.;if(abs(d.y)>1e-4){float s0=(1390.-cp.y)/d.y,s1=(860.-cp.y)/d.y;t0=max(0.,min(s0,s1));t1=min(t1,max(s0,s1));}vec3 s=vec3(0.);if(t1>t0){float st=(t1-t0)/34.,j=h(vec3(gl_FragCoord.xy,uT*60.));for(int i=0;i<34;i++){vec3 p=cp+d*(t0+st*(float(i)+j));float k=den(p)*smoothstep(12500.,4500.,t0+st*float(i));if(k>.003){float g=clamp(den(p+vec3(-50.,85.,-30.))-k,-1.,1.);float bw=smoothstep(1330.,900.,p.y);vec3 l=vec3(.020,.029,.058)*(1.25-g*1.6)+vec3(.17,.07,.022)*bw*(.04+.95*smoothstep(.5,.75,n3(vec3(p.xz*.0016,3.))));float al=1.-exp(-k*st*.0062);s+=a*al*l;a*=1.-al;if(a<.02)break;}}}c=c*a+s;}
  vec2 u=(vUv-.5)*vec2(asp,1.);c*=1.-.42*smoothstep(.35,1.05,length(u));c=aces(c*1.32);c=pow(c,vec3(1./2.2));c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06);c+=vec3(.012,.013,.020)*(1.-c);c+=(h(vec3(gl_FragCoord.xy*.71,floor(uT*30.)))-.5)*.022;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},uT:U.uT,awan:{value:0},asp:{value:w/h},kb:{value:.75},cp:{value:new THREE.Vector3()},iv:{value:new THREE.Matrix4()}});
 const pas=(m,tg)=>{q.material=m;R.setRenderTarget(tg);R.render(qs,cs)};
 const cr=new THREE.PerspectiveCamera(),kam2=new THREE.PerspectiveCamera(),pv=new THREE.Matrix4(),v3=new THREE.Vector3(),jl=l=>{const m=U.uMati.value;if(l.kedai)return 1;return J.ss(-6,6,m-Math.hypot(l.p[0],l.p[2]))};
 return{R,jumlah:kota.jumlah,render(t){
  const wd=J.dunia(t);U.uT.value=t;U.uW.value=wd;J.kamera(t,cam);
  U.uBangun.value=t<7?J.bangun(t):1e5;U.uPindai.value=J.pindai(t);U.uPK.value=J.pindaiKuat(t);U.uAroma.value=J.aroma(t);U.uMati.value=J.mati(t);U.uFogD.value=t<4?.00005+.00011*J.ss(1.5,4,t):.00016;
  const redup=J.ss(49,52,t);U.uAmb.value=1-.12*redup;
  for(const g of kota.garis)g.visible=t<7||U.uPK.value>0;
  const y=cam.position.y,cp=cam.position;kr.set(wd,wd+(t-wd));or.set(wd,cp);kr.g.visible=cp.z>-1250&&t>20&&t<48;tp.A.visible=t<22||t>39;tp.J.visible=t<41||t>47;kd.G.visible=t>34;suar.visible=t>47.5;suar.material.uniforms.k.value=J.ss(48,50.5,t)*J.ss(14,70,y);hj.visible=y<30&&t>5;hj.material.uniforms.uK.value=J.ss(30,8,y)*(t>50?1.0:.8);
  // 12 lampu paling berpengaruh
  cam.getWorldDirection(v3);const cand=[];if(y<90||t>47)for(const l of Lm){const dx=l.p[0]-cp.x,dy=l.p[1]-cp.y,dz=l.p[2]-cp.z,dd=Math.hypot(dx,dy,dz);if(dd>125&&!l.kedai)continue;const f=(dx*v3.x+dy*v3.y+dz*v3.z);if(f<-l.r*.8)continue;const on=jl(l);if(on<=0)continue;const pd=l.kedai?1:J.ss(125,85,dd);cand.push([l,on*pd,Math.pow(l.k,.5)*(l.kedai?1.6:1)*on*pd/(7+Math.max(0,dd-l.r*.4)),0])}
  cand.sort((a,b)=>b[2]-a[2]);const amb=cand[NL]?cand[NL][2]:0;
  for(let i=0;i<NL;i++){const c=cand[i];if(!c){U.uLC.value[i].set(0,0,0);U.uLP.value[i].set(0,-999,0,1);continue}const s=c[1]*Math.min(1,(c[2]-amb)/(c[2]*.16+1e-6));U.uLP.value[i].set(...c[0].p,c[0].r);U.uLC.value[i].set(...c[0].c).multiplyScalar(c[0].k*s)}
  R.info.reset();
  // pantulan
  const rk=J.ss(42,24,y);U.uRefOn.value=rk;if(rk>0){cr.copy(cam);const y0=.03;cr.projectionMatrix.copy(cam.projectionMatrix);const m=new THREE.Matrix4().makeScale(1,-1,1).setPosition(0,2*y0,0);cr.matrixAutoUpdate=false;cr.matrixWorld.multiplyMatrices(m,cam.matrixWorld);cr.matrixWorldInverse.copy(cr.matrixWorld).invert();cr.matrixWorldAutoUpdate=false;
   U.uRefOn.value=0;U.uRef.value=null;U.uRes.value.set(w/2,h/2);const hs=[];S.traverse(o=>{if(o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.material.fragmentShader?.includes('vec3 pantul')&&o.visible){hs.push(o);o.visible=false}});kota.G.children[0].visible=false;
   const pm=cr.projectionMatrix.clone();cr.projectionMatrix.elements[1]*=1;R.setRenderTarget(Rf);R.setClearColor(0x020309,1);R.clear();const gl=R.getContext();cr.projectionMatrix=pm;R.render(S,cr);
   hs.forEach(o=>o.visible=true);kota.G.children[0].visible=true;U.uRefOn.value=rk;U.uRef.value=Rf.texture;U.uRes.value.set(w,h)}
  R.setRenderTarget(A);R.setClearColor(0x020309,1);R.clear();R.render(S,cam);
  J.kamera(Math.max(0,t-1/J.FPS),kam2);kam2.near=cam.near;kam2.updateProjectionMatrix();pv.multiplyMatrices(kam2.projectionMatrix,kam2.matrixWorldInverse);
  const iv=new THREE.Matrix4().multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse);
  mBlur.uniforms.t.value=A.texture;mBlur.uniforms.iv.value.copy(iv);mBlur.uniforms.pv.value.copy(pv);pas(mBlur,B);
  let src=B;for(let i=0;i<6;i++){mDn.uniforms.t.value=src.texture;mDn.uniforms.px.value.set(.5/src.width,.5/src.height);mDn.uniforms.th.value=i?0:.62;pas(mDn,bl[i][0]);src=bl[i][0]}
  for(let i=4;i>=0;i--){const lo=i===4?bl[5][0]:bl[i+1][1];mUp.uniforms.t.value=lo.texture;mUp.uniforms.b.value=bl[i][0].texture;mUp.uniforms.px.value.set(1/lo.width,1/lo.height);mUp.uniforms.k.value=.82;pas(mUp,bl[i][1])}
  mAk.uniforms.t.value=B.texture;mAk.uniforms.b.value=bl[0][1].texture;mAk.uniforms.kb.value=.30;mAk.uniforms.awan.value=t<2.3?1:0;mAk.uniforms.cp.value.copy(cp);mAk.uniforms.iv.value.copy(iv);pas(mAk,null);
  return{tri:R.info.render.triangles,calls:R.info.render.calls}
 }}
}
