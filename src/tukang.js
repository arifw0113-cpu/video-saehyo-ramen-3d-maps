import * as THREE from 'three';
import {matBenda,matGambar} from './bahan.js';
const T=new THREE.Color();const MB={m:null};export const mBenda=()=>MB.m||(MB.m=matBenda());
export class Tukang{constructor(){this.p=[];this.n=[];this.c=[];this.g=[];this.dasar=new THREE.Matrix4()}
 add(geo,m,col,glow=0){const g=geo.index?geo.toNonIndexed():geo;const M=this.dasar.clone().multiply(m),N=new THREE.Matrix3().getNormalMatrix(M),a=g.attributes.position,b=g.attributes.normal,v=new THREE.Vector3();T.set(col);
  for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(M);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(b,i).applyMatrix3(N).normalize();this.n.push(v.x,v.y,v.z);this.c.push(T.r,T.g,T.b);this.g.push(glow)}return this}
 mat(x,y,z,ry=0,rx=0,rz=0,sx=1,sy=1,sz=1){return new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(sx,sy,sz))}
 box(x,y,z,w,h,d,col,o={}){return this.add(KOTAK,this.mat(x,y,z,o.ry,o.rx,o.rz,w,h,d),col,o.glow)}       // y = tengah
 cyl(x,y,z,r,h,col,o={}){return this.add(new THREE.CylinderGeometry(o.r2??r,r,h,o.seg||12,1,!!o.buka),this.mat(x,y,z,o.ry,o.rx,o.rz),col,o.glow)}
 bola(x,y,z,r,col,o={}){return this.add(new THREE.SphereGeometry(r,o.seg||14,o.seg2||10),this.mat(x,y,z,o.ry,o.rx,o.rz,o.sx||1,o.sy||1,o.sz||1),col,o.glow)}
 torus(x,y,z,r,t,col,o={}){return this.add(new THREE.TorusGeometry(r,t,8,o.seg||22),this.mat(x,y,z,o.ry,o.rx,o.rz),col,o.glow)}
 batang(a,b,r,col,o={}){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B),m=new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),B.sub(A).normalize()),new THREE.Vector3(1,1,1));return this.add(new THREE.CylinderGeometry(r,r,L,o.seg||7),m,col,o.glow)}
 geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('glow',new THREE.Float32BufferAttribute(this.g,1));g.computeBoundingSphere();return g}
 mesh(){return new THREE.Mesh(this.geo(),mBenda())}
 inst(ms){const m=new THREE.InstancedMesh(this.geo(),mBenda(),ms.length);ms.forEach((q,i)=>m.setMatrixAt(i,q));m.computeBoundingSphere();return m}}
