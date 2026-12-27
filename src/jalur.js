// Waktu, jalur kamera, dan data bersama untuk dunia 3D + HUD. Satuan meter; x timur, z selatan, asal = kedai.
import * as THREE from 'three';
export const FPS=30, DUR=64, N=FPS*DUR, W=1920, H=1080;
const K=[ // t, posisi, target, fov, roll
[0,   1112,1520,-4900, 1190,700,-2000, 50, -.05],
[1.3, 1120,980,-3750,  1130,120,-1900, 52, .02],
[2.6, 1120,470,-2980,  1121,0,-1750,  54, .0],
[4.0, 1123,140,-2370,  1122,0,-1680,  58, .0],
[5.2, 1127,24,-2000,   1123,6,-1680,  62, .02],
[6.3, 1126,4.6,-1822,  1122,3.5,-1660, 62, .0],
[7.5, 1112,2.7,-1702,  1100,2.0,-1672, 60, -.05],
[8.7, 1101,1.9,-1683,  1096.5,1.75,-1655, 58, -.01],
[10.7,1097,1.75,-1659,1096.8,1.8,-1625, 55, .015],
[12.1,1099,2.1,-1610,  1110,2.4,-1555, 58, .06],
[13.2,1117.5,2.9,-1541, 1120.5,3.0,-1450, 62, .03],
[14.4,1120,2.1,-1486,  1120,2.7,-1400, 60, 0],
[16.8,1119,1.95,-1462, 1117.5,2.7,-1390, 56, -.01],
[19.2,1120.6,2.0,-1436,1121,2.8,-1350, 57, .01],
[20.6,1120,3.2,-1352,  1121,3.6,-1230, 64, 0],
[22.4,1128,26,-1080,   1200,8,-820, 64, .1],
[24.2,1255,44,-812,    1345,2,-640, 60, .16],
[25.8,1398,20,-662,    1362,3,-606, 58, .1],
[27.2,1404,3.4,-606,   1340,2.6,-603.5, 56, .0],
[29.9,1356,2.7,-605.2, 1270,2.5,-604, 54, 0],
[31.0,1318,6.4,-605.6, 1210,3.4,-605, 57, 0],
[31.9,1255,8.2,-606,   1130,4,-606, 60, 0],
[33.4,930,9.5,-607,    760,4,-600, 64, -.03],
[35.2,560,20,-548,     380,5,-497, 64, -.1],
[36.8,250,75,-400,     60,5,-230, 60, -.16],
[38.4,20,200,-110,     60,0,120, 56, -.2],
[39.7,-120,300,190,    160,0,-20, 52, -.1],
[41.2,-170,340,390,    200,-34,-300, 50, 0],
[44.5,-150,335,400,    215,-34,-300, 49, 0],
[47.6,-115,315,385,    190,-26,-255, 48, 0],
[50.4,-62,225,300,     70,0,-90, 47, .02],
[52.4,-24,72,118,      2,2,-4, 46, .02],
[54.0,-12,9,35,        .6,2.6,-3, 46, 0],
[55.6,-5.2,1.95,13.6,  .9,2.7,-3, 47, 0],
[59.5,-3.4,1.7,9.4,    1.1,2.6,-3, 47, 0],
[64,  -2.6,1.62,8.2,   1.15,2.6,-3, 47, 0]];
const n=K.length,C=9;
const M=K.map((_,i)=>{const r=[];for(let c=1;c<C;c++){ // Hermite monoton: tanpa goyangan berlebih
  if(i===0||i===n-1){r[c]=i===0?(K[1][c]-K[0][c])/(K[1][0]-K[0][0]):0;continue}
  const h0=K[i][0]-K[i-1][0],h1=K[i+1][0]-K[i][0],d0=(K[i][c]-K[i-1][c])/h0,d1=(K[i+1][c]-K[i][c])/h1;
  if(d0*d1<=0){r[c]=0;continue}
  const w1=2*h1+h0,w2=h1+2*h0;r[c]=(w1+w2)/(w1/d0+w2/d1)}return r});
