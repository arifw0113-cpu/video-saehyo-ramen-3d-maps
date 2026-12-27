import * as THREE from 'three';
import {FBXLoader} from 'three/examples/jsm/loaders/FBXLoader.js';
import * as SK from 'three/examples/jsm/utils/SkeletonUtils.js';
import {matOrang} from './bahan.js';
import {TX,TD,lokal,KED,TOKO} from './jalur.js';
import {acak} from './kota.js';
const PX='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const AV={Female_Adult_01:'f001',Female_Adult_06:'f202',Female_Adult_12:'f012',Female_Child_02:'cf011',Male_Adult_01:'m002',Male_Adult_06:'m011',Male_Adult_08:'m014',Male_Adult_10:'',Male_Adult_16:'',Male_Child_01:'',Chef_Female_01:'f110'};
export async function muatOrang(url,daftar){const M=new THREE.LoadingManager();M.setURLModifier(u=>/\.(tga|png|jpg|bmp|tif)$/i.test(u)?PX:u);M.addHandler(/\.tga$/i,new THREE.TextureLoader(M));
 const L=new FBXLoader(M),TL=new THREE.TextureLoader(),av={},an={};
 await Promise.all([...Object.keys(AV).map(async k=>{const o=await L.loadAsync(url(`orang/${k}/a.fbx`));const fs=daftar[k];const tex={};for(const f of fs){const t=await TL.loadAsync(url(`orang/${k}/${f}`));t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;tex[/opacity/.test(f)?'opacity':/head/.test(f)?'head':'body']=t}
   o.traverse(m=>{if(m.isMesh){const g=s=>{const n=s.name.toLowerCase();return matOrang(/opac|hair/.test(n)?(tex.opacity||tex.head):/head|face/.test(n)?tex.head:tex.body||tex.head)};m.material=Array.isArray(m.material)?m.material.map(g):g(m.material);m.frustumCulled=false}});av[k]=o}),
 ...['m_walk_neutral','f_walk_neutral','m_idle_neutral_01','f_idle_neutral_01','m_gestic_talk_neutral_01','f_gestic_talk_neutral_01','m_cell_phone_textmessage','m_sit_table_idle_neutral_01','f_sit_table_idle_neutral_01','m_sit_chair_idle_neutral_01','f_cheer_01'].map(async k=>{const o=await L.loadAsync(url(`gerak/${k}.fbx`));an[k]=o.animations.reduce((a,b)=>b.tracks.length>a.tracks.length?b:a)})]);
 return{av,an}}