const KOTAK=new THREE.BoxGeometry(1,1,1);
export function kanvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;return t}
export function gambar(tex,w,h,x,y,z,ry,pancar,o){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),matGambar(tex,pancar,o));m.position.set(x,y,z);m.rotation.set(0,ry||0,0);return m}
export const muat=u=>new Promise((ok,no)=>new THREE.TextureLoader().load(u,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;ok(t)},0,no));
// skuter matik; menghadap +x, roda di y=0
export function motor(warna='#15161a',helm='#111'){const t=new Tukang(),k='#0b0b0d',a='#777a80';
 for(const x of[-.62,.64]){t.torus(x,.27,0,.215,.062,k);t.cyl(x,.27,0,.15,.05,a,{rx:Math.PI/2,seg:16})}
 t.add(new THREE.CapsuleGeometry(.17,.55,6,12),t.mat(-.42,.62,0,0,0,Math.PI/2+.12,1,1,.85),warna);   // buritan
 t.add(new THREE.CapsuleGeometry(.12,.52,6,12),t.mat(-.36,.79,0,0,0,Math.PI/2+.06,.55,1,1.15),'#1b1b1e'); // jok
 t.box(.02,.34,0,.52,.09,.30,'#1a1a1c');t.box(-.3,.42,0,.5,.2,.24,k);
 t.add(new THREE.CapsuleGeometry(.13,.42,6,12),t.mat(.40,.68,0,0,0,.42,.62,1,1.35),warna);             // tameng
 t.batang([.62,.3,.09],[.44,.92,.05],.022,a);t.batang([.62,.3,-.09],[.44,.92,-.05],.022,a);
 t.add(new THREE.CapsuleGeometry(.08,.16,5,10),t.mat(.42,.99,0,0,Math.PI/2,0),warna);t.batang([.36,1.02,-.33],[.36,1.02,.33],.016,k);
 for(const s of[-1,1]){t.batang([.36,1.03,s*.22],[.38,1.22,s*.3],.007,k);t.bola(.38,1.24,s*.31,.055,'#22252a',{sx:.35,sy:.7})}
 t.bola(.54,.9,0,.075,'#e8eef5',{sx:.5});t.box(-.80,.66,0,.05,.07,.2,'#c01818',{glow:.5});t.add(new THREE.TorusGeometry(.3,.035,6,14,Math.PI*.8),t.mat(.64,.27,0,0,0,.35),warna);
 t.box(.62,.6,0,.02,.1,.2,'#ddd');if(helm){t.bola(-.36,1.0,0,.155,helm,{sx:1.08});t.box(-.24,1.0,0,.1,.09,.2,'#0a0d12')}
 t.batang([-.2,.2,.12],[-.3,0,.26],.014,a);t.batang([-.75,.32,-.14],[-.28,.27,-.14],.045,'#3a3b3f');return t}
// pohon: batang + ribuan kartu daun
let DAUN;export function daunTex(){return DAUN||(DAUN=kanvas(128,128,(g)=>{g.clearRect(0,0,128,128);let s=5;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const x=14+R()*100,y=14+R()*100,a=R()*6.3;g.save();g.translate(x,y);g.rotate(a);const l=70+R()*60;g.fillStyle=`rgb(${l*.60|0},${l*.80|0},${l*.40|0})`;g.beginPath();g.ellipse(0,0,13,5.2,0,0,7);g.fill();g.restore()}}))}
export function pohon(list){const t=new Tukang(),P=[],Nn=[],Uv=[];let s=11;const R=()=>(s=(s*16807)%2147483647)/2147483647;
 for(const[x,z,h,r]of list){t.cyl(x,h*.3,z,h*.045,h*.6,'#4a3a2b',{r2:h*.025,seg:8});for(let k=0;k<5;k++){const a=k*1.26+R();t.batang([x,h*.48,z],[x+Math.cos(a)*r*.6,h*.75+R()*.6,z+Math.sin(a)*r*.6],h*.012,'#4a3a2b')}
  const q=Math.round(150*r/2);for(let i=0;i<q;i++){const u=R()*2-1,a=R()*6.283,k=Math.sqrt(1-u*u),rr=r*(.62+.42*R())*(.86+.14*Math.sin(a*3+x)),n=new THREE.Vector3(Math.cos(a)*k,u,Math.sin(a)*k),c=new THREE.Vector3(x+n.x*rr,h*.80+n.y*rr*.62,z+n.z*rr);
   const e=new THREE.Euler(R()*3,R()*6.3,R()*3),X=new THREE.Vector3(1,0,0).applyEuler(e),Y=new THREE.Vector3(0,1,0).applyEuler(e),w=.42+R()*.38,V=(i,j)=>c.clone().addScaledVector(X,i*w).addScaledVector(Y,j*w);
   for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){const v=V(i,j);P.push(v.x,v.y,v.z);Nn.push(n.x,n.y+.2,n.z);Uv.push(i*.5+.5,j*.5+.5)}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(Uv,2));g.computeBoundingSphere();const G=new THREE.Group();G.add(t.mesh(),new THREE.Mesh(g,matGambar(daunTex(),0)));return G}
