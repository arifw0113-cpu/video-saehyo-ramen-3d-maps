import * as THREE from 'three';
import {shader,U,PANTUL} from './bahan.js';
import {TX,KED} from './jalur.js';
const rn=s=>{let a=(s*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};
export const acak=rn;
const LEBAR={motorway:16,trunk:14,primary:13,secondary:11,tertiary:8,residential:5,living_street:4.2,unclassified:5,service:3.8,track:3,footway:1.6,path:1.4,pedestrian:3,steps:1.6};
const TINGGI=['footway','path','steps','track','service','pedestrian','living_street','residential','unclassified','tertiary_link','secondary_link','primary_link','motorway_link','tertiary','secondary','primary','trunk','motorway'];
const UTAMA=new Set(['motorway','trunk','primary','secondary','tertiary']);
export function buatKota(d){
 const G=new THREE.Group(),lampu=[];
 // ---- jalan
 const rp=[],ra=[],ri=[];const sel=new Map();
 const taruh=(x,z,k)=>{const q=Math.floor(x/24)+','+Math.floor(z/24);sel.set(q,Math.max(sel.get(q)||0,k))};
 for(const [h,nm,p] of d.R){ if(h==='rail')continue;const w=(LEBAR[h]||6),kelas=UTAMA.has(h)?1:h==='residential'||h==='unclassified'||h==='living_street'?.45:0;
  const y=.02+.004*Math.max(0,TINGGI.indexOf(h));let s=0,b=rp.length/3;const L=kelas===1?34:46;let nx=L*.5,sisi=1;
  for(let i=0;i<p.length;i++){const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)];let dx=c[0]-a[0],dz=c[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
   if(i){const seg=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const ux=(p[i][0]-p[i-1][0])/(seg||1),uz=(p[i][1]-p[i-1][1])/(seg||1);
    if(kelas)for(;nx<s+seg;nx+=L){const f=nx-s,x=p[i-1][0]+ux*f,z=p[i-1][1]+uz*f;taruh(x,z,kelas);
      lampu.push([x-uz*(w/2+.4)*sisi,kelas===1?7.6:5.2,z+ux*(w/2+.4)*sisi,kelas,-(-uz)*sisi,-ux*sisi]);sisi=-sisi}
    s+=seg}
   for(const v of[-1,1]){rp.push(p[i][0]-dz*w/2*v,y,p[i][1]+dx*w/2*v);ra.push(s,v,w,kelas)}
   if(i){const q=b+i*2;ri.push(q-2,q-1,q,q-1,q+1,q)}}}
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(rp,3));rg.setAttribute('aR',new THREE.Float32BufferAttribute(ra,4));rg.setIndex(ri);
 const jalan=new THREE.Mesh(rg,shader({side:THREE.DoubleSide,vs:`attribute vec4 aR;varying vec4 vR;void main(){vR=aR;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);gl_Position.z-=.00002*gl_Position.w*(1.+aR.w);}`,
 fs:PANTUL+`varying vec4 vR;void main(){float dc=length(vP-cameraPosition),dekat=smoothstep(140.,50.,dc);
  float bt=ns(vP.xz*14.)*.5+ns(vP.xz*2.3)*.5;vec3 c=vec3(.052,.052,.056)*(.75+.5*bt);
  float ut=step(.9,vR.w);float x=abs(vR.y)*vR.z*.5;float aa=fwidth(x)+.001;
  float tepi=smoothstep(.09+aa,.09,abs(x-vR.z*.5+.45))*ut*step(9.,vR.z);float ten=smoothstep(.08+aa,.08,x)*ut*step(fract(vR.x/9.),.45);
  float g=(tepi+ten)*(1.-smoothstep(.2,1.5,aa))*(.55+.45*ns(vP.xz*7.));c=mix(c,vec3(.5),g*.8);
  vec3 l=c*cahaya(vP,vec3(0,1,0));float on=nyala(vP.xz);
  float L=ut>.5?34.:46.;float ph=(fract(vR.x/L)-.5)*L;float pool=exp(-ph*ph/70.);
  float jauh=smoothstep(200.,900.,dc);l+=vec3(1.,.60,.26)*(ut>.5?.19:.05*vR.w)*mix(pool,.42,jauh)*(1.-dekat)*on*step(.1,vR.w);
  if(uRefOn>.01&&dc<160.)l=pantul(vP,.9*smoothstep(160.,90.,dc),l);
  float h=bau(vP.xz);l+=ramp(clamp(h*1.15+.06*(ns(vP.xz*.05)-.5),0.,1.))*uAroma*(ut>.5?1.5:.75)*(.25+h);
  float d=length(vP.xz-vec2(1120.,-2300.));l*=mix(.5,1.,smoothstep(0.,300.,uBangun-d));
  gl_FragColor=vec4(kabut(l,vP),1.);}`}));G.add(jalan);jalan.frustumCulled=false;
 // ---- bangunan
 const RL=[];for(const r of d.R)if(r[0]==='rail')for(let i=1;i<r[2].length;i++){const a=r[2][i-1],c=r[2][i];if(Math.min(a[0],c[0])<1600&&Math.max(a[0],c[0])>-900)RL.push([a,c])}
 const dekatRel=q=>{if(q[0]<-900||q[0]>1600||q[1]>400||q[1]<-680)return false;for(const[a,c]of RL){const dx=c[0]-a[0],dz=c[1]-a[1],l=dx*dx+dz*dz||1,u=Math.min(1,Math.max(0,((q[0]-a[0])*dx+(q[1]-a[1])*dz)/l));if(Math.hypot(q[0]-a[0]-dx*u,q[1]-a[1]-dz*u)<5.5)return true}return false};
 const cell=new Map(),C=420;let hit=0;
 for(const b of d.B){let[id,h,a,nm,p]=b;let cx=0,cz=0;for(const q of p){cx+=q[0];cz+=q[1]}cx/=p.length;cz/=p.length;
  if(Math.abs(cx-TX)<27&&cz>-1531&&cz<-1240)continue;               // diganti deretan toko
  if(Math.hypot(cx-KED.p[0],cz-KED.p[2])<13)continue;
  if(cx>1052&&cx<1198&&cz>-1698&&cz<-1538)continue;
  if(cx>1360&&cx<1450&&cz>-625&&cz<-585)continue;
  if(p.some(q=>dekatRel(q))||dekatRel([cx,cz]))continue;
  let lit=0;const X=Math.floor(cx/24),Z=Math.floor(cz/24);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)lit=Math.max(lit,(sel.get((X+i)+','+(Z+j))||0)*(i||j?.6:1));
  const k=Math.floor(cx/C)+','+Math.floor(cz/C);if(!cell.has(k))cell.set(k,{P:[],A:[],B:[],I:[],EP:[],EA:[]});const c=cell.get(k);
  let ar=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];ar+=p[i][0]*q[1]-q[0]*p[i][1]}if(ar<0)p=p.slice().reverse();
  const r=rn(id),seed=r();const v=(x,y,z,u,kind)=>{c.P.push(x,y,z);c.A.push(cx,cz,u,kind);c.B.push(seed,lit);return c.P.length/3-1};
  const e=(a,b)=>{c.EP.push(a[0],a[1],a[2],b[0],b[1],b[2]);c.EA.push(cx,cz,seed,cx,cz,seed)};
  const m=p.length;for(let i=0;i<m;i++){const s=p[i],q=p[(i+1)%m],l=Math.hypot(q[0]-s[0],q[1]-s[1]);
   const o=v(s[0],0,s[1],0,h);v(q[0],0,q[1],l,h);v(q[0],h,q[1],l,h);v(s[0],h,s[1],0,h);c.I.push(o,o+2,o+1,o,o+3,o+2);
   e([s[0],h,s[1]],[q[0],h,q[1]]);e([s[0],0,s[1]],[s[0],h,s[1]])}
  if(m===4&&a<420&&h<9){const l0=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]),l1=Math.hypot(p[2][0]-p[1][0],p[2][1]-p[1][1]);const q=l0>=l1?p:[p[1],p[2],p[3],p[0]];const S=Math.min(l0,l1),Lp=Math.max(l0,l1),t=Math.min(1.8,S*.27)+.2,ins=Math.min(.5,S*.5/Lp)*(r()>.45?1:.02);
   const mx=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];const A=mx(q[0],q[3],.5),B=mx(q[1],q[2],.5),R1=mx(A,B,ins),R2=mx(A,B,1-ins);
   const os=(s)=>{const dx=s[0]-cx,dz=s[1]-cz;return[cx+dx*1.05,cz+dz*1.05]};const Q=q.map(os),i0=Q.map(s=>v(s[0],h-.12,s[1],-1,h)),a1=v(R1[0],h+t,R1[1],-1,h),a2=v(R2[0],h+t,R2[1],-1,h);
   c.I.push(i0[0],a2,i0[1],i0[0],a1,a2,i0[2],a1,i0[3],i0[2],a2,a1,i0[1],a2,i0[2],i0[3],a1,i0[0]);
   e([R1[0],h+t,R1[1]],[R2[0],h+t,R2[1]]);e([Q[0][0],h,Q[0][1]],[R1[0],h+t,R1[1]]);e([Q[3][0],h,Q[3][1]],[R1[0],h+t,R1[1]]);e([Q[1][0],h,Q[1][1]],[R2[0],h+t,R2[1]]);e([Q[2][0],h,Q[2][1]],[R2[0],h+t,R2[1]]);
  }else{const tr=THREE.ShapeUtils.triangulateShape(p.map(s=>new THREE.Vector2(s[0],s[1])),[]);const i0=p.map(s=>v(s[0],h,s[1],-2,h));for(const f of tr)c.I.push(i0[f[0]],i0[f[2]],i0[f[1]])}
  if(r()<.34){const s=p[0];lampu.push([s[0],Math.min(h,3)*.8,s[1],.12+r()*.16,0,0,r()<.72?0:1])}
  hit++}
 const grow=`float d=length(aA.xy-vec2(1120.,-2300.))+80.*fract(aS*7.);float g=smoothstep(0.,1.,(uBangun-d)/420.);`;
 const mB=shader({side:THREE.DoubleSide,vs:`attribute vec4 aA;attribute vec2 aB;varying vec4 vA;varying vec2 vB;varying float vY,vGr;void main(){float aS=aB.x;${grow}vGr=g;vA=aA;vB=aB;vec3 p=position;vY=p.y;p.y*=g;vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fs:`varying vec4 vA;varying vec2 vB;varying float vY,vGr;void main(){if(vGr<.004)discard;vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,cameraPosition-vP)<0.)n=-n;
  float s=vB.x,dc=length(vP-cameraPosition),dekat=smoothstep(140.,50.,dc),on=nyala(vA.xy);vec3 al,em=vec3(0.);
  if(vA.z<-1.5)al=vec3(.16,.16,.17)*(.7+.5*ns(vP.xz*.8));
  else if(vA.z<0.){float gt=dc<90.?.75+.25*sin(vP.y*26.):.88;al=mix(vec3(.26,.10,.06),vec3(.20,.17,.15),step(.6,fract(s*13.)))*gt;}
  else{float k=fract(s*5.);al=k<.35?vec3(.55,.52,.45):k<.55?vec3(.42,.47,.44):k<.72?vec3(.56,.45,.32):k<.86?vec3(.40,.45,.52):vec3(.5,.36,.32);al*=.55+.35*ns(vec2(vA.z,vY)*.9);
   float fl=max(1.,floor(vA.w/3.1)),fy=vY/(vA.w/fl),fx=vA.z/2.9+s;vec2 id=vec2(floor(fx),floor(fy)),f=vec2(fract(fx),fract(fy));float px=fwidth(fx);
   float w=step(.24,f.x)*step(f.x,.76)*step(.33,f.y)*step(f.y,.80);float bz=step(.27,f.x)*step(f.x,.73)*step(.36,f.y)*step(f.y,.77)*step(.03,abs(f.x-.5));float r=h2(id+floor(s*991.)),li=step(.80,r);
   vec3 wc=fract(r*77.)<.7?vec3(1.,.66,.30):vec3(.72,.86,1.);float lod=smoothstep(1.2,.35,px);al=mix(al,vec3(.05,.055,.07),w*lod);em=wc*li*on*(bz*lod*(.55+.9*fract(r*31.)));}
  vec3 c=al*cahaya(vP,n);float wl=vA.z<0.?.10:exp(-vY*.16);c+=al*vec3(1.,.60,.28)*vB.y*wl*.55*on*(1.-dekat);c+=em;
  float h=bau(vA.xy);c+=ramp(h)*uAroma*(vA.z<0.?.09:.14)*(.12+h*h*2.6);
  float dp=uPindai-length(vP.xz-vec2(-60.,120.));c+=vec3(.10,.85,.86)*uPK*(exp(-dp*dp/300.)*.6+.010*step(0.,dp));
  gl_FragColor=vec4(kabut(c,vP),1.);}`});
 const mE=shader({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vs:`attribute vec3 aA;varying float vS,vG,vD;varying vec2 vA;void main(){float aS=aA.z;${grow}vG=g;vA=aA.xy;vS=aS;vD=uBangun-d;vec3 p=position;p.y=p.y*g+.12;vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position.z-=.0004*gl_Position.w*.05;}`,
 fs:`varying float vS,vG,vD;varying vec2 vA;void main(){float dc=length(vP-cameraPosition);float a=smoothstep(-900.,-300.,vD)*(1.-smoothstep(300.,900.,vD))*step(uBangun,9e4);vec3 c=vec3(1.,.36,.13)*a*.50*exp(-max(dc-500.,0.)*.0011);
  float t=terpindai(vA);float dp=uPindai-length(vA-vec2(-60.,120.));c+=vec3(.16,.86,.84)*uPK*t*(.20+1.1*exp(-dp/160.));c*=exp(-dc*.00035);if(c.r+c.g+c.b<.004)discard;gl_FragColor=vec4(c,1.);}`});
 const garis=[];for(const c of cell.values()){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(c.P,3));g.setAttribute('aA',new THREE.Float32BufferAttribute(c.A,4));g.setAttribute('aB',new THREE.Float32BufferAttribute(c.B,2));g.setIndex(c.I);g.computeBoundingSphere();G.add(new THREE.Mesh(g,mB));
  const e=new THREE.BufferGeometry();e.setAttribute('position',new THREE.Float32BufferAttribute(c.EP,3));e.setAttribute('aA',new THREE.Float32BufferAttribute(c.EA,3));e.computeBoundingSphere();const l=new THREE.LineSegments(e,mE);garis.push(l);G.add(l)}
 // ---- tanah
 const tanah=new THREE.Mesh(new THREE.PlaneGeometry(2,2,120,120).rotateX(-Math.PI/2),shader({vs:`void main(){vec2 k=position.xz;vec2 e=sign(k)*45000.*(exp(9.*abs(k))-1.)/8102.;vP=vec3(cameraPosition.x+e.x,0.,cameraPosition.z+e.y);gl_Position=projectionMatrix*viewMatrix*vec4(vP-vec3(0.,max(0.,cameraPosition.y-8.)*.004,0.),1.);}`,
 fs:PANTUL+`void main(){float dc=length(vP-cameraPosition);float g=fbm(vP.xz*.05);vec3 a=mix(vec3(.050,.056,.048),vec3(.085,.075,.062),smoothstep(.35,.65,g));if(dc<120.)a*=.7+.6*ns(vP.xz*5.);
  vec3 c=a*cahaya(vP,vec3(0,1,0));if(uRefOn>.01&&dc<120.)c=pantul(vP,.55*smoothstep(120.,60.,dc),c);
  float h=bau(vP.xz);c+=ramp(h)*uAroma*h*h*.13;float dp=uPindai-length(vP.xz-vec2(-60.,120.));c+=vec3(.08,.75,.78)*uPK*(exp(-dp*dp/160.)*.9+exp(-max(dp,0.)/200.)*.05*step(0.,dp));
  gl_FragColor=vec4(kabut(c,vP),1.);}`}));tanah.renderOrder=-1;tanah.frustumCulled=false;G.add(tanah);
 // ---- air
 const mA=shader({side:THREE.DoubleSide,vs:`void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fs:`void main(){vec3 v=normalize(cameraPosition-vP);float r=ns(vP.xz*.12+uW*.3)*ns(vP.zx*.5-uW*.5);float f=pow(1.-max(v.y,0.),3.);vec3 c=vec3(.006,.012,.020)+vec3(.010,.015,.030)*f+vec3(.9,.55,.25)*.022*smoothstep(.45,.7,r)*nyala(vP.xz);gl_FragColor=vec4(kabut(c,vP),1.);}`});
 const sungai=[];for(const[k,nm,p]of d.A){if(k==='river'){if(/Brantas|Brangkal/.test(nm))sungai.push([p,/Brantas/.test(nm)?105:32])}
  else if(k==='water'&&p.length>3){try{const f=p.slice(0,-1),tr=THREE.ShapeUtils.triangulateShape(f.map(s=>new THREE.Vector2(...s)),[]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(f.flatMap(s=>[s[0],.015,s[1]]),3));g.setIndex(tr.flat());G.add(new THREE.Mesh(g,mA))}catch(e){}}}
 for(const[p,w]of sungai){const P=[],I=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)];let dx=c[0]-a[0],dz=c[1]-a[1];const l=Math.hypot(dx,dz)||1;P.push(q[0]-dz/l*w/2,.012,q[1]+dx/l*w/2,q[0]+dz/l*w/2,.012,q[1]-dx/l*w/2);if(i)I.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);G.add(new THREE.Mesh(g,mA))}
 // ---- titik lampu
 const lp=[],lc=[];for(const l of lampu){lp.push(l[0],l[1],l[2]);const w=l[6]===1?[.7,.85,1]:[1,.62,.28];lc.push(w[0],w[1],w[2],l[3])}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));lg.setAttribute('aC',new THREE.Float32BufferAttribute(lc,4));
 const titik=new THREE.Points(lg,shader({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vs:`attribute vec4 aC;varying vec3 vC;void main(){vP=position;vec4 m=viewMatrix*vec4(position,1.);float d=-m.z;gl_Position=projectionMatrix*m;gl_Position.z-=.0006*gl_Position.w/(1.+d*.02);float k=aC.w;float s=(k>.9?1.35:k>.3?.75:.55)*uRes.y/d;gl_PointSize=clamp(s,uRes.y/1080.*(k>.9?2.6:1.9),uRes.y*.05);
   float b=k>.9?3.2:k>.3?1.25:k*4.;float dd=length(position.xz-vec2(1120.,-2300.));b*=smoothstep(0.,500.,uBangun-dd);b*=nyala(position.xz)*exp(-d*.00022)*mix(1.,.35,uAroma)*(1.-.35*uPK);if(k<.3)b*=smoothstep(25.,90.,d);vC=aC.rgb*b;}`,
  fs:`varying vec3 vC;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*3.8)-.02;if(a<=0.)discard;gl_FragColor=vec4(vC*a,1.);}`}));titik.frustumCulled=false;G.add(titik);
 // ---- langit + gunung
 const langit=new THREE.Mesh(new THREE.SphereGeometry(50000,48,32),shader({side:THREE.BackSide,depthWrite:false,vs:`void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
 fs:`void main(){vec3 d=normalize(vP);float y=max(d.y,0.);vec3 c=mix(uFog*1.12,vec3(.0040,.0065,.019),pow(smoothstep(0.,.5,y),.6));vec2 q=d.xz/(y+.12);float cl=smoothstep(.42,.72,fbm(q*1.15+uW*.004));c=mix(c,vec3(.016,.020,.036),cl*.7*smoothstep(.02,.14,y));
  vec2 g=d.xz/(1.+y)*230.;vec2 i=floor(g);float s=h2(i);float st=smoothstep(.30,.0,length(fract(g)-.5))*step(.991,s)*.6;c+=st*vec3(.5,.58,.8)*(1.-cl)*smoothstep(.06,.3,y);c+=vec3(.020,.012,.005)*exp(-y*14.)*step(1000.,uMati);if(d.y<0.)c=uFog;gl_FragColor=vec4(c,1.);}`}));langit.renderOrder=-3;langit.frustumCulled=false;G.add(langit);
 const mg=shader({side:THREE.DoubleSide,vs:`varying float vH;void main(){vP=position;vH=position.y;vec4 m=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;}`,fs:`varying float vH;void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));if(n.y<0.)n=-n;float s=dot(n,normalize(vec3(-.6,.5,.2)))*.5+.5;vec3 c=mix(uFog*1.1,mix(vec3(.006,.008,.017),vec3(.021,.027,.049),s),smoothstep(0.,1700.,vH));gl_FragColor=vec4(c,1.);}`});
 for(const[x,z,h,r]of[[17000,28000,3156,9000],[19500,31500,3339,9500],[21600,15000,1653,4200],[24500,24000,1900,8000],[8000,34000,1300,9000]]){const g=new THREE.PlaneGeometry(2*r,2*r,72,72).rotateX(-Math.PI/2),a=g.attributes.position,f=rn(x);const ph=f()*9;for(let i=0;i<a.count;i++){const X=a.getX(i),Z=a.getZ(i),q=Math.hypot(X,Z)/r,an=Math.atan2(Z,X);let y=h*Math.pow(Math.max(0,1-q),1.75)*1.08;y*=1+.10*Math.sin(an*9+ph+q*5)*q+.06*Math.sin(an*23+ph)*q;if(q<.045)y-=h*.02;a.setY(i,y-30)}g.translate(x,0,z);const m=new THREE.Mesh(g,mg);m.renderOrder=-2;G.add(m)}
 return{G,lampu,garis,jumlah:hit};
}
