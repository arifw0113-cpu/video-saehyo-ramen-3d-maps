import * as THREE from 'three';
import {Tukang,kanvas,gambar,pohon,motor} from './tukang.js';
import {GEROBAK,TOKO,TX,TD} from './jalur.js';
import {shader,PANTUL,matGambar} from './bahan.js';
import {acak} from './kota.js';
const F=(g,s,px,fam)=>{g.font=`${px}px ${fam||'Anton'}`;g.textAlign='center';g.textBaseline='middle'};
const papan=(s,bg,fg,w=512,h=128,fam)=>kanvas(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=fg;g.lineWidth=5;g.strokeRect(9,9,w-18,h-18);let p=h*.62;F(g,s,p,fam);while(g.measureText(s).width>w*.86){p-=2;F(g,s,p,fam)}g.fillStyle=fg;g.fillText(s,w/2,h*.54)});
export const lantaiBasah=(w,d,x,z,ry,y,ubin,warna='vec3(.13,.125,.12)')=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),shader({vs:`void main(){vUv=position.xz;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fs:PANTUL+`void main(){float dc=length(vP-cameraPosition);vec2 q=vUv/${ubin.toFixed(2)};vec2 f=abs(fract(q)-.5);float px=max(fwidth(q.x),fwidth(q.y));float nat=smoothstep(.485-px,.485,max(f.x,f.y))*(1.-smoothstep(.1,.5,px));vec3 a=${warna}*(.7+.35*h2(floor(q))*(1.-smoothstep(.2,.9,px))+.35*ns(vP.xz*4.));a*=1.-.5*nat;
 vec3 c=a*cahaya(vP,vec3(0,1,0));if(uRefOn>.01&&dc<150.)c=pantul(vP,.85*smoothstep(150.,70.,dc),c);
 float h=bau(vP.xz);c+=ramp(h)*uAroma*h*h*.3;float dp=uPindai-length(vP.xz-vec2(-60.,120.));c+=vec3(.08,.75,.78)*uPK*exp(-dp*dp/700.);gl_FragColor=vec4(kabut(c,vP),1.);}`}));m.position.set(x,y,z);m.rotation.y=ry||0;return m};
export function tiang(t,x,z,h=6.5,dx=0,dz=0,col=[1,.66,.34]){t.cyl(x,h/2,z,.07,h,'#2b2f33',{r2:.05,seg:8});t.batang([x,h,z],[x+dx,h+.25,z+dz],.035,'#2b2f33');t.box(x+dx,h+.2,z+dz,.5,.09,.24,'#444');t.box(x+dx,h+.14,z+dz,.42,.04,.2,'#ffd9a0',{glow:9})}
export function gerobak(G,L,x,z,ry,nama,warna){const t=new Tukang();t.dasar=t.mat(x,0,z,ry);
 t.box(0,.72,0,1.7,.62,.78,warna);t.box(0,1.05,0,1.8,.05,.88,'#c9c3b4');t.box(0,.72,.4,1.45,.4,.02,'#efe7d2');
 for(const a of[-.84,.84])for(const b of[-.38,.38])t.box(a,1.55,b,.05,1.05,.05,'#d9d2bf');
 t.box(0,2.12,0,2.1,.07,1.25,warna,{rx:.06});t.box(0,2.2,0,1.2,.1,.6,warna);
 t.box(0,1.62,-.38,1.62,.03,.03,'#ddd');t.box(0,1.36,-.36,1.6,.5,.03,'#e9dfc6',{glow:.12});
 for(let i=0;i<4;i++)t.cyl(-.6+i*.24,1.17,-.12+(i%2)*.16,.075,.2,['#c7392b','#e0a52a','#3d8f52','#ddd'][i]);t.cyl(.45,1.2,0,.24,.26,'#b9bcc0',{seg:18});t.cyl(.45,1.34,0,.25,.02,'#8f9397',{seg:18});
 for(const s of[-1,1]){t.torus(.45,.36,s*.46,.32,.035,'#15161a');for(let i=0;i<4;i++)t.box(.45,.36,s*.46,.02,.62,.02,'#888',{rz:i*.785})}
 t.box(-.7,.2,.3,.05,.4,.05,'#444');t.box(-1.15,.95,0,.6,.05,.05,'#6b4a2a');
 t.bola(0,1.92,.1,.055,'#fff0cf',{glow:14});t.cyl(0,2.02,.1,.01,.14,'#222');
 for(let i=0;i<3;i++){const a=i*2.1+.7,r=1.6;t.cyl(Math.cos(a)*r,.42,Math.sin(a)*r+.5,.15,.04,['#c22f2a','#2563b0','#c22f2a'][i]);for(let k=0;k<4;k++)t.box(Math.cos(a)*r+(k<2?-.1:.1),.21,Math.sin(a)*r+.5+(k%2?-.1:.1),.03,.42,.03,['#c22f2a','#2563b0','#c22f2a'][i])}
 G.add(t.mesh());const p=gambar(papan(nama,'#f3ead2',warna),1.9,.42,0,1.98,.66,0,.36);const g=new THREE.Group();g.add(p);const q=p.clone();q.position.z=-.66;q.rotation.y=Math.PI;g.add(q);g.position.set(x,0,z);g.rotation.y=ry;G.add(g);
 L.push({p:[x,1.85,z],c:[1,.74,.42],k:5.5,r:11})}
// neon kereta hias kecil di kejauhan alun-alun
export function buatTempat(d){
 const G=new THREE.Group(),L=[]; // L: lampu titik nyata {p,c,k,r}
 // ===== ALUN-ALUN
 const A=new THREE.Group(),cx=1122,cz=-1632;A.add(lantaiBasah(144,158,1124.5,-1617,0,.115,1.2));
 let t=new Tukang();t.cyl(cx,.35,cz,9,.5,'#d9d4c6',{seg:48});t.cyl(cx,.62,cz,9.2,.08,'#efeadb',{seg:48});t.cyl(cx,.66,cz,8.4,.04,'#1d3a1f',{seg:48});
 t.cyl(cx,1.3,cz,2.4,1.3,'#cfc9b9',{seg:8});t.cyl(cx,2.2,cz,1.7,.6,'#e6e1d2',{seg:8});t.cyl(cx,6,cz,.62,7.2,'#e6e1d2',{r2:.3,seg:8});t.bola(cx,9.9,cz,.55,'#d8a83a',{glow:.6});
 for(let i=0;i<10;i++){const a=i*.628;t.cyl(cx+Math.cos(a)*8.8,.95,cz+Math.sin(a)*8.8,.12,.6,'#efeadb');t.bola(cx+Math.cos(a)*8.8,1.35,cz+Math.sin(a)*8.8,.16,'#fff0d0',{glow:3})}
 L.push({p:[cx-4,2.5,cz-7],c:[1,.85,.6],k:14,r:16},{p:[cx-7,2.5,cz+4],c:[1,.85,.6],k:14,r:16});
 for(const[x,z]of[[1074,-1684],[1074,-1642],[1074,-1600],[1086,-1690],[1112,-1700],[1112,-1546],[1150,-1690],[1168,-1640],[1160,-1580],[1086.5,-1658],[1108,-1600],[1130,-1700]]){tiang(t,x,z,7,(cx-x)*.02,(cz-z)*.02);L.push({p:[x,7,z],c:[1,.72,.42],k:42,r:36})}
 const t2=new Tukang(),ph=[];for(let i=0;i<13;i++){ph.push([1068,-1692+i*12,6.5+(i*7%3),3.1+(i%3)*.4]);if(i%2)ph.push([1180,-1692+i*12,7,3.4])}ph.push([1116,-1638,5,2.2],[1128,-1627,5,2.2],[1126,-1638.5,4.6,2],[1140,-1660,8,4],[1145,-1604,8,4],[1086,-1671,6,2.6],[1086,-1645,6.4,2.8],[1086,-1617,6,2.6],[1109,-1662,5.6,2.4],[1109,-1620,5.6,2.4]);
 A.add(t.mesh(),pohon(ph));for(const[x,z,ry,n,w]of GEROBAK)gerobak(A,L,x,z,ry,n,w);
 for(let z=-1684;z<-1603;z+=7.2){const e=[];for(let i=0;i<=12;i++){const f=i/12,x=1090+f*14.4,y=4.3-1.1*Math.sin(Math.PI*f);if(i)t2.batang(e[i-1],[x,y,z],.008,'#111');e.push([x,y,z]);if(i&&i<12)t2.bola(x,y-.09,z,.06,'#ffdf9f',{glow:9,seg:8,seg2:6})}for(const x of[1090,1104.4])t2.cyl(x,2.2,z,.035,4.4,'#333',{seg:6});L.push({p:[1097.2,3.1,z],c:[1,.74,.42],k:7,r:13})}A.add(t2.mesh());
 const mt=[];const u=new Tukang();for(let i=0;i<9;i++)mt.push(u.mat(1072.5,.12,-1690+i*1.05,Math.PI+.2+(i%3)*.05),u.mat(1131+i*.95,.12,-1541,Math.PI/2+.1));A.add(motor('#23262d','#7a1c1c').inst(mt));
 // kubah + menara masjid di barat alun-alun
 const mj=new Tukang();mj.cyl(975,9,-1640,9,3,'#d8dccf',{seg:24});mj.add(new THREE.SphereGeometry(9,32,16,0,6.3,0,1.6),mj.mat(975,10.5,-1640,0,0,0,1,1.05,1),'#2f7d57',.16);mj.cyl(975,21,-1640,.15,3,'#e4c25a',{glow:.5});for(const z of[-1668,-1612]){mj.cyl(990,13,z,1.7,26,'#e4e2d4',{r2:1.3,seg:10,glow:.10});mj.cyl(990,20,z,2.3,.6,'#cfd6c8',{glow:.25});mj.cyl(990,28,z,1.4,4,'#2f7d57',{r2:.05,glow:.25})}A.add(mj.mesh());G.add(A);
 // ===== JALAN MOJOPAHIT
 const J=new THREE.Group();const b=new Tukang();J.add(lantaiBasah(3.6,292,TX-TD+1.5,-1386,0,.17,.6,'vec3(.19,.165,.145)'),lantaiBasah(3.6,292,TX+TD-1.5,-1386,0,.17,.6,'vec3(.19,.165,.145)'));
 for(const s of[-1,1])b.box(TX+s*(TD-3.35),.09,-1386,.16,.17,292,'#9a978f');
 const tr=acak(5),inT=[0,1,2,3].map(i=>kanvas(512,384,(g,w,h)=>{const r=acak(40+i);const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,i==1?'#e9f0ff':'#fff0cf');q.addColorStop(1,i==1?'#8fa3bd':'#b98a4e');g.fillStyle=q;g.fillRect(0,0,w,h);
   if(i<2){for(let y=40;y<h-40;y+=62){g.fillStyle='rgba(60,40,25,.8)';g.fillRect(14,y+46,w-28,7);let x=18;while(x<w-34){const a=8+r()*17,c=20+r()*24;g.fillStyle=`hsl(${r()*360},${45+r()*40}%,${30+r()*40}%)`;g.fillRect(x,y+46-c,a,c);x+=a+2+r()*4}}}
   else{g.fillStyle='#8c5a30';g.fillRect(0,h*.62,w,h*.4);for(let k=0;k<3;k++){g.fillStyle='#5a371c';g.fillRect(40+k*160,h*.66,110,12);g.fillRect(48+k*160,h*.66,8,90);g.fillRect(134+k*160,h*.66,8,90)}g.fillStyle=i==2?'#b5342a':'#2c6e57';g.fillRect(60,46,w-120,70);g.fillStyle='#fff3d6';for(let k=0;k<4;k++){g.fillRect(84,58+k*13,120+r()*60,5);g.fillRect(330,58+k*13,60,5)}for(let k=0;k<7;k++){g.fillStyle='#fffbe8';g.beginPath();g.arc(40+k*72,24,9,0,7);g.fill()}}}));
 const rol=kanvas(256,256,(g,w,h)=>{g.fillStyle='#6d7175';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=11){g.fillStyle='#8a8f94';g.fillRect(0,y,w,5);g.fillStyle='#474a4e';g.fillRect(0,y+9,w,2)}});
 const mIn=inT.map(x=>matGambar(x,.62)),mRol=matGambar(rol,0);const pal=[['#b3231d','#fff4dc'],['#f0b51e','#7a1410'],['#17457f','#ffffff'],['#f5efe0','#b3231d'],['#1d6b46','#fff4dc'],['#24262b','#ffcf5a']];const wl=['#c9b48c','#b9beb6','#cfc8b8','#a8b7bd','#c79f7c','#b7ad95'];
 TOKO.forEach((k,i)=>{const s=k.sisi,fx=TX+s*TD,H=3.9+(k.lt-1)*3.3,col=wl[Math.floor(k.s*6)],ry=s<0?Math.PI/2:-Math.PI/2,o=(dx)=>fx+s*dx; // dx ke dalam
  b.box(o(6.2),H/2+1.95,k.z,11.6,H-3.9,k.w-.05,col);b.box(o(6.6),1.95,k.z,10,3.9,k.w-.05,'#6f675a');b.box(o(1),3.85,k.z,2.4,.22,k.w-.05,col);
  for(const e of[-1,1])b.box(o(.25),1.95,k.z+e*(k.w/2-.2),.42,3.9,.38,col);b.box(o(.3),H+.25,k.z,.3,.5,k.w,col);
  for(let l=1;l<k.lt;l++)for(let c=0;c<3;c++){const z=k.z+(c-1)*k.w*.29,on=((i*7+l*3+c*5)%5)===0;b.box(o(.36),3.9+(l-1)*3.3+1.75,z,.08,1.7,k.w*.18,on?'#ffd08a':'#22272e',{glow:on?.9:0});b.box(o(.33),3.9+(l-1)*3.3+.86,z,.24,.1,k.w*.21,'#ded7c6');b.box(o(.3),3.9+(l-1)*3.3+1.75,z,.06,1.7,.05,'#ded7c6')}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(k.w-.8,3.1),k.buka?mIn[MK(k.nama)?2+i%2:i%2]:mRol);m.position.set(o(1.55),1.72,k.z);m.rotation.y=ry;J.add(m);
  const[bg,fg]=pal[i%6],sg=gambar(papan(k.nama,bg,fg,512,112),k.w-.7,(k.w-.7)*.2,o(-.24),3.45,k.z,ry,k.buka?.8:.12);J.add(sg);
  b.box(o(-.75),2.95,k.z,1.7,.07,k.w-.3,bg,{rz:s*.2});
  if(k.buka){b.box(o(.7),3.62,k.z,.1,.05,k.w*.6,'#fff2d8',{glow:9});L.push({p:[o(-.7),2.75,k.z],c:i%3?[1,.80,.55]:[.85,.92,1],k:8,r:12})}
  if(i%3===0){const v=k.nama.length<9?k.nama.replace(/ /g,''):'BUKA',y=5.6,h=Math.min(3.6,v.length*.62);const vt=kanvas(96,v.length*96,(g,w,hh)=>{g.fillStyle=bg;g.fillRect(0,0,w,hh);g.fillStyle=fg;F(g,'',74);[...v].forEach((c,j)=>g.fillText(c,48,j*96+52))});for(const e of[0,Math.PI]){const q=gambar(vt,.68,h,o(-.85),y,k.z+(e?-.08:.08),e,1.1);J.add(q)}b.box(o(-.85),y,k.z,.78,h+.1,.12,'#222');b.box(o(-.3),y+h*.3,k.z,.6,.05,.05,'#333')}
 });
 for(let i=0;i<13;i++)for(const s of[-1,1]){const z=-1521+i*23+(s>0?11:0),x=TX+s*(TD-3);t=b;b.cyl(x,2.1,z,.075,4.2,'#17191c',{r2:.05});b.cyl(x,.3,z,.16,.6,'#17191c');for(const e of[-1,1]){b.box(x,4.1,z+e*.22,.05,.05,.5,'#17191c');b.bola(x,4.2,z+e*.45,.17,'#ffe9bf',{glow:5})}b.bola(x,4.5,z,.19,'#ffe9bf',{glow:5});L.push({p:[x,4.3,z],c:[1,.75,.45],k:17,r:19})}
 const ps=[];for(let i=0;i<8;i++){ps.push([TX-TD+2.7,-1508+i*34,5.2,1.9],[TX+TD-2.7,-1492+i*34,5.2,1.9])}J.add(pohon(ps));
 const mj2=[];for(let i=0;i<26;i++){const s=i%2?1:-1,z=-1512+i*9.6;for(let j=0;j<2+i%3;j++)mj2.push(b.mat(TX+s*(TD-4.3),.03,z+j*.8,s>0?Math.PI*.12:Math.PI*.88))}J.add(motor('#1b2027','#22252b').inst(mj2.filter((_,i)=>i%2)),motor('#7d1a1a',null).inst(mj2.filter((_,i)=>!(i%2))));
 J.add(b.mesh());G.add(J);
 // ===== REL + STASIUN
 const S=new THREE.Group(),r=new Tukang();const bal=[];for(const[h,,p]of d.R){if(h!=='rail')continue;for(let i=1;i<p.length;i++){const a=p[i-1],c=p[i],dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz),ang=-Math.atan2(dz,dx),mx=(a[0]+c[0])/2,mz=(a[1]+c[1])/2;if(mx<-900||mx>2300||l<.2)continue;
   r.box(mx,.10,mz,l+.3,.16,3.1,'#4a4642',{ry:ang});for(const e of[-.53,.53])r.box(mx-dz/l*e,.27,mz+dx/l*e,l+.05,.13,.07,'#9a9ea6',{ry:ang});if(mx>500&&mx<1470||mx>-150&&mx<500)for(let q=.4;q<l;q+=mx>1180?.7:1.4)bal.push(r.mat(a[0]+dx*q/l,.19,a[1]+dz*q/l,ang,0,0,.24,.09,2))}}
 S.add(new Tukang().box(0,0,0,1,1,1,'#6a6157').inst(bal));
 S.add(lantaiBasah(112,3.4,1334,-597.9,0,1.02,.5,'vec3(.22,.21,.19)'));r.box(1334,.5,-597.9,112,1.0,3.4,'#8d897f');for(const e of[-1.6,1.6])r.box(1334,1.03,-597.9+e,112,.02,.18,'#e8c02c');
 for(let i=0;i<13;i++){const x=1282+i*8.6;for(const e of[-1.3]){r.box(x,2.6,-597.9,.2,3.2,.2,'#2f5f8f')}r.box(x,4.2,-597.9,.16,.18,6,'#2f5f8f');r.box(x,3.98,-598.6,2.6,.05,.12,'#eef5ff',{glow:8});if(i%2===0)L.push({p:[x,3.8,-598.6],c:[.86,.93,1],k:9,r:15});if(i%2)r.box(x+3,1.45,-597.5,1.8,.08,.42,'#b5712f'),r.box(x+3,1.24,-597.5,1.5,.4,.08,'#444')}
 for(let i=0;i<8;i++){const x=1272+i*18;r.cyl(x,3.2,-611.5,.07,6.4,'#3a3f45',{seg:8});r.box(x,6.4,-611,.5,.1,.9,'#ffe2b0',{glow:7});L.push({p:[x,5.6,-609.5],c:[1,.80,.52],k:16,r:19})}r.box(1335,1.0,-613,150,2.0,.18,'#6d6a62');r.box(1334,4.4,-598.2,112,.12,4.6,'#c5ccd2');r.box(1334,4.55,-597.9,112,.2,.5,'#8e979f');
 const st=kanvas(1024,192,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#14407c';g.fillRect(0,h-34,w,34);g.fillStyle='#14233f';F(g,'',104,'Anton');g.fillText('MOJOKERTO',w/2,82)});
 for(const x of[1372,1322]){S.add(gambar(st,4.2,.8,x,3.4,-598.1,Math.PI/2,.42),gambar(st,4.2,.8,x-.1,3.4,-598.1,-Math.PI/2,.9))}
 for(const x of[1420,1290,1240,1170,1080,990,900]){tiang(r,x,-612,9,0,2);L.push({p:[x,9,-610],c:[.9,.95,1],k:60,r:40})}
 r.box(1410,2.5,-608.6,.12,5,.12,'#333');r.box(1410,4.6,-608.6,.35,.9,.3,'#111');r.bola(1410.2,4.8,-608.6,.12,'#2dff6a',{glow:9});
 S.add(r.mesh());G.add(S);
 return{G,L,A,J,S};
}
const MK=n=>['BAKSO','SOTO AYAM','KOPI','MIE AYAM','NASI PADANG','SATE','ROTI','BUBUR AYAM','GEPREK'].includes(n);
// ===== kereta: 6 gerbong mengikuti rel utara ke barat
const REL=[[1500,-602.5],[1393.6,-601.5],[1314.5,-604],[1278.2,-605.2],[1192.9,-607.1],[1000,-607.4],[840.9,-606.9],[780.3,-600.9],[757.7,-597.9],[620,-567],[480,-527],[399.1,-503.2],[270,-443.8],[247.6,-432],[-107.4,-215.7],[-700,150],[-1261,492]].map(p=>new THREE.Vector3(p[0],0,p[1]));
const cu=new THREE.CatmullRomCurve3(REL,false,'centripetal');cu.arcLengthDivisions=1500;const PJ=cu.getLength();
export const diRel=s=>{const u=Math.min(1,Math.max(0,s/PJ));return[cu.getPointAt(u),cu.getTangentAt(u)]};
export function buatKereta(L){const g=new THREE.Group(),n=6,gb=[];for(let i=0;i<n;i++){const t=new Tukang();t.box(0,2.45,0,19.4,2.3,2.9,'#d9dde0');t.box(0,3.75,0,19.2,.4,2.6,'#8f979d');t.box(0,1.45,0,19.4,.34,2.94,'#c6362c');t.box(0,1.05,0,19,.5,2.6,'#22262a');
  for(const s of[-1,1])for(let k=0;k<8;k++)t.box(-7.6+k*2.17,2.75,s*1.462,1.5,.85,.03,'#ffe3b0',{glow:1.25});for(const x of[-6.6,6.6])for(const e of[-.9,.9])for(const s of[-.55,.55])t.cyl(x+e,.72,s,.42,.12,'#26282b',{rx:Math.PI/2,seg:14});
  if(i===n-1){t.box(9.72,2.6,0,.04,1.9,.9,'#3a4046');t.box(9.75,2.9,0,.04,.7,.6,'#ffe3b0',{glow:1});for(const s of[-1.1,1.1])t.cyl(9.76,1.75,s,.13,.05,'#ff2a1a',{rz:Math.PI/2,glow:9});t.cyl(9.76,3.6,0,.1,.05,'#ff2a1a',{rz:Math.PI/2,glow:9})}
  if(i===0){t.box(-9.75,2.9,0,.05,.8,2,'#11161b');for(const s of[-.9,.9])t.cyl(-9.77,1.8,s,.16,.05,'#fff6dd',{rz:Math.PI/2,glow:14})}
  const m=t.mesh();gb.push(m);g.add(m)}
 const ekor={p:[0,0,0],c:[1,.16,.08],k:7,r:14};L.push(ekor);
 const s0=272; // panjang rel dari ujung timur: ekor di peron saat t=27
 return{g,set(w,t){const q=Math.max(0,t-28.4),s=s0+Math.min(q*q*3.4,q*34);gb.forEach((m,i)=>{const[p,d]=diRel(s-i*20+0);m.position.copy(p);m.rotation.y=Math.atan2(d.z,-d.x)});const[p,d]=diRel(s-n*20+9);ekor.p[0]=p.x-d.x*1.5;ekor.p[1]=1.8;ekor.p[2]=p.z-d.z*1.5;}}}