export function kunci(t){t=Math.min(Math.max(t,0),DUR);let i=0;while(i<n-2&&t>K[i+1][0])i++;
  const h=K[i+1][0]-K[i][0],s=(t-K[i][0])/h,s2=s*s,s3=s2*s,o=[];
  for(let c=1;c<C;c++)o.push((2*s3-3*s2+1)*K[i][c]+(s3-2*s2+s)*h*M[i][c]+(-2*s3+3*s2)*K[i+1][c]+(s3-s2)*h*M[i+1][c]);return o}
const _c=new THREE.PerspectiveCamera();
export function kamera(t,cam=_c){const k=kunci(t);cam.fov=k[6];cam.aspect=W/H;cam.near=Math.min(30,Math.max(.2,k[1]*.06));cam.far=60000;
  const g=Math.exp(-Math.max(0,k[1]-1)/30)*.012, a=t*1.7; // getar halus
  cam.position.set(k[0]+Math.sin(a)*g*2,k[1]+Math.sin(a*1.3)*g*2,k[2]);
  cam.up.set(0,1,0);cam.lookAt(k[3],k[4]+Math.sin(a*.9)*g,k[5]);cam.rotateZ(k[7]);
  cam.updateProjectionMatrix();cam.updateMatrixWorld(true);return cam}
export const layar=(t,p)=>{const c=kamera(t),v=new THREE.Vector3(...p).applyMatrix4(c.matrixWorldInverse),z=-v.z;
  if(z<.3)return null;v.applyMatrix4(c.projectionMatrix);return{x:(v.x*.5+.5)*W,y:(-v.y*.5+.5)*H,z}};
export const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
// waktu dunia: berhenti 14.6–19.0
const B0=14.4,B1=15.0,B2=18.9,B3=19.5;
export const dunia=t=>t<B0?t:t<B1?B0+(t-B0)-(t-B0)**2/(2*(B1-B0)):t<B2?B0+(B1-B0)/2:t<B3?B0+(B1-B0)/2+(t-B2)**2/(2*(B3-B2)):B0+(B1-B0)/2+(B3-B2)/2+(t-B3);
export const beku=t=>t>B0+.2&&t<B3-.2;
// efek kota
export const JML=56739;
export const bangun=t=>-300+ss(1.0,6.2,t)*5600;           // jarak muka gelombang pembangunan
export const pindai=t=>t<41?0:3400*Math.pow(ss(40.9,45.2,t),1.5);
export const pindaiKuat=t=>ss(40.9,41.3,t)*(1-ss(44.2,45.0,t));
export const aroma=t=>ss(44.5,45.3,t)*(1-ss(47.0,47.7,t));
export const mati=t=>t<48?1e5:15*Math.pow(3800/15,1-ss(48,51.6,t)); // radius lampu yang masih menyala
// kedai: titik depan, menghadap jalan (selatan agak barat)
export const KED={p:[0,0,-2.2],ry:-Math.atan2(114,498)};
export const lokal=(x,y,z)=>{const c=Math.cos(KED.ry),s=Math.sin(KED.ry);return[KED.p[0]+x*c+z*s,KED.p[1]+y,KED.p[2]-x*s+z*c]};
// gerobak di alun-alun: [x,z,arah,nama,warna]
export const GEROBAK=[[1093.2,-1677,1.45,'BAKSO','#1f6fb0'],[1100.9,-1669,-1.6,'SATE AYAM','#b5312a'],[1093.5,-1665,1.6,'CILOK','#2d8a57'],
[1100.8,-1656,-1.5,'MARTABAK','#c98f16'],[1093.3,-1652,1.55,'NASI GORENG','#c4482a'],[1101.0,-1642,-1.62,'PENTOL','#2b7fa8'],[1093.2,-1638,1.6,'BAKSO','#2d8a57'],[1101.2,-1628,-1.5,'ES TEH','#b5312a'],[1093.6,-1624,1.5,'SOTO AYAM','#1f6fb0'],[1101.4,-1613,-1.6,'BAKSO','#c4482a'],[1094.1,-1608,1.6,'TAHU TEK','#2d8a57']];
// toko di Jalan Mojopahit: urutan utara→selatan
const nama=['BAKSO','TOKO MAS','APOTEK','SOTO AYAM','BATIK','KOPI','MIE AYAM','FOTOCOPY','SEPATU','NASI PADANG','OPTIK','SATE','ROTI','PULSA','BUBUR AYAM','JAHIT','GEPREK','ATK'];
export const MAKAN=new Set(['BAKSO','SOTO AYAM','KOPI','MIE AYAM','NASI PADANG','SATE','ROTI','BUBUR AYAM','GEPREK']);
export const TOKO=[];{let r=7;const R=()=>(r=(r*16807)%2147483647)/2147483647;for(const sisi of[-1,1]){let z=-1524,i=sisi<0?0:6;while(z>-1525&&z<-1246){const w=6+R()*3.4;
  if((z+w>-1381&&z<-1362)||(z+w>-1294&&z<-1275)){z+=3;continue}
  TOKO.push({sisi,z:z+w/2,w,lt:2+(R()>.62?1:0)+(R()>.86?1:0),nama:nama[i%nama.length],buka:MAKAN.has(nama[i%nama.length])||R()>.45,s:R()});i++;z+=w+.15}}}