export function buatOrang({av,an}){const G=new THREE.Group(),P=[],sm={};
 const cocok=(k,a)=>sm[k+a]||(sm[k+a]=(()=>{const b=new Map();let pre='';av[k].traverse(o=>{if(o.isBone||/^Bip/.test(o.name)){b.set(o.name.replace(/^Bip\d+/,''),o.name);pre=o.name}});const t=[];for(const x of an[a].tracks){const i=x.name.lastIndexOf('.'),n=b.get(x.name.slice(0,i).replace(/^Bip\d+/,''));if(!n||/scale/.test(x.name.slice(i)))continue;if(/position/.test(x.name.slice(i))&&!/^Bip\d+(_Pelvis)?$/.test(n))continue;const c=x.clone();c.name=n+x.name.slice(i);t.push(c)}if(t.length<20)console.log('TULANG',k,a,t.length,[...b.values()].slice(0,8).join());return new THREE.AnimationClip(k+a,an[a].duration,t)})());
 const tambah=(k,anim,x,y,z,ry,o={})=>{const m=SK.clone(av[k]);const g=new THREE.Group();g.add(m);m.scale.multiplyScalar(.01*(o.s||1)/(av[k].scale.x||1));g.position.set(x,y,z);g.rotation.y=ry;const mx=new THREE.AnimationMixer(m),clip=cocok(k,anim),a=mx.clipAction(clip);a.play();G.add(g);P.push({g,mx,clip,off:o.off??(P.length*1.37)%clip.duration,x,y,z,ry,v:o.v||0,r:o.r||95})};
 const r=acak(77),pick=a=>a[Math.floor(r()*a.length)];const PR=['Female_Adult_01','Female_Adult_06','Female_Adult_12','Female_Child_02'],LK=['Male_Adult_01','Male_Adult_06','Male_Adult_08','Male_Adult_10','Male_Adult_16','Male_Child_01'];
 // alun-alun
 for(const[x,z,ry,w]of[[1094.9,-1677.4,-1.6,0],[1095.0,-1675.6,-1.9,0],[1099.1,-1669.3,1.5,0],[1095.2,-1664.6,-1.6,0],[1099.0,-1656.6,1.6,0],[1098.9,-1654.8,1.2,0],[1095.1,-1652.4,-1.5,0],[1099.2,-1641.6,1.5,0],[1095.0,-1638.6,-1.7,0],[1095.2,-1636.9,-1.2,0],[1099.5,-1628,1.5,0],[1095.3,-1623.6,-1.6,0],[1099.6,-1612.6,1.5,0],[1095.9,-1608,-1.5,0],[1095,-1671,.05,1],[1099.6,-1664,3.1,1],[1095.2,-1656,.0,1],[1099.4,-1646,3.2,1],[1095.3,-1643,.1,1],[1099.8,-1632,3.1,1],[1095.6,-1629,.05,1],[1100,-1618,3.0,1],[1112,-1590,-1.2,1]]){const p=r()<.5;tambah(pick(p?PR:LK),(p?'f':'m')+(w?'_walk_neutral':r()<.5?'_idle_neutral_01':'_gestic_talk_neutral_01'),x,.12,z,ry,{v:w?1.25:0})}
 // Jalan Mojopahit
 for(let i=0;i<19;i++){const s=i%2?1:-1,p=r()<.5,w=r()<.62,z=-1470+i*6.6+r()*3;tambah(pick(p?PR:LK),(p?'f':'m')+(w?'_walk_neutral':pick(['_idle_neutral_01','_gestic_talk_neutral_01'])),TX+s*(TD-1.0-r()*1.6),.17,z,w?(r()<.5?0:Math.PI):s*Math.PI/2*(r()<.5?1:-1),{v:w?1.25:0})}
 // peron
 for(const[x,z,k,a,ry]of[[1349,-598.5,'Male_Adult_08','m_cell_phone_textmessage',Math.PI],[1330,-598.0,'Female_Adult_06','f_idle_neutral_01',2.8],[1328.8,-598.2,'Female_Child_02','f_idle_neutral_01',2.6],[1318,-598.6,'Male_Adult_06','m_idle_neutral_01',3.3],[1309,-598,'Female_Adult_12','f_gestic_talk_neutral_01',1.6],[1307.6,-598.1,'Male_Adult_16','m_gestic_talk_neutral_01',-1.5],[1338,-597.8,'Female_Adult_01','f_idle_neutral_01',3.0]])tambah(k,a,x,1.03,z,ry);
 // kedai (koordinat lokal × 1.15)
 const q=(k,a,x,y,z,ry,o={})=>{const w=lokal(x*1.15,y*1.15,z*1.15);tambah(k,a,w[0],w[1],w[2],ry+KED.ry,{r:140,...o})};
 q('Male_Adult_08','m_sit_table_idle_neutral_01',-3.32,.5,1.2,Math.PI/2);q('Female_Adult_12','f_sit_table_idle_neutral_01',-1.58,.5,1.2,-Math.PI/2);
 q('Female_Adult_06','f_sit_table_idle_neutral_01',1.17,.5,1.2,-Math.PI/2);q('Male_Adult_06','m_sit_table_idle_neutral_01',-.57,.5,1.2,Math.PI/2);
 q('Chef_Female_01','f_gestic_talk_neutral_01',.55,.55,-.75,0);q('Male_Adult_16','m_sit_table_idle_neutral_01',5.12,.4,-1,Math.PI/2);q('Female_Adult_01','f_sit_table_idle_neutral_01',6.68,.4,-1,-Math.PI/2);
 q('Male_Child_01','m_idle_neutral_01',2.35,.5,1.5,.4);
 return{G,P,set(w,cam){for(const p of P){const v=p.v*w,x=p.x+Math.sin(p.ry)*v,z=p.z+Math.cos(p.ry)*v;const d=Math.hypot(x-cam.x,z-cam.z);p.g.visible=d<p.r&&cam.y<60;if(!p.g.visible)continue;p.g.position.set(x,p.y,z);p.mx.setTime((p.off+w)%p.clip.duration)}}};
}