export const TX=1120.2,TD=8.6; // sumbu jalan & jarak muka toko
// label target di layar
export const TAG=[
 ...GEROBAK.map(g=>({p:[g[0],1.5,g[1]],r:1.25,n:g[3],a:7.6,b:12.4,maks:36})),
 ...TOKO.filter(t=>MAKAN.has(t.nama)&&t.buka).map(t=>({p:[TX+t.sisi*(TD-.2),3.35,t.z],r:.95,n:t.nama,a:14.2,b:20.4,maks:46})),
 {p:[1349,1.95,-598.5],r:.55,n:'CALON PENUMPANG',l:'LAPAR JUGA',a:27.1,b:29.9,maks:60}];
export const PETA=[['GUNUNG WELIRANG','3.156 M',[17000,3156,28000],0,2.2],['ALUN-ALUN',0,[1122,12,-1632],3.0,6],['JL. MOJOPAHIT',0,[1120,14,-1300],3.3,6],['STASIUN MOJOKERTO',0,[1352,12,-616],21.6,25.4],['CINDE BARU',0,[0,10,0],34.4,38.2],['SUNGAI BRANTAS',0,[1040,2,-2060],2.2,4.4]];
// radio
export const RADIO=[
 [1.25,'Mojokerto. Cari satu kedai ramen.'],[6.6,'Alun-alun. Cek semua gerobak.'],[11.1,'Nggak ada ramen. Lanjut.'],
 [13.5,'Jalan Mojopahit. Cek setiap warung.'],[18.0,'Belum ketemu juga.'],[23.6,'Stasiun. Tanya penumpang.'],[28.3,'Dia juga lagi lapar.'],
 [32.6,'Ikuti relnya ke barat.'],[39.6,'Pindai seluruh kota.'],[44.4,'Lacak aroma kuahnya.'],[47.6,'Matikan lampu kota.'],[51.7,'Satu lampu masih nyala.'],
 [55.6,'Ketemu. Saehyo Ramen.'],[59.4,'Misi selesai. Izin makan dulu.']];
export const FASE=[[0,'TURUN MENEMBUS AWAN'],[1.6,'MEMBANGUN PETA'],[5.6,'SUSUR JALAN'],[7.4,'CEK GEROBAK'],[12.6,'SUSUR JALAN'],[14.4,'WAKTU DIHENTIKAN'],[19.3,'SUSUR JALAN'],[21.6,'TERBANG KE STASIUN'],[27,'CEK PERON'],[31,'KEJAR KERETA'],[34.6,'NAIK'],[40.6,'PINDAI KOTA'],[44.5,'PETA AROMA KUAH'],[47.7,'PADAMKAN LAMPU'],[51.8,'MENDEKAT'],[55.6,'TERKUNCI']];
export const DAFTAR=[['ALUN-ALUN',6.2,12.6],['JL. MOJOPAHIT',13.2,20],['STASIUN',23.6,31.4],['CINDE BARU',40.6,55.6]];
